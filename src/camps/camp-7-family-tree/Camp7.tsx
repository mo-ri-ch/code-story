import { useState } from 'react';
import { Guide } from '../../components/Guide';
import { CAMP7_CONTENT, GENERATIONS, LANGUAGE_CARDS, type GenerationId } from '../../content/camp7';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { awardBadge, markCampComplete } from '../../state/progress';
import styles from './Camp7.module.css';

type Stage = 'intro' | 'placing' | 'bridge' | 'outro';

interface Camp7Props {
  onExit: () => void;
}

export function Camp7({ onExit }: Camp7Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [placed, setPlaced] = useState<Record<string, GenerationId>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [calloutQueue, setCalloutQueue] = useState<string[]>([]);
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const unplacedCards = LANGUAGE_CARDS.filter((card) => !(card.id in placed));
  const allPlaced = unplacedCards.length === 0;

  function selectCard(cardId: string) {
    setSelectedCardId((current) => (current === cardId ? null : cardId));
    setFeedback(null);
  }

  function placeInGeneration(generation: GenerationId) {
    if (!selectedCardId) return;
    const card = LANGUAGE_CARDS.find((c) => c.id === selectedCardId);
    if (!card) return;

    if (card.generation === generation) {
      setPlaced((prev) => ({ ...prev, [card.id]: generation }));
      setSelectedCardId(null);
      setFeedback(null);
      if (card.trickCallout) {
        setCalloutQueue((q) => [...q, card.trickCallout as string]);
      }
    } else {
      setSelectedCardId(null);
      setFeedback(`Not quite — ${card.name} doesn't belong in that generation. Try another spot.`);
    }
  }

  function dismissCallout() {
    setCalloutQueue((q) => q.slice(1));
  }

  function handleFinish() {
    markCampComplete('family-tree');
    awardBadge('historian');
    onExit();
  }

  return (
    <section aria-label="Camp 7: The Family Tree">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        The Family Tree
      </h2>

      {stage === 'intro' && (
        <Guide beats={CAMP7_CONTENT.intro} onComplete={() => setStage('placing')} />
      )}

      {stage === 'placing' && (
        <>
          <p className={styles.beat}>
            Machine Code and Assembly are already on the tree. Select a card, then select the
            generation it belongs to.
          </p>

          <div className={styles.roots} aria-label="Already on the tree">
            <span className={styles.rootCard}>Machine Code</span>
            <span className={styles.rootCard}>Assembly</span>
          </div>

          <div className={styles.generations}>
            {GENERATIONS.map((gen) => (
              <div key={gen.id} className={styles.generation}>
                <button
                  type="button"
                  className={styles.generationButton}
                  onClick={() => placeInGeneration(gen.id)}
                  disabled={!selectedCardId}
                  aria-label={`Place selected card in: ${gen.label}, ${gen.era}`}
                >
                  <span className={styles.generationLabel}>{gen.label}</span>
                  <span className={styles.generationEra}>{gen.era}</span>
                </button>
                <ul className={styles.placedList} aria-label={`${gen.label} — placed languages`}>
                  {LANGUAGE_CARDS.filter((c) => placed[c.id] === gen.id).map((c) => (
                    <li key={c.id}>🌿 {c.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {feedback && (
            <p role="alert" className={styles.feedback}>
              {feedback}
            </p>
          )}

          {calloutQueue[0] && (
            <div className={styles.callout} role="status">
              <p>{calloutQueue[0]}</p>
              <button type="button" onClick={dismissCallout}>
                Got it
              </button>
            </div>
          )}

          {!allPlaced && (
            <div className={styles.pool} role="group" aria-label="Language cards to place">
              {unplacedCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  aria-pressed={selectedCardId === card.id}
                  className={selectedCardId === card.id ? styles.cardSelected : styles.card}
                  onClick={() => selectCard(card.id)}
                >
                  {card.name}
                </button>
              ))}
            </div>
          )}

          {allPlaced && calloutQueue.length === 0 && (
            <button type="button" onClick={() => setStage('bridge')}>
              Continue
            </button>
          )}
        </>
      )}

      {stage === 'bridge' && (
        <Guide beats={CAMP7_CONTENT.bridge} onComplete={() => setStage('outro')} />
      )}

      {stage === 'outro' && <Guide beats={CAMP7_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
