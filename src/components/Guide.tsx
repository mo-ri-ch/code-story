import { useId, useState } from 'react';
import styles from './Guide.module.css';

interface GuideProps {
  /** Story beats, each ≤3 short sentences (PRD §6, §9), shown one at a time. */
  beats: readonly string[];
  /** Called once the learner reaches the end, or presses Skip. */
  onComplete: () => void;
  characterName?: string;
}

/** Bit, the app's one consistent narrator. Story text is skippable; the
 * task that follows never is (PRD §6) — that boundary is enforced by
 * callers, not by this component. */
export function Guide({ beats, onComplete, characterName = 'Bit' }: GuideProps) {
  const [index, setIndex] = useState(0);
  const headingId = useId();

  if (beats.length === 0) return null;

  const isLast = index === beats.length - 1;
  const current = beats[index];

  function handleNext() {
    if (isLast) {
      onComplete();
    } else {
      setIndex((i) => i + 1);
    }
  }

  return (
    <div className={styles.guide} role="group" aria-labelledby={headingId}>
      <span className={styles.avatar} aria-hidden="true">
        🤖
      </span>
      <div className={styles.bubble}>
        <p id={headingId} className={styles.name}>
          {characterName}
        </p>
        <p className={styles.line} aria-live="polite">
          {current}
        </p>
        <div className={styles.actions}>
          <button type="button" onClick={handleNext}>
            {isLast ? 'Continue' : 'Next'}
          </button>
          {!isLast && (
            <button type="button" className={styles.skip} onClick={onComplete}>
              Skip
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
