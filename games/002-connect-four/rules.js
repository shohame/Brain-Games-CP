export const RED = "R";
export const YELLOW = "Y";
export const ROWS = 6;
export const COLUMNS = 7;

export function createInitialState() {
  return { board: Array(ROWS * COLUMNS).fill(null), turn: RED, outcome: null, winner: null };
}

export function evaluateState(state) {
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const symbol = state.board[row * COLUMNS + column];
      if (!symbol) continue;
      if (column <= COLUMNS - 4 &&
          state.board[row * COLUMNS + column + 1] === symbol &&
          state.board[row * COLUMNS + column + 2] === symbol &&
          state.board[row * COLUMNS + column + 3] === symbol) return { outcome: "win", winner: symbol };
      if (row <= ROWS - 4 &&
          state.board[(row + 1) * COLUMNS + column] === symbol &&
          state.board[(row + 2) * COLUMNS + column] === symbol &&
          state.board[(row + 3) * COLUMNS + column] === symbol) return { outcome: "win", winner: symbol };
      if (row <= ROWS - 4 && column <= COLUMNS - 4 &&
          state.board[(row + 1) * COLUMNS + column + 1] === symbol &&
          state.board[(row + 2) * COLUMNS + column + 2] === symbol &&
          state.board[(row + 3) * COLUMNS + column + 3] === symbol) return { outcome: "win", winner: symbol };
      if (row <= ROWS - 4 && column >= 3 &&
          state.board[(row + 1) * COLUMNS + column - 1] === symbol &&
          state.board[(row + 2) * COLUMNS + column - 2] === symbol &&
          state.board[(row + 3) * COLUMNS + column - 3] === symbol) return { outcome: "win", winner: symbol };
    }
  }
  if (state.board.every(Boolean)) return { outcome: "draw", winner: null };
  return { outcome: null, winner: null };
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  const actions = [];
  for (let column = 0; column < COLUMNS; column += 1) {
    if (state.board[column] === null) actions.push(column);
  }
  return actions;
}

export function applyAction(state, column) {
  if (!Number.isInteger(column) || column < 0 || column >= COLUMNS) {
    throw new RangeError("Action must be a column index from 0 to 6");
  }
  if (state.outcome) throw new Error("The game is already over");
  let row = ROWS - 1;
  while (row >= 0 && state.board[row * COLUMNS + column] !== null) row -= 1;
  if (row < 0) throw new Error("That column is full");
  const board = state.board.slice();
  board[row * COLUMNS + column] = state.turn;
  const result = evaluateState({ ...state, board });
  return {
    board,
    turn: result.outcome ? state.turn : (state.turn === RED ? YELLOW : RED),
    outcome: result.outcome,
    winner: result.winner
  };
}

function findWinningMove(state, symbol) {
  for (const column of getLegalActions(state)) {
    const next = applyAction({ ...state, turn: symbol }, column);
    if (next.winner === symbol) return column;
  }
  return null;
}

function positionScore(state) {
  if (state.outcome === "win") return state.winner === YELLOW ? 10000 : -10000;
  if (state.outcome === "draw") return 0;
  let score = 0;
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const symbol = state.board[row * COLUMNS + column];
      if (symbol === YELLOW) score += 1;
      if (symbol === RED) score -= 1;
    }
  }
  return score;
}

function minimax(state, depth) {
  const evaluation = evaluateState(state);
  const terminal = evaluation.outcome ? evaluation : null;
  if (terminal || depth === 0) {
    return positionScore({ ...state, outcome: terminal?.outcome || null, winner: terminal?.winner || null });
  }
  const actions = getLegalActions(state);
  if (state.turn === YELLOW) {
    let best = -Infinity;
    for (const column of actions) best = Math.max(best, minimax(applyAction(state, column), depth - 1));
    return best;
  }
  let best = Infinity;
  for (const column of actions) best = Math.min(best, minimax(applyAction(state, column), depth - 1));
  return best;
}

export function chooseComputerMove(state, difficulty = "medium", random = Math.random) {
  const actions = getLegalActions(state);
  if (!actions.length) return null;
  if (difficulty === "easy") return actions[Math.floor(random() * actions.length)];
  if (difficulty === "medium") {
    const win = findWinningMove(state, YELLOW);
    if (win !== null) return win;
    const block = findWinningMove(state, RED);
    if (block !== null) return block;
  }
  const preferred = [3, 2, 4, 1, 5, 0, 6];
  let bestScore = -Infinity;
  let candidates = [];
  for (const column of preferred) {
    if (!actions.includes(column)) continue;
    const next = applyAction(state, column);
    const score = minimax(next, difficulty === "hard" ? 7 : 1);
    if (score > bestScore) {
      bestScore = score;
      candidates = [column];
    } else if (score === bestScore) {
      candidates.push(column);
    }
  }
  return candidates[Math.floor(random() * candidates.length)];
}
