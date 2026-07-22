import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CAMP2_CONTENT } from '../../content/camp2';
import { resetProgress } from '../../state/progress';
import { Camp2 } from './Camp2';

const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  window.localStorage.clear();
  resetProgress();
  // Force "reduced motion" so the run animation resolves on the next tick
  // instead of stepping through several real 500ms setTimeouts.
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

describe('Camp2', () => {
  it('delivers the egg with the intended 6-instruction program and reaches the success guide', async () => {
    const user = userEvent.setup();
    render(<Camp2 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP2_CONTENT.intro.length);

    await user.click(screen.getByRole('button', { name: 'MOV RIGHT' }));
    await user.click(screen.getByRole('button', { name: 'MOV RIGHT' }));
    await user.click(screen.getByRole('button', { name: 'GRAB' }));
    await user.click(screen.getByRole('button', { name: 'MOV DOWN' }));
    await user.click(screen.getByRole('button', { name: 'MOV DOWN' }));
    await user.click(screen.getByRole('button', { name: 'DROP' }));
    await user.click(screen.getByRole('button', { name: 'Run' }));

    expect(await screen.findByText(CAMP2_CONTENT.missionSuccess[0])).toBeInTheDocument();
  });

  it('gives gentle feedback and stays editable when the program fails to deliver the egg', async () => {
    const user = userEvent.setup();
    render(<Camp2 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP2_CONTENT.intro.length);

    await user.click(screen.getByRole('button', { name: 'MOV RIGHT' }));
    await user.click(screen.getByRole('button', { name: 'GRAB' }));
    await user.click(screen.getByRole('button', { name: 'Run' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/didn't make it/i);
    // Still editable: the palette is back and the program wasn't cleared.
    expect(screen.getByRole('button', { name: 'Run' })).toBeInTheDocument();
  });
});
