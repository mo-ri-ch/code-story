import { useEffect, useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import { CAMP9_CONTENT, buggySnippet, fixedSnippet } from '../../content/camp9';
import { SANDWICH_PROGRAM } from '../../content/camp2';
import { EXAMPLE_REQUESTS, matchRequestToTarget } from '../../lib/aiRequestMatcher';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { awardBadge, markCampComplete, recordFirstAttempt } from '../../state/progress';
import styles from './Camp9.module.css';

type Stage =
  | 'intro'
  | 'callback-pain'
  | 'compose'
  | 'drafting'
  | 'running-buggy'
  | 'check-yourself'
  | 'fixed-reveal'
  | 'explainer'
  | 'outro';

const BUG_SPOT_CHECK_ID = 'camp9-bugspot';

interface Camp9Props {
  onExit: () => void;
  /** Called instead of onExit once the badge is awarded — routes to the
   * summit certificate rather than back to the mountain. */
  onJourneyComplete: () => void;
}

export function Camp9({ onExit, onJourneyComplete }: Camp9Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [requestText, setRequestText] = useState('');
  const [targetCount, setTargetCount] = useState(5);
  const [runningCount, setRunningCount] = useState(0);
  const [verdict, setVerdict] = useState<'correct' | 'bug' | null>(null);
  const reducedMotion = useReducedMotion();
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const buggyMax = Math.max(targetCount - 1, 0);

  useEffect(() => {
    if (stage !== 'drafting') return;
    const timer = setTimeout(() => setStage('running-buggy'), reducedMotion ? 0 : 1200);
    return () => clearTimeout(timer);
  }, [stage, reducedMotion]);

  useEffect(() => {
    if (stage !== 'running-buggy' && stage !== 'fixed-reveal') return;
    const max = stage === 'running-buggy' ? buggyMax : targetCount;
    if (runningCount >= max) return;
    const timer = setTimeout(() => setRunningCount((c) => c + 1), reducedMotion ? 0 : 400);
    return () => clearTimeout(timer);
  }, [stage, runningCount, buggyMax, targetCount, reducedMotion]);

  function handleGo() {
    setTargetCount(matchRequestToTarget(requestText));
    setRunningCount(0);
    setStage('drafting');
  }

  function handleVerdict(choice: 'correct' | 'bug') {
    if (verdict) return;
    setVerdict(choice);
    recordFirstAttempt(BUG_SPOT_CHECK_ID, choice === 'bug');
  }

  function handleContinueToFix() {
    setRunningCount(0);
    setStage('fixed-reveal');
  }

  function handleFinish() {
    markCampComplete('new-helper');
    awardBadge('co-pilot');
    onJourneyComplete();
  }

  return (
    <section aria-label="Camp 9: The New Helper">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        The New Helper
      </h2>
      <div className={styles.intro}>
        Today · <GlossaryTerm id="ai-model" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP9_CONTENT.intro} onComplete={() => setStage('callback-pain')} />
      )}

      {stage === 'callback-pain' && (
        <div>
          <ol
            className={styles.sandwichList}
            aria-label="The 25-instruction sandwich program, again"
          >
            {SANDWICH_PROGRAM.map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ol>
          <Guide beats={CAMP9_CONTENT.callbackPain} onComplete={() => setStage('compose')} />
        </div>
      )}

      {stage === 'compose' && (
        <>
          <p className={styles.beat}>🤖 {CAMP9_CONTENT.composeIntro.join(' ')}</p>
          <div className={styles.chips} role="group" aria-label="Example requests">
            {EXAMPLE_REQUESTS.map((example) => (
              <button key={example.id} type="button" onClick={() => setRequestText(example.label)}>
                {example.label}
              </button>
            ))}
          </div>
          <label className={styles.requestLabel}>
            Your request
            <textarea
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              rows={2}
              className={styles.requestInput}
            />
          </label>
          <button type="button" disabled={requestText.trim().length === 0} onClick={handleGo}>
            GO
          </button>
        </>
      )}

      {stage === 'drafting' && (
        <p className={styles.beat} aria-live="polite">
          🤖 {CAMP9_CONTENT.drafting.join(' ')}
        </p>
      )}

      {stage === 'running-buggy' && (
        <>
          <p className={styles.beat}>You asked: "{requestText}"</p>
          <pre className={styles.code}>{buggySnippet(targetCount)}</pre>
          <p className={styles.output} aria-live="polite">
            Output: {Array.from({ length: runningCount }, (_, i) => i + 1).join(', ') || '…'}
          </p>
          {runningCount >= buggyMax && (
            <button type="button" onClick={() => setStage('check-yourself')}>
              Continue
            </button>
          )}
        </>
      )}

      {stage === 'check-yourself' && (
        <div>
          <p className={styles.beat}>You asked: "{requestText}"</p>
          <pre className={styles.code}>{buggySnippet(targetCount)}</pre>
          <p className={styles.output}>
            Output: {Array.from({ length: buggyMax }, (_, i) => i + 1).join(', ')}
          </p>
          <p role="alert" className={styles.checkPrompt}>
            {CAMP9_CONTENT.checkPrompt}
          </p>
          <div className={styles.verdictButtons}>
            <button
              type="button"
              disabled={verdict !== null}
              onClick={() => handleVerdict('correct')}
              className={verdict === 'correct' ? styles.verdictChosen : undefined}
            >
              Looks correct to me
            </button>
            <button
              type="button"
              disabled={verdict !== null}
              onClick={() => handleVerdict('bug')}
              className={verdict === 'bug' ? styles.verdictChosen : undefined}
            >
              There's a bug — it's wrong
            </button>
          </div>
          {verdict && (
            <p role="status" className={styles.feedback}>
              {verdict === 'bug'
                ? `You caught it! You asked for 1 to ${targetCount}, but this code stops at ${buggyMax} — a classic off-by-one bug.`
                : `Look again: you asked for 1 to ${targetCount}, but the output stopped at ${buggyMax}. Always check AI code against what you actually asked for.`}
            </p>
          )}
          {verdict && (
            <button type="button" onClick={handleContinueToFix}>
              See the fix
            </button>
          )}
        </div>
      )}

      {stage === 'fixed-reveal' && (
        <>
          <p className={styles.beat}>Here's the corrected code:</p>
          <pre className={styles.code}>{fixedSnippet(targetCount)}</pre>
          <p className={styles.output} aria-live="polite">
            Output: {Array.from({ length: runningCount }, (_, i) => i + 1).join(', ') || '…'}
          </p>
          {runningCount >= targetCount && (
            <button type="button" onClick={() => setStage('explainer')}>
              Continue
            </button>
          )}
        </>
      )}

      {stage === 'explainer' && (
        <Guide beats={CAMP9_CONTENT.explainer} onComplete={() => setStage('outro')} />
      )}

      {stage === 'outro' && <Guide beats={CAMP9_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
