import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { CAMP1_CONTENT } from './content/camp1';
import { getProgress, markCampComplete, resetProgress } from './state/progress';

type User = ReturnType<typeof userEvent.setup>;

async function clickThroughGuide(user: User, beatCount: number) {
  for (let i = 0; i < beatCount; i++) {
    const isLast = i === beatCount - 1;
    await user.click(screen.getByRole('button', { name: isLast ? 'Continue' : 'Next' }));
  }
}

async function setSwitchesToBits(user: User, bits: string) {
  const switches = screen.getAllByRole('switch');
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === '1') {
      await user.click(switches[i]);
    }
  }
}

beforeEach(() => {
  window.localStorage.clear();
  resetProgress();
});

describe('App', () => {
  it('locks camp 2 until camp 1 completes, and plays camp 1 end to end', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('button', { name: /Camp 2:.*locked/ })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /Camp 1:/ }));
    expect(await screen.findByRole('heading', { name: 'The Switch Room' })).toBeInTheDocument();

    await clickThroughGuide(user, CAMP1_CONTENT.intro.length);

    // Mission H: 01001000.
    await setSwitchesToBits(user, '01001000');
    await user.click(screen.getByRole('button', { name: 'Light It Up' }));
    expect(within(screen.getByLabelText('CRT screen')).getByText('H')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    // Mission I: 01001001.
    await setSwitchesToBits(user, '01001001');
    await user.click(screen.getByRole('button', { name: 'Light It Up' }));
    expect(within(screen.getByLabelText('CRT screen')).getByText('I')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await clickThroughGuide(user, CAMP1_CONTENT.afterMissionSuccess.length);

    // Pain moment: spell 2 letters (any valid pattern works, target is unset).
    for (let i = 0; i < 2; i++) {
      await setSwitchesToBits(user, '01001000');
      await user.click(screen.getByRole('button', { name: 'Light It Up' }));
      await user.click(screen.getByRole('button', { name: 'Continue' }));
    }

    await clickThroughGuide(user, CAMP1_CONTENT.painInterrupt.length);
    await clickThroughGuide(user, CAMP1_CONTENT.outro.length);

    // Back on the mountain: camp 1 complete, camp 2 unlocked and enabled.
    expect(screen.getByRole('button', { name: /Camp 1:.*completed/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Camp 2:.*available/ })).toBeEnabled();
  });

  it('gives an incorrect switch pattern gentle feedback instead of silently failing', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Camp 1:/ }));
    await screen.findByRole('heading', { name: 'The Switch Room' });
    await clickThroughGuide(user, CAMP1_CONTENT.intro.length);

    // Wrong pattern for H.
    await setSwitchesToBits(user, '11111111');
    await user.click(screen.getByRole('button', { name: 'Light It Up' }));

    expect(screen.getByRole('alert')).toHaveTextContent(/check the reference card/i);
    expect(within(screen.getByLabelText('CRT screen')).getByText('?')).toBeInTheDocument();
  });

  it('Reset journey fully clears progress, badges, and unlocks', async () => {
    markCampComplete('switch-room');
    markCampComplete('names-for-numbers');
    expect(getProgress().completedCamps).toHaveLength(2);

    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('button', { name: /Camp 1:.*completed/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Camp 3:.*available/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reset journey' }));

    expect(getProgress()).toEqual({
      completedCamps: [],
      badges: [],
      displayName: null,
      checkResults: {},
      campTimestamps: {},
    });
    expect(screen.getByRole('button', { name: /Camp 1:.*available/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Camp 2:.*locked/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Camp 3:.*locked/ })).toBeDisabled();
  });
});
