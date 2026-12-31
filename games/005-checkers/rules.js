export const BLACK = "b";
export const RED = "r";
export const ROWS = 8;
export const COLUMNS = 8;

export function createInitialState() {
  const board = Array(ROWS * COLUMNS).fill(null);
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const index = row * COLUMNS + column;
      if ((row + column) % 2 !== 1) continue;
      if (row < 3) board[index] = BLACK;
      if (row > 4) board[index] = RED;
    }
  }
  return { board, turn: BLACK, continuedFrom: null, outcome: null, winner: null };
}

function directions(piece) {
  if (piece === "b" || piece === "B") {
    const directions = [[1, -1], [1, 1]];
    if (piece === "B") directions.push([-1, -1], [-1, 1]);
    return directions;
  }
  if (piece === "r" || piece === "R") {
    const directions = [[-1, -1], [-1, 1]];
    if (piece === "R") directions.push([1, -1], [1, 1]);
    return directions;
  }
  return [];
}

function capturesFrom(state, from) {
  const piece = state.board[from];
  if (!piece) return [];
  const row = Math.floor(from / COLUMNS);
  const column = from % COLUMNS;
  const actions = [];
  for (const [rowOffset, columnOffset] of directions(piece)) {
    const middleRow = row + rowOffset;
    const middleColumn = column + columnOffset;
    const toRow = row + rowOffset * 2;
    const toColumn = column + columnOffset * 2;
    if (toRow < 0 || toRow >= ROWS || toColumn < 0 || toColumn >= COLUMNS) continue;
    const middle = middleRow * COLUMNS + middleColumn;
    const to = toRow * COLUMNS + toColumn;
    const middlePiece = state.board[middle];
    if (middlePiece) {
      const opponent = piece.toLowerCase() === BLACK ? RED : BLACK;
      if (middlePiece.toLowerCase() === opponent && state.board[to] === null) {
        actions.push({ from, to, capture: true, jumped: middle });
      }
    }
  }
  return actions;
}

function captureActions(state) {
  const actions = [];
  if (state.continuedFrom !== null) return capturesFrom(state, state.continuedFrom);
  for (let from = 0; from < state.board.length; from += 1) {
    const piece = state.board[from];
    if (piece && piece.toLowerCase() === state.turn) actions.push(...capturesFrom(state, from));
  }
  return actions;
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  const captures = captureActions(state);
  if (captures.length) return captures;
  if (state.continuedFrom !== null) return [];
  const actions = [];
  for (let from = 0; from < state.board.length; from += 1) {
    const piece = state.board[from];
    if (!piece || piece.toLowerCase() !== state.turn) continue;
    const row = Math.floor(from / COLUMNS);
    const column = from % COLUMNS;
    for (const [rowOffset, columnOffset] of directions(piece)) {
      const toRow = row + rowOffset;
      const toColumn = column + columnOffset;
      if (toRow < 0 || toRow >= ROWS || toColumn < 0 || toColumn >= COLUMNS) continue;
      const to = toRow * COLUMNS + toColumn;
      if (state.board[to] === null) actions.push({ from, to, capture: false, jumped: null });
    }
  }
  return actions;
}

export function evaluateState(state) {
  let black = 0;
  let red = 0;
  for (const piece of state.board) {
    if (piece?.toLowerCase() === BLACK) black += 1;
    if (piece?.toLowerCase() === RED) red += 1;
  }
  if (black === 0) return { outcome: "win", winner: RED };
  if (red === 0) return { outcome: "win", winner: BLACK };
  if (!getLegalActions({ ...state, turn: state.turn }).length) {
    return { outcome: "win", winner: state.turn === BLACK ? RED : BLACK };
  }
  return { outcome: null, winner: null };
}

export function applyAction(state, action) {
  if (state.outcome) throw new Error("The game is already over");
  const legal = getLegalActions(state).some((candidate) =>
    candidate.from === action?.from && candidate.to === action?.to && candidate.capture === action?.capture);
  if (!legal) throw new Error("That move is illegal");
  const board = state.board.slice();
  const piece = board[action.from];
  board[action.to] = piece;
  board[action.from] = null;
  if (action.capture) board[action.jumped] = null;
  let promoted = piece;
  if (piece === BLACK && Math.floor(action.to / COLUMNS) === ROWS - 1) promoted = "B";
  if (piece === RED && Math.floor(action.to / COLUMNS) === 0) promoted = "R";
  board[action.to] = promoted;

  let turn = state.turn;
  let continuedFrom = null;
  if (action.capture && !promoted.toLowerCase().includes("x") &&
      promoted === piece && capturesFrom({ ...state, board, continuedFrom: action.to }, action.to).length) {
    turn = state.turn;
    continuedFrom = action.to;
  } else if (action.capture && promoted !== piece && capturesFrom({ ...state, board, continuedFrom: action.to }, action.to).length) {
    turn = state.turn;
    continuedFrom = action.to;
  } else {
    turn = state.turn === BLACK ? RED : BLACK;
  }
  const result = evaluateState({ board, turn, continuedFrom, outcome: null, winner: null });
  return { board, turn, continuedFrom, outcome: result.outcome, winner: result.winner };
}

function materialScore(state) {
  let score = 0;
  for (const piece of state.board) {
    if (piece === BLACK) score -= 100;
    if (piece === "B") score -= 175;
    if (piece === RED) score += 100;
    if (piece === "R") score += 175;
  }
  return score;
}

export function chooseComputerMove(state, difficulty = "medium", random = Math.random) {
  const actions = getLegalActions(state);
  if (!actions.length) return null;
  if (difficulty === "easy") return actions[Math.floor(random() * actions.length)];
  if (difficulty === "medium") {
    const captures = actions.filter((action) => action.capture);
    if (captures.length) return captures[Math.floor(random() * captures.length)];
  }
  let best = -Infinity;
  let candidates = [];
  for (const action of actions) {
    const next = applyAction(state, action);
    const score = materialScore(next);
    if (score > best) {
      best = score;
      candidates = [action];
    } else if (score === best) {
      candidates.push(action);
    }
  }
  return candidates[Math.floor(random() * candidates.length)];
}
