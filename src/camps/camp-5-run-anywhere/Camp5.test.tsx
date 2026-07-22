import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { CAMP5_CONTENT, DEVICES, RAW_MACHINE_CODE_TARGET } from '../../content/camp5';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp5 } from './Camp5';

beforeEach(() => {
  window.localStorage.clear();
  resetProgress();
});

async function clickThroughGuide(user: ReturnType<typeof userEvent.setup>, beatCount: number) {
  for (let i = 0; i < beatCount; i++) {
    const isLast = i === beatCount - 1;
    await user.click(screen.getByRole('button', { name: isLast ? 'Continue' : 'Next' }));
  }
}

describe('Camp5', () => {
  it('runs the same bytecode capsule on all three devices, then contrasts raw machine code', async () => {
    const user = userEvent.setup();
    render(<Camp5 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP5_CONTENT.intro.length);

    await user.click(screen.getByRole('button', { name: 'Compile to bytecode' }));
    for (let i = 0; i < DEVICES.length; i++) {
      await user.click(screen.getAllByRole('button', { name: 'Send capsule' })[0]);
    }
    // All three devices should now show "Hello!".
    expect(screen.getAllByText('Prints: "Hello!"')).toHaveLength(DEVICES.length);

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP5_CONTENT.bytecodeSuccess.length);
    await clickThroughGuide(user, CAMP5_CONTENT.contrastIntro.length);

    // Contrast mode: raw machine code only works on the target device.
    for (let i = 0; i < DEVICES.length; i++) {
      await user.click(screen.getAllByRole('button', { name: 'Send raw machine code' })[0]);
    }
    const successfulDevices = DEVICES.filter((d) => d.id === RAW_MACHINE_CODE_TARGET);
    const failedDevices = DEVICES.filter((d) => d.id !== RAW_MACHINE_CODE_TARGET);
    expect(screen.getAllByText('Prints: "Hello!"')).toHaveLength(successfulDevices.length);
    expect(screen.getAllByRole('alert')).toHaveLength(failedDevices.length);

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP5_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('run-anywhere');
    expect(getProgress().badges).toContain('world-traveler');
  });
});
