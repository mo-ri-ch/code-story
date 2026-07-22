import { useRef, useState } from 'react';
import { BADGES } from '../content/badges';
import { CAMPS } from '../content/camps';
import { downloadCanvasAsPng, drawCertificate } from '../lib/certificateImage';
import { useAutoFocus } from '../lib/useAutoFocus';
import { setDisplayName } from '../state/progress';
import { useProgress } from '../state/useProgress';
import { BadgeShelf } from './BadgeShelf';
import styles from './Certificate.module.css';
import { TowerOfAbstraction } from './TowerOfAbstraction';

interface CertificateProps {
  onBackToMountain: () => void;
}

/** The summit reward (PRD §5 end / §6): shown once Camp 9 is complete. Asks
 * for a self-chosen display name first — this is the only personal data the
 * app ever collects, kept locally (PRD §8). */
export function Certificate({ onBackToMountain }: CertificateProps) {
  const progress = useProgress();
  const [nameDraft, setNameDraft] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  const completedAt = progress.campTimestamps['new-helper']?.completedAt ?? Date.now();
  const dateLabel = new Date(completedAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  function handleSaveName() {
    const trimmed = nameDraft.trim();
    if (trimmed) setDisplayName(trimmed);
  }

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas || !progress.displayName) return;
    drawCertificate(canvas, {
      displayName: progress.displayName,
      badgeLines: BADGES.map((b) => `${b.icon} ${b.name}`),
      towerLabels: CAMPS.map((c) => c.towerLabel),
      dateLabel,
    });
    downloadCanvasAsPng(canvas, 'code-story-certificate.png');
  }

  if (!progress.displayName) {
    return (
      <section aria-label="Name your certificate">
        <h2 ref={headingRef} tabIndex={-1}>
          You reached the summit!
        </h2>
        <p>What name should go on your certificate?</p>
        <label className={styles.nameLabel}>
          Your name
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            maxLength={30}
          />
        </label>
        <button type="button" disabled={nameDraft.trim().length === 0} onClick={handleSaveName}>
          Continue
        </button>
      </section>
    );
  }

  return (
    <section aria-label="Certificate of completion" className={styles.certificate}>
      <h2 ref={headingRef} tabIndex={-1}>
        Tower of Abstraction — Certificate of Completion
      </h2>
      <p className={styles.awardedTo}>Awarded to: {progress.displayName}</p>
      <p className={styles.date}>{dateLabel}</p>

      <div className={styles.content}>
        <div>
          <h3>Badges earned</h3>
          <BadgeShelf earnedBadges={progress.badges} />
        </div>
        <div>
          <h3>The stack you built</h3>
          <TowerOfAbstraction completedCamps={progress.completedCamps} />
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" onClick={handleDownload}>
          Download as image
        </button>
        <button type="button" onClick={() => window.print()}>
          Print
        </button>
        <button type="button" onClick={onBackToMountain}>
          Back to mountain
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={800}
        height={520}
        className={styles.hiddenCanvas}
        aria-hidden="true"
      />
    </section>
  );
}
