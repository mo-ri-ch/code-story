import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { CAMP7_CONTENT, GENERATIONS, LANGUAGE_CARDS } from '../../content/camp7';
import { getProgress, resetProgress } from '../../state/progress';
import { Camp7 } from './Camp7';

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

function generationButtonLabel(genId: string) {
  const gen = GENERATIONS.find((g) => g.id === genId);
  if (!gen) throw new Error(`Unknown generation ${genId}`);
  return new RegExp(`Place selected card in: ${gen.label}`);
}

describe('Camp7', () => {
  it('rejects a wrong generation, places all 8 cards correctly, and shows both trick callouts', async () => {
    const user = userEvent.setup();
    render(<Camp7 onExit={() => {}} />);

    await clickThroughGuide(user, CAMP7_CONTENT.intro.length);

    // Wrong placement: FORTRAN (gen1) into gen3.
    await user.click(screen.getByRole('button', { name: 'FORTRAN' }));
    await user.click(screen.getByRole('button', { name: generationButtonLabel('gen3') }));
    expect(screen.getByRole('alert')).toHaveTextContent(/not quite/i);

    // Now place every card correctly.
    for (const card of LANGUAGE_CARDS) {
      await user.click(screen.getByRole('button', { name: card.name }));
      await user.click(
        screen.getByRole('button', { name: generationButtonLabel(card.generation) }),
      );

      if (card.trickCallout) {
        expect(screen.getByText(card.trickCallout)).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Got it' }));
      }
    }

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await clickThroughGuide(user, CAMP7_CONTENT.bridge.length);
    await clickThroughGuide(user, CAMP7_CONTENT.outro.length);

    expect(getProgress().completedCamps).toContain('family-tree');
    expect(getProgress().badges).toContain('historian');
  });
});
