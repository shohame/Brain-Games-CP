export const X = "X";
export const O = "O";

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

export function createInitialState() {
  return { board: Array(9).fill(null), turn: X, outcome: null, winner: null };
}

export function evaluateState(state) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (state.board[a] && state.board[a] === state.board[b] && state.board[a] === state.board[c]) {
      return { outcome: "win", winner: state.board[a] };
    }
  }
  if (state.board.every(Boolean)) return { outcome: "draw", winner: null };
  return { outcome: null, winner: null };
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  return state.board.reduce((actions, value, index) => {
    if (!value) actions.push(index);
    return actions;
  }, []);
}

export function applyAction(state, index) {
  if (!Number.isInteger(index) || index < 0 || index > 8) {
    throw new RangeError("Action must be a board index from 0 to 8");
  }
  if (state.outcome) throw new Error("The game is already over");
  if (state.board[index]) throw new Error("That square is occupied");
  const board = state.board.slice();
  board[index] = state.turn;
  const result = evaluateState({ ...state, board });
  return {
    board,
    turn: result.outcome ? state.turn : (state.turn === X ? O : X),
    outcome: result.outcome,
    winner: result.winner
  };
}

function findWinningMove(state, symbol) {
  for (const index of getLegalActions(state)) {
    const next = applyAction(state, index);
    if (next.winner === symbol) return index;
  }
  return null;
}

function minimax(state, maximizing) {
  if (state.outcome === "win") return state.winner === O ? 10 : -10;
  if (state.outcome === "draw") return 0;
  const actions = getLegalActions(state);
  if (maximizing) {
    let best = -Infinity;
    for (const index of actions) best = Math.max(best, minimax(applyAction(state, index), false));
    return best;
  }
  let best = Infinity;
  for (const index of actions) best = Math.min(best, minimax(applyAction(state, index), true));
  return best;
}

export function chooseComputerMove(state, difficulty = "medium", random = Math.random) {
  const actions = getLegalActions(state);
  if (!actions.length) return null;
  if (difficulty === "easy") return actions[Math.floor(random() * actions.length)];
  if (difficulty === "medium") {
    const win = findWinningMove(state, O);
    if (win !== null) return win;
    const block = findWinningMove(state, X);
    if (block !== null) return block;
  }
  let bestScore = -Infinity;
  let candidates = [];
  for (const index of actions) {
    const score = minimax(applyAction(state, index), false);
    if (score > bestScore) {
      bestScore = score;
      candidates = [index];
    } else if (score === bestScore) {
      candidates.push(index);
    }
  }
  return candidates[Math.floor(random() * candidates.length)];
}
