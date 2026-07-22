import { useState } from 'react';
import { SwitchPanel } from '../../components/SwitchPanel';
import { bitsToChar, switchesToBits } from '../../lib/binary';
import styles from './LetterMission.module.css';

interface LetterMissionProps {
  prompt: string;
  /** If set, the switches must spell exactly this byte to succeed. If
   * unset, any byte that decodes to a printable character succeeds — used
   * for the "spell your own name" pain moment, which has no fixed target. */
  targetBits?: string;
  onSuccess: (char: string) => void;
}

export function LetterMission({ prompt, targetBits, onSuccess }: LetterMissionProps) {
  const [switches, setSwitches] = useState<boolean[]>(Array(8).fill(false));
  const [feedback, setFeedback] = useState<string | null>(null);
  const [lit, setLit] = useState<string | null>(null);

  const bits = switchesToBits(switches);

  function handleLightItUp() {
    const char = bitsToChar(bits);
    const success = targetBits ? bits === targetBits : char !== null;
    if (success && char) {
      setLit(char);
      setFeedback(null);
    } else {
      setFeedback(
        targetBits
          ? 'Not quite — check the reference card and try again.'
          : "That pattern isn't a letter — check the card and try again.",
      );
    }
  }

  function handleContinue() {
    if (lit) onSuccess(lit);
  }

  return (
    <div className={styles.mission}>
      <p className={styles.prompt}>{prompt}</p>

      <div className={styles.crt} aria-live="polite" aria-label="CRT screen">
        <span className={styles.crtLetter}>{lit ?? '?'}</span>
      </div>

      <SwitchPanel value={switches} onChange={setSwitches} label={`${prompt} — switch panel`} />
      <p className={styles.bits}>Current pattern: {bits}</p>

      {feedback && (
        <p role="alert" className={styles.feedback}>
          {feedback}
        </p>
      )}

      {lit ? (
        <button type="button" onClick={handleContinue}>
          Continue
        </button>
      ) : (
        <button type="button" onClick={handleLightItUp}>
          Light It Up
        </button>
      )}
    </div>
  );
}
