export const BLACK = "b";
export const WHITE = "w";

export const POINTS = [
  [50,50],[50,50],[50,50],[50,50],
];

export const MILLS = [
  [0,1,2],[2,3,4],[4,5,6],[6,7,0],
  [8,9,10],[10,11,12],[12,13,14],[14,15,8],
  [16,17,18],[18,19,20],[20,21,22],[22,23,16],
  [1,9,17],[3,11,19],[5,13,21],[7,15,23]
];

export const ADJACENCY = (() => {
  const adjacency = Array.from({ length: 24 }, () => new Set());
  for (const ring of [[0,1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23]]) {
    ring.forEach((point, index) => {
      adjacency[point].add(ring[(index + 1) % ring.length]);
      adjacency[point].add(ring[(index + ring.length - 1) % ring.length]);
    });
  }
  for (const pair of [[1,9],[9,17],[3,11],[11,19],[5,13],[13,21],[7,15],[15,23]]) {
    adjacency[pair[0]].add(pair[1]);
    adjacency[pair[1]].add(pair[0]);
  }
  return adjacency.map((set) => [...set]);
})();

export function createInitialState() {
  return {
    board: Array(24).fill(null),
    turn: BLACK,
    unplaced: { b: 9, w: 9 },
    phase: "place",
    removeRequired: false,
    outcome: null,
    winner: null
  };
}

export function getMills(state, piece) {
  return MILLS.filter((mill) => mill.every((point) => state.board[point] === piece));
}

export function isPointInMill(state, point, piece) {
  return MILLS.some((mill) => mill.includes(point) && mill.every((candidate) => state.board[candidate] === piece));
}

export function getPieceCount(state, piece) {
  return state.board.filter((point) => point === piece).length;
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  const opponent = state.turn === BLACK ? WHITE : BLACK;
  if (state.removeRequired) {
    const opponentPoints = state.board.map((piece, point) => piece === opponent ? point : null).filter((point) => point !== null);
    const removable = opponentPoints.filter((point) => !isPointInMill(state, point, opponent));
    const candidates = removable.length ? removable : opponentPoints;
    return candidates.map((point) => ({ type: "remove", from: point }));
  }
  if (state.unplaced[state.turn] > 0) {
    return state.board.reduce((actions, piece, point) => {
      if (piece === null) actions.push({ type: "place", to: point });
      return actions;
    }, []);
  }
  const ownCount = getPieceCount(state, state.turn);
  const actions = [];
  for (let from = 0; from < 24; from += 1) {
    if (state.board[from] !== state.turn) continue;
    const targets = ownCount === 3
      ? state.board.map((piece, point) => piece === null ? point : null).filter((point) => point !== null)
      : ADJACENCY[from].filter((point) => state.board[point] === null);
    for (const to of targets) actions.push({ type: "move", from, to });
  }
  return actions;
}

export function evaluateState(state) {
  for (const piece of [BLACK, WHITE]) {
    const count = getPieceCount(state, piece);
    if (state.phase === "move" && count < 3) {
      return { outcome: "win", winner: piece === BLACK ? WHITE : BLACK };
    }
  }
  if (state.phase === "move") {
    const opponent = state.turn === BLACK ? WHITE : BLACK;
    if (!getLegalActions({ ...state, turn: state.turn, removeRequired: false }).length) {
      return { outcome: "win", winner: opponent };
    }
  }
  return { outcome: null, winner: null };
}

export function applyAction(state, action) {
  if (state.outcome) throw new Error("The game is already over");
  const legal = getLegalActions(state).some((candidate) =>
    candidate.type === action?.type &&
    (candidate.to === undefined || candidate.to === action.to) &&
    (candidate.from === undefined || candidate.from === action.from));
  if (!legal) throw new Error("Illegal action");
  const board = state.board.slice();
  const unplaced = { ...state.unplaced };
  let removeRequired = false;

  if (action.type === "place") {
    board[action.to] = state.turn;
    unplaced[state.turn] -= 1;
  } else if (action.type === "move") {
    board[action.from] = null;
    board[action.to] = state.turn;
  } else if (action.type === "remove") {
    board[action.from] = null;
  }

  let turn = state.turn;
  if (action.type === "remove") {
    turn = state.turn === BLACK ? WHITE : BLACK;
  } else if (action.type === "place" || action.type === "move") {
    const target = action.type === "place" ? action.to : action.to;
    removeRequired = MILLS.some((mill) =>
      mill.includes(target) && mill.every((point) => board[point] === state.turn));
    if (removeRequired) turn = state.turn;
  }

  let phase = state.phase;
  if (unplaced.b === 0 && unplaced.w === 0) phase = "move";
  const next = { board, turn, unplaced, phase, removeRequired, outcome: null, winner: null };
  if (!removeRequired && action.type !== "remove") {
    next.turn = state.turn === BLACK ? WHITE : BLACK;
  }
  const result = evaluateState(next);
  return { ...next, outcome: result.outcome, winner: result.winner };
}

export function chooseComputerMove(state, difficulty = "easy", random = Math.random) {
  const actions = getLegalActions(state);
  if (!actions.length) return null;
  if (difficulty === "easy") return actions[Math.floor(random() * actions.length)];
  for (const action of actions) {
    const next = applyAction(state, action);
    if (next.removeRequired) return action;
  }
  return actions[Math.floor(random() * actions.length)];
}
