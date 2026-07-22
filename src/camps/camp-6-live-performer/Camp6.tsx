import { useEffect, useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import { CAMP6_CONTENT, RACE_MESSAGES, TAKEAWAY, TOTAL_LAPS } from '../../content/camp6';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { awardBadge, markCampComplete } from '../../state/progress';
import styles from './Camp6.module.css';

type Stage = 'intro' | 'race-intro' | 'race' | 'takeaway' | 'outro';

interface Camp6Props {
  onExit: () => void;
}

export function Camp6({ onExit }: Camp6Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [raceStarted, setRaceStarted] = useState(false);
  const [compiledLap, setCompiledLap] = useState(0);
  const [interpretedLap, setInterpretedLap] = useState(0);
  const [recompiling, setRecompiling] = useState(false);
  const [compiledMessageIndex, setCompiledMessageIndex] = useState(0);
  const [interpretedMessageIndex, setInterpretedMessageIndex] = useState(0);
  const [editedInterpreted, setEditedInterpreted] = useState(false);
  const [triggeredRecompile, setTriggeredRecompile] = useState(false);
  const reducedMotion = useReducedMotion();
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const raceFinished = compiledLap >= TOTAL_LAPS && interpretedLap >= TOTAL_LAPS;
  const bothActionsDone = editedInterpreted && triggeredRecompile;

  useEffect(() => {
    if (stage !== 'race' || !raceStarted || recompiling) return;
    if (compiledLap >= TOTAL_LAPS) return;
    const timer = setTimeout(() => setCompiledLap((l) => l + 1), reducedMotion ? 0 : 150);
    return () => clearTimeout(timer);
  }, [stage, raceStarted, compiledLap, recompiling, reducedMotion]);

  useEffect(() => {
    if (stage !== 'race' || !raceStarted) return;
    if (interpretedLap >= TOTAL_LAPS) return;
    const timer = setTimeout(() => setInterpretedLap((l) => l + 1), reducedMotion ? 0 : 450);
    return () => clearTimeout(timer);
  }, [stage, raceStarted, interpretedLap, reducedMotion]);

  useEffect(() => {
    if (!recompiling) return;
    const timer = setTimeout(() => setRecompiling(false), reducedMotion ? 0 : 800);
    return () => clearTimeout(timer);
  }, [recompiling, reducedMotion]);

  function handleRecompile() {
    setTriggeredRecompile(true);
    setCompiledMessageIndex((i) => (i + 1) % RACE_MESSAGES.length);
    setRecompiling(true);
  }

  function handleEditInterpreted() {
    setEditedInterpreted(true);
    setInterpretedMessageIndex((i) => (i + 1) % RACE_MESSAGES.length);
  }

  function handleFinish() {
    markCampComplete('live-performer');
    awardBadge('live-performer');
    onExit();
  }

  return (
    <section aria-label="Camp 6: The Live Performer">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        The Live Performer
      </h2>
      <div className={styles.intro}>
        1991 · <GlossaryTerm id="interpreter" /> · <GlossaryTerm id="compiler" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP6_CONTENT.intro} onComplete={() => setStage('race-intro')} />
      )}

      {stage === 'race-intro' && (
        <Guide beats={CAMP6_CONTENT.raceIntro} onComplete={() => setStage('race')} />
      )}

      {stage === 'race' && (
        <>
          {!raceStarted && (
            <button type="button" onClick={() => setRaceStarted(true)}>
              Start race
            </button>
          )}

          {raceStarted && (
            <div className={styles.track}>
              <div className={styles.lane}>
                <p className={styles.laneTitle}>Compiled</p>
                <p className={styles.laps} aria-live="polite">
                  {recompiling
                    ? 'Recompiling…'
                    : `Lap ${Math.min(compiledLap, TOTAL_LAPS)} / ${TOTAL_LAPS}`}
                </p>
                <p className={styles.message}>Prints: "{RACE_MESSAGES[compiledMessageIndex]}"</p>
                <button type="button" onClick={handleRecompile} disabled={recompiling}>
                  Edit message &amp; recompile
                </button>
              </div>

              <div className={styles.lane}>
                <p className={styles.laneTitle}>Interpreted</p>
                <p className={styles.laps} aria-live="polite">
                  Lap {Math.min(interpretedLap, TOTAL_LAPS)} / {TOTAL_LAPS}
                </p>
                <p className={styles.message}>Prints: "{RACE_MESSAGES[interpretedMessageIndex]}"</p>
                <button type="button" onClick={handleEditInterpreted}>
                  Edit message (applies next line)
                </button>
              </div>
            </div>
          )}

          {raceFinished && (
            <>
              {!bothActionsDone && (
                <p className={styles.hint}>
                  Try both buttons above — edit the interpreted side, and recompile the compiled
                  side — before continuing.
                </p>
              )}
              <button
                type="button"
                onClick={() => setStage('takeaway')}
                disabled={!bothActionsDone}
              >
                See the takeaway
              </button>
            </>
          )}
        </>
      )}

      {stage === 'takeaway' && (
        <div>
          <p className={styles.takeaway}>{TAKEAWAY}</p>
          <button type="button" onClick={() => setStage('outro')}>
            Continue
          </button>
        </div>
      )}

      {stage === 'outro' && <Guide beats={CAMP6_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
