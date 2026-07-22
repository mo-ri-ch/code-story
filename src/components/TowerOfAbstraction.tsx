import { CAMPS } from '../content/camps';
import type { CampId } from '../state/campOrder';
import styles from './TowerOfAbstraction.module.css';

interface TowerOfAbstractionProps {
  completedCamps: readonly CampId[];
}

/** Persistent visual of the stack of abstraction growing as camps complete
 * (PRD §5 intro). Camp 1 (Machine Code) is the foundation at the bottom. */
export function TowerOfAbstraction({ completedCamps }: TowerOfAbstractionProps) {
  return (
    <div className={styles.tower} aria-label="Tower of Abstraction progress">
      {CAMPS.map((camp) => {
        const built = completedCamps.includes(camp.id);
        return (
          <div
            key={camp.id}
            className={built ? styles.blockBuilt : styles.blockPending}
            aria-hidden={!built}
          >
            {built ? camp.towerLabel : ''}
          </div>
        );
      })}
    </div>
  );
}
