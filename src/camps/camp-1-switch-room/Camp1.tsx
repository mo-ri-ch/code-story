import { useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import { CAMP1_CONTENT, HI_PATTERNS } from '../../content/camp1';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { awardBadge, markCampComplete } from '../../state/progress';
import { LetterMission } from './LetterMission';
import styles from './Camp1.module.css';

type Stage =
  'intro' | 'mission-h' | 'mission-i' | 'success-guide' | 'pain-name' | 'pain-interrupt' | 'outro';

const NAME_LETTERS_BEFORE_INTERRUPT = 2;

interface Camp1Props {
  onExit: () => void;
}

function ReferenceCard() {
  return (
    <div className={styles.card} aria-label="Reference card">
      <p className={styles.cardTitle}>Reference card</p>
      {HI_PATTERNS.map(({ letter, bits }) => (
        <p key={letter} className={styles.cardRow}>
          <strong>{letter}</strong> = <span className={styles.bits}>{bits}</span>
        </p>
      ))}
    </div>
  );
}

export function Camp1({ onExit }: Camp1Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [nameLettersSpelled, setNameLettersSpelled] = useState(0);
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  function handleFinish() {
    markCampComplete('switch-room');
    awardBadge('switch-flipper');
    onExit();
  }

  return (
    <section aria-label="Camp 1: The Switch Room">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        The Switch Room
      </h2>
      <div className={styles.intro}>
        1940s · <GlossaryTerm id="cpu" /> · <GlossaryTerm id="binary" /> ·{' '}
        <GlossaryTerm id="byte" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP1_CONTENT.intro} onComplete={() => setStage('mission-h')} />
      )}

      {stage === 'mission-h' && (
        <>
          <p className={styles.beat}>🤖 {CAMP1_CONTENT.beforeMissionH.join(' ')}</p>
          <ReferenceCard />
          <LetterMission
            prompt="Spell H"
            targetBits={HI_PATTERNS[0].bits}
            onSuccess={() => setStage('mission-i')}
          />
        </>
      )}

      {stage === 'mission-i' && (
        <>
          <p className={styles.beat}>🤖 {CAMP1_CONTENT.beforeMissionI.join(' ')}</p>
          <ReferenceCard />
          <LetterMission
            prompt="Now spell I"
            targetBits={HI_PATTERNS[1].bits}
            onSuccess={() => setStage('success-guide')}
          />
        </>
      )}

      {stage === 'success-guide' && (
        <Guide beats={CAMP1_CONTENT.afterMissionSuccess} onComplete={() => setStage('pain-name')} />
      )}

      {stage === 'pain-name' && (
        <>
          <p className={styles.beat}>
            Letter {nameLettersSpelled + 1} of {NAME_LETTERS_BEFORE_INTERRUPT}
          </p>
          <LetterMission
            key={nameLettersSpelled}
            prompt="Spell a letter of your name"
            onSuccess={() => {
              const next = nameLettersSpelled + 1;
              if (next >= NAME_LETTERS_BEFORE_INTERRUPT) {
                setStage('pain-interrupt');
              } else {
                setNameLettersSpelled(next);
              }
            }}
          />
        </>
      )}

      {stage === 'pain-interrupt' && (
        <Guide beats={CAMP1_CONTENT.painInterrupt} onComplete={() => setStage('outro')} />
      )}

      {stage === 'outro' && <Guide beats={CAMP1_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
