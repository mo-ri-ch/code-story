import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CAMP6_CONTENT, TAKEAWAY } from '../../content/camp6';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp6 } from './Camp6';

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

describe('Camp6', () => {
  it('requires both a live edit and a recompile before showing the takeaway', async () => {
    const user = userEvent.setup();
    render(<Camp6 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP6_CONTENT.intro.length);
    await clickThroughGuide(user, CAMP6_CONTENT.raceIntro.length);

    await user.click(screen.getByRole('button', { name: 'Start race' }));

    const takeawayButton = await screen.findByRole('button', { name: 'See the takeaway' });
    expect(takeawayButton).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Edit message (applies next line)' }));
    expect(takeawayButton).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /Edit message & recompile/ }));
    expect(takeawayButton).toBeEnabled();

    await user.click(takeawayButton);
    expect(screen.getByText(TAKEAWAY)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP6_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('live-performer');
    expect(getProgress().badges).toContain('live-performer');
  });
});
