import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CAMP3_CONTENT, CAMP3_QUIZ, FORMULA_ASSEMBLY } from '../../content/camp3';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp3 } from './Camp3';

const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  window.localStorage.clear();
  // The progress store is an in-memory singleton — clearing localStorage
  // alone doesn't reset it between tests in this file.
  resetProgress();
  // Force "reduced motion" so the compile-pipeline reveal resolves on the
  // next tick instead of stepping through real 700ms setTimeouts.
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

describe('Camp3', () => {
  it('computes the correct answer, reveals the pipeline, and completes the quiz', async () => {
    const user = userEvent.setup();
    render(<Camp3 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP3_CONTENT.intro.length);

    // Default slider values are A=2, B=3, C=4 -> (2+3)*4 = 20.
    await user.click(screen.getByRole('button', { name: 'COMPILE' }));

    expect(await screen.findByText('X = 20')).toBeInTheDocument();
    expect(
      screen.getByText(`You wrote 1 line. The compiler wrote ${FORMULA_ASSEMBLY.length} for you.`),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(screen.getByText(CAMP3_QUIZ.question)).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: CAMP3_QUIZ.options[CAMP3_QUIZ.correctIndex] }),
    );
    expect(screen.getByRole('status')).toHaveTextContent(/right/i);
    expect(getProgress().checkResults[CAMP3_QUIZ.id]).toBe(true);

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP3_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('great-translator');
    expect(getProgress().badges).toContain('formula-translator');
  });

  it('records an incorrect first quiz attempt as incorrect even if later corrected', async () => {
    const user = userEvent.setup();
    render(<Camp3 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP3_CONTENT.intro.length);
    await user.click(screen.getByRole('button', { name: 'COMPILE' }));
    await screen.findByText('X = 20');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    const wrongIndex: number = CAMP3_QUIZ.correctIndex === 1 ? 0 : 1;
    await user.click(screen.getByRole('button', { name: CAMP3_QUIZ.options[wrongIndex] }));

    expect(getProgress().checkResults[CAMP3_QUIZ.id]).toBe(false);
  });
});
