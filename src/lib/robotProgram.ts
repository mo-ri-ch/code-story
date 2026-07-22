/** Pure grid-robot simulation for Camp 2's "robot chef in assembly" task. */

export type Instruction = 'MOV_UP' | 'MOV_DOWN' | 'MOV_LEFT' | 'MOV_RIGHT' | 'GRAB' | 'DROP';

export const INSTRUCTIONS: readonly Instruction[] = [
  'MOV_UP',
  'MOV_DOWN',
  'MOV_LEFT',
  'MOV_RIGHT',
  'GRAB',
  'DROP',
];

export const INSTRUCTION_LABELS: Record<Instruction, string> = {
  MOV_UP: 'MOV UP',
  MOV_DOWN: 'MOV DOWN',
  MOV_LEFT: 'MOV LEFT',
  MOV_RIGHT: 'MOV RIGHT',
  GRAB: 'GRAB',
  DROP: 'DROP',
};

/** Illustrative binary "translation" for each instruction (PRD example:
 * MOV RIGHT -> 00010011) — flavor, not a real ISA encoding. */
export const INSTRUCTION_OPCODES: Record<Instruction, string> = {
  MOV_UP: '00010001',
  MOV_DOWN: '00010010',
  MOV_LEFT: '00010100',
  MOV_RIGHT: '00010011',
  GRAB: '00100001',
  DROP: '00100010',
};

export interface GridPosition {
  row: number;
  col: number;
}

export interface RobotState {
  position: GridPosition;
  holdingEgg: boolean;
  eggDelivered: boolean;
}

export interface KitchenLayout {
  gridSize: number;
  start: GridPosition;
  egg: GridPosition;
  bowl: GridPosition;
}

/** Start -> egg -> bowl solvable in exactly 6 instructions
 * (RIGHT, RIGHT, GRAB, DOWN, DOWN, DROP), matching the PRD's ~6-instruction mission. */
export const EGG_MISSION_LAYOUT: KitchenLayout = {
  gridSize: 5,
  start: { row: 0, col: 0 },
  egg: { row: 0, col: 2 },
  bowl: { row: 2, col: 2 },
};

function samePosition(a: GridPosition, b: GridPosition): boolean {
  return a.row === b.row && a.col === b.col;
}

function clamp(value: number, max: number): number {
  return Math.max(0, Math.min(max, value));
}

export function initialRobotState(layout: KitchenLayout): RobotState {
  return { position: layout.start, holdingEgg: false, eggDelivered: false };
}

/** Applies one instruction. Invalid moves (into a wall) and invalid
 * GRAB/DROP (wrong place, wrong time) are no-ops, not failures — mistakes
 * should be forgiving to a first-time learner, not punishing. */
export function stepRobot(
  state: RobotState,
  instruction: Instruction,
  layout: KitchenLayout,
): RobotState {
  const { row, col } = state.position;
  const maxIndex = layout.gridSize - 1;

  switch (instruction) {
    case 'MOV_UP':
      return { ...state, position: { row: clamp(row - 1, maxIndex), col } };
    case 'MOV_DOWN':
      return { ...state, position: { row: clamp(row + 1, maxIndex), col } };
    case 'MOV_LEFT':
      return { ...state, position: { row, col: clamp(col - 1, maxIndex) } };
    case 'MOV_RIGHT':
      return { ...state, position: { row, col: clamp(col + 1, maxIndex) } };
    case 'GRAB':
      if (!state.holdingEgg && !state.eggDelivered && samePosition(state.position, layout.egg)) {
        return { ...state, holdingEgg: true };
      }
      return state;
    case 'DROP':
      if (state.holdingEgg && samePosition(state.position, layout.bowl)) {
        return { ...state, holdingEgg: false, eggDelivered: true };
      }
      return state;
  }
}

/** Runs a full program and returns every intermediate state, including the
 * starting state at index 0 — so history[i] is the state after i instructions. */
export function runProgram(
  instructions: readonly Instruction[],
  layout: KitchenLayout,
): RobotState[] {
  const history: RobotState[] = [initialRobotState(layout)];
  for (const instruction of instructions) {
    history.push(stepRobot(history[history.length - 1], instruction, layout));
  }
  return history;
}
