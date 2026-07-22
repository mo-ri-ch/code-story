import type { KitchenLayout, RobotState } from '../../lib/robotProgram';
import styles from './KitchenGrid.module.css';

interface KitchenGridProps {
  layout: KitchenLayout;
  robot: RobotState;
}

export function KitchenGrid({ layout, robot }: KitchenGridProps) {
  const cells = [];
  for (let row = 0; row < layout.gridSize; row++) {
    for (let col = 0; col < layout.gridSize; col++) {
      const isRobot = robot.position.row === row && robot.position.col === col;
      const isEgg =
        layout.egg.row === row &&
        layout.egg.col === col &&
        !robot.holdingEgg &&
        !robot.eggDelivered;
      const isBowl = layout.bowl.row === row && layout.bowl.col === col;
      const eggInBowl = isBowl && robot.eggDelivered;

      let content = '';
      let contentLabel = '';
      if (isRobot) {
        content = robot.holdingEgg ? '🤖🥚' : '🤖';
        contentLabel = robot.holdingEgg ? 'Robot, holding the egg' : 'Robot';
      } else if (isEgg) {
        content = '🥚';
        contentLabel = 'Egg';
      } else if (eggInBowl) {
        content = '🥣🥚';
        contentLabel = 'Bowl, with the egg delivered';
      } else if (isBowl) {
        content = '🥣';
        contentLabel = 'Bowl';
      }

      cells.push(
        <div key={`${row}-${col}`} className={styles.cell}>
          {content && (
            <span role="img" aria-label={contentLabel}>
              {content}
            </span>
          )}
        </div>,
      );
    }
  }

  return (
    <div
      className={styles.grid}
      style={{ gridTemplateColumns: `repeat(${layout.gridSize}, 1fr)` }}
      role="img"
      aria-label={`Kitchen grid. ${
        robot.eggDelivered
          ? 'The egg has been delivered to the bowl.'
          : robot.holdingEgg
            ? 'The robot is holding the egg.'
            : 'The robot has not yet reached the egg.'
      }`}
    >
      {cells}
    </div>
  );
}
