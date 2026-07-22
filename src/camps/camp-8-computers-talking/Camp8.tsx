import { useEffect, useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import {
  CAMP8_CONTENT,
  STARTING_LEADERBOARD,
  WEATHER_QUESTIONS,
  type LeaderboardEntry,
} from '../../content/camp8';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { awardBadge, markCampComplete } from '../../state/progress';
import styles from './Camp8.module.css';

type Stage = 'intro' | 'pain' | 'ask-task' | 'ask-success' | 'send-task' | 'send-success' | 'outro';
type AskPhase = 'idle' | 'sending' | 'processing' | 'received';
type SendPhase = 'idle' | 'sending' | 'received-ack';

const SEND_SCORE = 15;

interface Camp8Props {
  onExit: () => void;
}

export function Camp8({ onExit }: Camp8Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [askPhase, setAskPhase] = useState<AskPhase>('idle');
  const [playerName, setPlayerName] = useState('');
  const [sendPhase, setSendPhase] = useState<SendPhase>('idle');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([...STARTING_LEADERBOARD]);
  const reducedMotion = useReducedMotion();
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const selectedQuestion = WEATHER_QUESTIONS.find((q) => q.id === selectedQuestionId) ?? null;

  useEffect(() => {
    if (askPhase === 'idle' || askPhase === 'received') return;
    const next: AskPhase = askPhase === 'sending' ? 'processing' : 'received';
    const timer = setTimeout(() => setAskPhase(next), reducedMotion ? 0 : 700);
    return () => clearTimeout(timer);
  }, [askPhase, reducedMotion]);

  useEffect(() => {
    if (sendPhase !== 'sending') return;
    const timer = setTimeout(
      () => {
        setSendPhase('received-ack');
        setLeaderboard((prev) => [...prev, { name: playerName.trim(), score: SEND_SCORE }]);
      },
      reducedMotion ? 0 : 700,
    );
    return () => clearTimeout(timer);
  }, [sendPhase, reducedMotion, playerName]);

  function handleFinish() {
    markCampComplete('computers-talking');
    awardBadge('messenger');
    onExit();
  }

  return (
    <section aria-label="Camp 8: Computers Talking to Computers">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        Computers Talking to Computers
      </h2>
      <div className={styles.intro}>
        1990s–2000s · <GlossaryTerm id="api" /> · <GlossaryTerm id="request" /> ·{' '}
        <GlossaryTerm id="response" /> · <GlossaryTerm id="server" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP8_CONTENT.intro} onComplete={() => setStage('pain')} />
      )}

      {stage === 'pain' && (
        <Guide beats={CAMP8_CONTENT.pain} onComplete={() => setStage('ask-task')} />
      )}

      {stage === 'ask-task' && (
        <>
          <p className={styles.beat}>🤖 {CAMP8_CONTENT.askIntro.join(' ')}</p>

          {askPhase === 'idle' && (
            <>
              <div className={styles.questionChips} role="group" aria-label="Questions to ask">
                {WEATHER_QUESTIONS.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    aria-pressed={selectedQuestionId === q.id}
                    className={selectedQuestionId === q.id ? styles.chipSelected : styles.chip}
                    onClick={() => setSelectedQuestionId(q.id)}
                  >
                    {q.question}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!selectedQuestionId}
                onClick={() => setAskPhase('sending')}
              >
                ASK
              </button>
            </>
          )}

          {askPhase !== 'idle' && selectedQuestion && (
            <div className={styles.networkMap} aria-live="polite">
              <p className={styles.networkStep}>
                {askPhase === 'sending' && '✉️ Sending your question to the server…'}
                {askPhase === 'processing' && '🖥️ Server is waking up and looking it up…'}
                {askPhase === 'received' && '✉️ Response received!'}
              </p>
              {askPhase === 'received' && (
                <div className={styles.responseCard}>
                  <p>
                    <code>
                      {'{'}"city": "{selectedQuestion.city}", "temp": "{selectedQuestion.temp}"{'}'}
                    </code>
                  </p>
                </div>
              )}
            </div>
          )}

          {askPhase === 'received' && (
            <button type="button" onClick={() => setStage('ask-success')}>
              Continue
            </button>
          )}
        </>
      )}

      {stage === 'ask-success' && (
        <Guide beats={CAMP8_CONTENT.askSuccess} onComplete={() => setStage('send-task')} />
      )}

      {stage === 'send-task' && (
        <>
          <p className={styles.beat}>🤖 {CAMP8_CONTENT.sendIntro.join(' ')}</p>

          {sendPhase !== 'received-ack' && (
            <div className={styles.sendForm}>
              <label className={styles.nameLabel}>
                Your name
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  disabled={sendPhase === 'sending'}
                  maxLength={20}
                />
              </label>
              <button
                type="button"
                disabled={playerName.trim().length === 0 || sendPhase === 'sending'}
                onClick={() => setSendPhase('sending')}
              >
                {sendPhase === 'sending' ? 'Sending…' : 'SEND'}
              </button>
            </div>
          )}

          {sendPhase === 'received-ack' && (
            <p role="status" className={styles.beat}>
              ✉️ Sent! The leaderboard server added you.
            </p>
          )}

          <ol className={styles.leaderboard} aria-label="Leaderboard (this session only)">
            {leaderboard.map((entry, index) => (
              <li key={`${entry.name}-${index}`}>
                {entry.name} — {entry.score}
              </li>
            ))}
          </ol>

          {sendPhase === 'received-ack' && (
            <button type="button" onClick={() => setStage('send-success')}>
              Continue
            </button>
          )}
        </>
      )}

      {stage === 'send-success' && (
        <Guide beats={CAMP8_CONTENT.sendSuccess} onComplete={() => setStage('outro')} />
      )}

      {stage === 'outro' && <Guide beats={CAMP8_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
