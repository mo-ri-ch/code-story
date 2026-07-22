import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CAMP8_CONTENT, STARTING_LEADERBOARD, WEATHER_QUESTIONS } from '../../content/camp8';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp8 } from './Camp8';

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

describe('Camp8', () => {
  it('asks a question and gets a scripted response, then sends data with no real network calls', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(<Camp8 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP8_CONTENT.intro.length);
    await clickThroughGuide(user, CAMP8_CONTENT.pain.length);

    const question = WEATHER_QUESTIONS[0];
    await user.click(screen.getByRole('button', { name: question.question }));
    await user.click(screen.getByRole('button', { name: 'ASK' }));

    expect(await screen.findByText(new RegExp(question.city))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(question.temp))).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP8_CONTENT.askSuccess.length);

    // Send task.
    await user.type(screen.getByLabelText('Your name'), 'Rishal');
    await user.click(screen.getByRole('button', { name: 'SEND' }));

    expect(await screen.findByRole('status')).toHaveTextContent(/sent/i);
    const leaderboard = screen.getByRole('list', { name: /leaderboard/i });
    expect(leaderboard).toHaveTextContent('Rishal');
    for (const entry of STARTING_LEADERBOARD) {
      expect(leaderboard).toHaveTextContent(entry.name);
    }

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP8_CONTENT.sendSuccess.length);
    await clickThroughGuide(user, CAMP8_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('computers-talking');
    expect(getProgress().badges).toContain('messenger');
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
