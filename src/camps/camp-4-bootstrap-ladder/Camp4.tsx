import { useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import { BOOTSTRAP_CARDS, CAMP4_CONTENT, INITIAL_CARD_ORDER } from '../../content/camp4';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { awardBadge, markCampComplete } from '../../state/progress';
import styles from './Camp4.module.css';

type Stage = 'intro' | 'puzzle' | 'success-explainer' | 'outro';

const CARD_TEXT: Record<string, string> = Object.fromEntries(
  BOOTSTRAP_CARDS.map((card) => [card.id, card.text]),
);
const CORRECT_ORDER: readonly string[] = BOOTSTRAP_CARDS.map((card) => card.id);

interface Camp4Props {
  onExit: () => void;
}

export function Camp4({ onExit }: Camp4Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [order, setOrder] = useState<string[]>([...INITIAL_CARD_ORDER]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= order.length) return;
    const next = order.slice();
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
    setFeedback(null);
  }

  function handleCheck() {
    const correct = order.every((id, i) => id === CORRECT_ORDER[i]);
    if (correct) {
      setFeedback(null);
      setStage('success-explainer');
    } else {
      setFeedback(
        'Not quite — think about what has to exist before the next step can happen. Try again.',
      );
    }
  }

  function handleFinish() {
    markCampComplete('bootstrap-ladder');
    awardBadge('bootstrapper');
    onExit();
  }

  return (
    <section aria-label="Camp 4: The Bootstrap Ladder">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        The Language That Built Everything
      </h2>
      <div className={styles.intro}>
        1972 · <GlossaryTerm id="bootstrapping" /> · <GlossaryTerm id="compiler" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP4_CONTENT.intro} onComplete={() => setStage('puzzle')} />
      )}

      {stage === 'puzzle' && (
        <>
          <p className={styles.beat}>
            Use "Move up" / "Move down" to put the steps in the order they really happened.
          </p>
          <ol className={styles.cardList} aria-label="Bootstrapping steps, reorder these">
            {order.map((id, index) => (
              <li key={id} className={styles.card}>
                <span className={styles.cardText}>{CARD_TEXT[id]}</span>
                <span className={styles.cardControls}>
                  <button
                    type="button"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    aria-label={`Move "${CARD_TEXT[id]}" up`}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => move(index, 1)}
                    disabled={index === order.length - 1}
                    aria-label={`Move "${CARD_TEXT[id]}" down`}
                  >
                    ↓
                  </button>
                </span>
              </li>
            ))}
          </ol>

          {feedback && (
            <p role="alert" className={styles.feedback}>
              {feedback}
            </p>
          )}

          <button type="button" onClick={handleCheck}>
            Check order
          </button>
        </>
      )}

      {stage === 'success-explainer' && (
        <Guide beats={CAMP4_CONTENT.successExplainer} onComplete={() => setStage('outro')} />
      )}

      {stage === 'outro' && <Guide beats={CAMP4_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
