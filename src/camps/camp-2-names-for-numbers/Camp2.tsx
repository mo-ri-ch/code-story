import { useEffect, useMemo, useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import { CAMP2_CONTENT, SANDWICH_PROGRAM } from '../../content/camp2';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { useReducedMotion } from '../../lib/useReducedMotion';
import {
  EGG_MISSION_LAYOUT,
  INSTRUCTIONS,
  INSTRUCTION_LABELS,
  INSTRUCTION_OPCODES,
  runProgram,
  type Instruction,
} from '../../lib/robotProgram';
import { awardBadge, markCampComplete } from '../../state/progress';
import { KitchenGrid } from './KitchenGrid';
import styles from './Camp2.module.css';

type Stage =
  | 'intro'
  | 'build'
  | 'running'
  | 'mission-success-guide'
  | 'pain-intro'
  | 'sandwich-scroll'
  | 'pain-interrupt'
  | 'outro';

interface Camp2Props {
  onExit: () => void;
}

export function Camp2({ onExit }: Camp2Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [program, setProgram] = useState<Instruction[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [runFeedback, setRunFeedback] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const history = useMemo(() => runProgram(program, EGG_MISSION_LAYOUT), [program]);

  useEffect(() => {
    if (stage !== 'running') return;

    if (stepIndex < history.length - 1) {
      const timer = setTimeout(() => setStepIndex((i) => i + 1), reducedMotion ? 0 : 500);
      return () => clearTimeout(timer);
    }

    const finalState = history[history.length - 1];
    const timer = setTimeout(
      () => {
        if (finalState.eggDelivered) {
          setStage('mission-success-guide');
        } else {
          setRunFeedback("Not quite — the egg didn't make it. Adjust the program and try again.");
          setStage('build');
        }
      },
      reducedMotion ? 0 : 600,
    );
    return () => clearTimeout(timer);
  }, [stage, stepIndex, history, reducedMotion]);

  function handleRun() {
    setStepIndex(0);
    setRunFeedback(null);
    setStage('running');
  }

  function handleFinish() {
    markCampComplete('names-for-numbers');
    awardBadge('assembler');
    onExit();
  }

  const visibleState = history[Math.min(stepIndex, history.length - 1)];
  const lastExecuted = stage === 'running' && stepIndex > 0 ? program[stepIndex - 1] : null;

  return (
    <section aria-label="Camp 2: Names for Numbers">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        Names for Numbers
      </h2>
      <div className={styles.intro}>
        1950s · <GlossaryTerm id="assembly" /> · <GlossaryTerm id="assembler" /> ·{' '}
        <GlossaryTerm id="instruction" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP2_CONTENT.intro} onComplete={() => setStage('build')} />
      )}

      {(stage === 'build' || stage === 'running') && (
        <>
          <p className={styles.beat}>🤖 {CAMP2_CONTENT.beforeMission.join(' ')}</p>

          <div className={styles.workspace}>
            <KitchenGrid layout={EGG_MISSION_LAYOUT} robot={visibleState} />

            <div className={styles.controls}>
              <div className={styles.translation} aria-live="polite">
                <p className={styles.translationLabel}>Binary translation</p>
                <p className={styles.translationValue}>
                  {lastExecuted
                    ? `${INSTRUCTION_LABELS[lastExecuted]} → ${INSTRUCTION_OPCODES[lastExecuted]}`
                    : stage === 'running'
                      ? 'Ready…'
                      : '—'}
                </p>
              </div>

              {stage === 'build' && (
                <>
                  <div className={styles.palette} role="group" aria-label="Instruction palette">
                    {INSTRUCTIONS.map((instruction) => (
                      <button
                        key={instruction}
                        type="button"
                        onClick={() => setProgram((p) => [...p, instruction])}
                      >
                        {INSTRUCTION_LABELS[instruction]}
                      </button>
                    ))}
                  </div>

                  <ol className={styles.program} aria-label="Your program">
                    {program.length === 0 && (
                      <li className={styles.programEmpty}>No instructions yet.</li>
                    )}
                    {program.map((instruction, index) => (
                      <li key={index}>{INSTRUCTION_LABELS[instruction]}</li>
                    ))}
                  </ol>

                  {runFeedback && (
                    <p role="alert" className={styles.feedback}>
                      {runFeedback}
                    </p>
                  )}

                  <div className={styles.programActions}>
                    <button
                      type="button"
                      onClick={() => setProgram((p) => p.slice(0, -1))}
                      disabled={program.length === 0}
                    >
                      Undo last
                    </button>
                    <button
                      type="button"
                      onClick={() => setProgram([])}
                      disabled={program.length === 0}
                    >
                      Clear
                    </button>
                    <button type="button" onClick={handleRun} disabled={program.length === 0}>
                      Run
                    </button>
                  </div>
                </>
              )}

              {stage === 'running' && <p className={styles.beat}>Running…</p>}
            </div>
          </div>
        </>
      )}

      {stage === 'mission-success-guide' && (
        <Guide beats={CAMP2_CONTENT.missionSuccess} onComplete={() => setStage('pain-intro')} />
      )}

      {stage === 'pain-intro' && (
        <Guide beats={CAMP2_CONTENT.painIntro} onComplete={() => setStage('sandwich-scroll')} />
      )}

      {stage === 'sandwich-scroll' && (
        <div>
          <p className={styles.beat}>"Make a sandwich" — one line per tiny step:</p>
          <ol className={styles.sandwichList} aria-label="The 25-instruction sandwich program">
            {SANDWICH_PROGRAM.map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ol>
          <button type="button" onClick={() => setStage('pain-interrupt')}>
            Continue
          </button>
        </div>
      )}

      {stage === 'pain-interrupt' && (
        <Guide beats={CAMP2_CONTENT.painInterrupt} onComplete={() => setStage('outro')} />
      )}

      {stage === 'outro' && <Guide beats={CAMP2_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
