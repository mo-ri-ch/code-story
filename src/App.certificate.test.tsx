import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { CAMP9_CONTENT } from './content/camp9';
import { CAMP_BADGE, CAMP_IDS } from './state/campOrder';
import { awardBadge, getProgress, markCampComplete, resetProgress } from './state/progress';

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

describe('App certificate flow', () => {
  it('routes to the certificate once Camp 9 finishes, and the certificate reflects full progress', async () => {
    // Camps 1-8 are each fully covered by their own tests; complete them
    // directly via the progress store so this test focuses on Camp 9 ->
    // certificate wiring instead of re-playing eight camps end to end.
    for (const campId of CAMP_IDS) {
      if (campId === 'new-helper') continue;
      markCampComplete(campId);
      awardBadge(CAMP_BADGE[campId]);
    }

    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Camp 9:/ }));
    await screen.findByRole('heading', { name: 'The New Helper' });

    await clickThroughGuide(user, CAMP9_CONTENT.intro.length);
    await clickThroughGuide(user, CAMP9_CONTENT.callbackPain.length);

    await user.type(screen.getByLabelText('Your request'), 'count to 3');
    await user.click(screen.getByRole('button', { name: 'GO' }));

    await screen.findByText('Output: 1, 2');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.click(screen.getByRole('button', { name: "There's a bug — it's wrong" }));
    await user.click(screen.getByRole('button', { name: 'See the fix' }));
    await screen.findByText('Output: 1, 2, 3');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await clickThroughGuide(user, CAMP9_CONTENT.explainer.length);
    await clickThroughGuide(user, CAMP9_CONTENT.outro.length);

    expect(getProgress().completedCamps).toHaveLength(9);
    expect(getProgress().badges).toHaveLength(9);

    // Certificate asks for a name first.
    expect(screen.getByRole('heading', { name: 'You reached the summit!' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Your name'), 'Ada');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(
      screen.getByRole('heading', { name: 'Tower of Abstraction — Certificate of Completion' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Awarded to: Ada')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Download as image' })).toBeInTheDocument();
    expect(getProgress().displayName).toBe('Ada');
  });
});
