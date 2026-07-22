import { CAMPS } from '../content/camps';
import { useAutoFocus } from '../lib/useAutoFocus';
import { isCampComplete, isCampUnlocked } from '../state/progress';
import type { CampId } from '../state/campOrder';
import { useProgress } from '../state/useProgress';
import { BadgeShelf } from './BadgeShelf';
import { TowerOfAbstraction } from './TowerOfAbstraction';
import styles from './TimelineMountain.module.css';

interface TimelineMountainProps {
  onEnterCamp: (campId: CampId) => void;
}

type CampStatus = 'complete' | 'available' | 'locked';

function getStatus(campId: CampId, hasContent: boolean): CampStatus {
  if (isCampComplete(campId)) return 'complete';
  if (hasContent && isCampUnlocked(campId)) return 'available';
  return 'locked';
}

/** The main dashboard: all 9 camps as a linear path up a mountain (PRD §5).
 * Camps unlock strictly in order, and camps without content yet (Phase 2+)
 * always render locked, even if the progress store would allow entry. */
export function TimelineMountain({ onEnterCamp }: TimelineMountainProps) {
  const progress = useProgress();
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  return (
    <div className={styles.layout}>
      <div className={styles.main}>
        <h2 ref={headingRef} tabIndex={-1} className={styles.heading}>
          Choose a camp
        </h2>
        <ol className={styles.path} aria-label="Camps, in order">
          {CAMPS.map((camp) => {
            const status = getStatus(camp.id, camp.hasContent);
            const locked = status === 'locked';
            return (
              <li key={camp.id} className={styles.node}>
                <button
                  type="button"
                  className={
                    status === 'complete'
                      ? styles.nodeButtonComplete
                      : status === 'available'
                        ? styles.nodeButtonAvailable
                        : styles.nodeButtonLocked
                  }
                  disabled={locked}
                  onClick={() => onEnterCamp(camp.id)}
                  aria-label={`Camp ${camp.order}: ${camp.title} — ${
                    status === 'complete'
                      ? 'completed'
                      : status === 'available'
                        ? 'available'
                        : 'locked'
                  }`}
                >
                  <span className={styles.nodeIcon} aria-hidden="true">
                    {status === 'complete' ? '✓' : locked ? '🔒' : camp.order}
                  </span>
                  <span className={styles.nodeLabel}>
                    <span className={styles.nodeEra}>{camp.era}</span>
                    <span className={styles.nodeTitle}>{camp.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <aside className={styles.sidebar} aria-label="Your progress">
        <p className={styles.progressSummary}>
          {progress.completedCamps.length} / {CAMPS.length} camps · {progress.badges.length} badges
        </p>
        <TowerOfAbstraction completedCamps={progress.completedCamps} />
        <BadgeShelf earnedBadges={progress.badges} />
      </aside>
    </div>
  );
}
