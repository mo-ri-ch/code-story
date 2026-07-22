import { BADGES } from '../content/badges';
import type { BadgeId } from '../state/campOrder';
import styles from './BadgeShelf.module.css';

interface BadgeShelfProps {
  earnedBadges: readonly BadgeId[];
}

/** All 9 badge slots, filled in as earned (PRD §6). */
export function BadgeShelf({ earnedBadges }: BadgeShelfProps) {
  return (
    <ul className={styles.shelf} aria-label="Your badges">
      {BADGES.map((badge) => {
        const earned = earnedBadges.includes(badge.id);
        return (
          <li
            key={badge.id}
            className={earned ? styles.badgeEarned : styles.badgePending}
            title={badge.name}
          >
            <span aria-hidden="true" className={styles.icon}>
              {earned ? badge.icon : '⬡'}
            </span>
            <span className={styles.name}>
              {badge.name}
              {!earned && <span className={styles.srOnly}> (not yet earned)</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
