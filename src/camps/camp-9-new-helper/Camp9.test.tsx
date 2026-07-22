import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CAMP9_CONTENT } from '../../content/camp9';
import { EXAMPLE_REQUESTS } from '../../lib/aiRequestMatcher';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp9 } from './Camp9';

const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  window.localStorage.clear();
  resetProgress();
  window.matchMedia = (query: string) =>
    ({
      matches: true,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

async function clickThroughGuide(user: ReturnType<typeof userEvent.setup>, beatCount: number) {
  for (let i = 0; i < beatCount; i++) {
    const isLast = i === beatCount - 1;
    await user.click(screen.getByRole('button', { name: isLast ? 'Continue' : 'Next' }));
  }
}

describe('Camp9', () => {
  it('plays a buggy first draft, rewards correctly spotting the bug, then shows the fix', async () => {
    const user = userEvent.setup();
    render(<Camp9 onExit={() => {}} onJourneyComplete={() => {}} />);

    await clickThroughGuide(user, CAMP9_CONTENT.intro.length);
    await clickThroughGuide(user, CAMP9_CONTENT.callbackPain.length);

    const example = EXAMPLE_REQUESTS.find((e) => e.target === 5);
    if (!example) throw new Error('expected a count-to-5 example to exist');
    await user.click(screen.getByRole('button', { name: example.label }));
    await user.click(screen.getByRole('button', { name: 'GO' }));

    // Buggy run: counts 1..4, not 1..5.
    await screen.findByText('Output: 1, 2, 3, 4');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(screen.getByText(CAMP9_CONTENT.checkPrompt)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: "There's a bug — it's wrong" }));

    expect(screen.getByRole('status')).toHaveTextContent(/caught it/i);
    expect(getProgress().checkResults['camp9-bugspot']).toBe(true);

    await user.click(screen.getByRole('button', { name: 'See the fix' }));
    await screen.findByText('Output: 1, 2, 3, 4, 5');

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP9_CONTENT.explainer.length);
    await clickThroughGuide(user, CAMP9_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('new-helper');
    expect(getProgress().badges).toContain('co-pilot');
  });

  it('records a wrong first verdict as incorrect and still explains the bug', async () => {
    const user = userEvent.setup();
    render(<Camp9 onExit={() => {}} onJourneyComplete={() => {}} />);

    await clickThroughGuide(user, CAMP9_CONTENT.intro.length);
    await clickThroughGuide(user, CAMP9_CONTENT.callbackPain.length);

    await user.type(screen.getByLabelText('Your request'), 'Make it count to 5');
    await user.click(screen.getByRole('button', { name: 'GO' }));

    await screen.findByText('Output: 1, 2, 3, 4');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.click(screen.getByRole('button', { name: 'Looks correct to me' }));

    expect(screen.getByRole('status')).toHaveTextContent(/look again/i);
    expect(getProgress().checkResults['camp9-bugspot']).toBe(false);
  });
});
