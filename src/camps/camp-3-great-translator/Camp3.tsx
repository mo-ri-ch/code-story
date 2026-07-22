import { useEffect, useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import { CAMP3_CONTENT, CAMP3_QUIZ, FORMULA_ASSEMBLY } from '../../content/camp3';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { awardBadge, markCampComplete, recordFirstAttempt } from '../../state/progress';
import styles from './Camp3.module.css';

type Stage = 'intro' | 'lab' | 'quiz' | 'outro';

/** Deterministic, decorative "binary" for each assembly line — flavor,
 * like Camp 2's opcodes, not a real encoding. */
function fakeBinary(index: number): string {
  return ((index * 37 + 101) % 256).toString(2).padStart(8, '0');
}

interface Camp3Props {
  onExit: () => void;
}

export function Camp3({ onExit }: Camp3Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(4);
  const [revealStep, setRevealStep] = useState(0); // 0=source only, 1=+assembly, 2=+binary, 3=+result
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const result = (a + b) * c;
  const compiling = revealStep > 0 && revealStep < 3;

  useEffect(() => {
    if (!compiling) return;
    const timer = setTimeout(() => setRevealStep((s) => s + 1), reducedMotion ? 0 : 700);
    return () => clearTimeout(timer);
  }, [compiling, revealStep, reducedMotion]);

  function handleCompile() {
    setRevealStep(1);
  }

  function handleQuizAnswer(index: number) {
    if (quizAnswer !== null) return;
    setQuizAnswer(index);
    recordFirstAttempt(CAMP3_QUIZ.id, index === CAMP3_QUIZ.correctIndex);
  }

  function handleFinish() {
    markCampComplete('great-translator');
    awardBadge('formula-translator');
    onExit();
  }

  return (
    <section aria-label="Camp 3: The Great Translator">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        The Great Translator
      </h2>
      <div className={styles.intro}>
        1957 · <GlossaryTerm id="compiler" /> · <GlossaryTerm id="source-code" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP3_CONTENT.intro} onComplete={() => setStage('lab')} />
      )}

      {stage === 'lab' && (
        <>
          <p className={styles.beat}>Pick numbers for A, B, and C, then press COMPILE.</p>

          <div className={styles.sliders}>
            {[['A', a, setA] as const, ['B', b, setB] as const, ['C', c, setC] as const].map(
              ([label, value, setValue]) => (
                <label key={label} className={styles.sliderRow}>
                  <span className={styles.sliderLabel}>
                    {label} = {value}
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={9}
                    step={1}
                    value={value}
                    disabled={revealStep > 0}
                    onChange={(e) => setValue(Number(e.target.value))}
                    aria-label={`Value for ${label}`}
                  />
                </label>
              ),
            )}
          </div>

          <p className={styles.formula}>
            X = (A + B) × C = ({a} + {b}) × {c}
          </p>

          {revealStep === 0 && (
            <button type="button" onClick={handleCompile}>
              COMPILE
            </button>
          )}

          {revealStep > 0 && (
            <div className={styles.pipeline}>
              <div className={styles.stage} aria-hidden={revealStep < 1}>
                <p className={styles.stageLabel}>Assembly ({FORMULA_ASSEMBLY.length} lines)</p>
                <pre className={styles.code}>{FORMULA_ASSEMBLY.join('\n')}</pre>
              </div>

              {revealStep >= 2 && (
                <div className={styles.stage}>
                  <p className={styles.stageLabel}>Binary</p>
                  <pre className={styles.code}>
                    {FORMULA_ASSEMBLY.map((_, i) => fakeBinary(i)).join('\n')}
                  </pre>
                </div>
              )}

              {revealStep >= 3 && (
                <div className={styles.stage}>
                  <p className={styles.stageLabel}>CPU output</p>
                  <p className={styles.result}>X = {result}</p>
                </div>
              )}
            </div>
          )}

          {revealStep >= 3 && (
            <>
              <p className={styles.meter}>
                You wrote 1 line. The compiler wrote {FORMULA_ASSEMBLY.length} for you.
              </p>
              <button type="button" onClick={() => setStage('quiz')}>
                Continue
              </button>
            </>
          )}
        </>
      )}

      {stage === 'quiz' && (
        <div>
          <p className={styles.beat}>{CAMP3_QUIZ.question}</p>
          <div className={styles.quizOptions} role="group" aria-label="Quiz answers">
            {CAMP3_QUIZ.options.map((option, index) => {
              const answered = quizAnswer !== null;
              const isCorrect = index === CAMP3_QUIZ.correctIndex;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleQuizAnswer(index)}
                  disabled={answered}
                  className={
                    answered && isCorrect
                      ? styles.quizCorrect
                      : answered && index === quizAnswer
                        ? styles.quizIncorrect
                        : undefined
                  }
                >
                  {option}
                </button>
              );
            })}
          </div>
          {quizAnswer !== null && (
            <p role="status" className={styles.feedback}>
              {quizAnswer === CAMP3_QUIZ.correctIndex
                ? 'Right! Compiling happens before the program runs.'
                : `Not quite — the answer is "${CAMP3_QUIZ.options[CAMP3_QUIZ.correctIndex]}."`}
            </p>
          )}
          {quizAnswer !== null && (
            <button type="button" onClick={() => setStage('outro')}>
              Continue
            </button>
          )}
        </div>
      )}

      {stage === 'outro' && <Guide beats={CAMP3_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
