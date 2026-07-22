import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { CAMP4_CONTENT } from '../../content/camp4';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp4 } from './Camp4';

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

describe('Camp4', () => {
  it('rejects a wrong order, then accepts the correct order and awards the badge', async () => {
    const user = userEvent.setup();
    render(<Camp4 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP4_CONTENT.intro.length);

    // Starting order (compile-new, zero, discard, new-in-c) is wrong.
    await user.click(screen.getByRole('button', { name: 'Check order' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/not quite/i);

    // Fix it: [compile-new, zero, discard, new-in-c]
    //   -> move "zero" up          -> [zero, compile-new, discard, new-in-c]
    //   -> move "new-in-c" up      -> [zero, compile-new, new-in-c, discard]
    //   -> move "new-in-c" up      -> [zero, new-in-c, compile-new, discard]  (correct)
    await user.click(
      screen.getByRole('button', { name: /Move .*Build a C compiler using assembly.* up/ }),
    );
    await user.click(
      screen.getByRole('button', { name: /Move .*written in the C language itself.* up/ }),
    );
    await user.click(
      screen.getByRole('button', { name: /Move .*written in the C language itself.* up/ }),
    );

    await user.click(screen.getByRole('button', { name: 'Check order' }));

    await clickThroughGuide(user, CAMP4_CONTENT.successExplainer.length);
    await clickThroughGuide(user, CAMP4_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('bootstrap-ladder');
    expect(getProgress().badges).toContain('bootstrapper');
  });
});
