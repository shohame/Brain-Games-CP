export function createInitialState(diskCount = 3) {
  if (!Number.isInteger(diskCount) || diskCount < 3 || diskCount > 8) {
    throw new RangeError("Disk count must be from 3 to 8");
  }
  return {
    pegs: [Array.from({ length: diskCount }, (_, index) => diskCount - index), [], []],
    diskCount,
    moves: 0,
    outcome: null,
    winner: null
  };
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  const actions = [];
  for (let from = 0; from < 3; from += 1) {
    if (!state.pegs[from].length) continue;
    const disk = state.pegs[from][state.pegs[from].length - 1];
    for (let to = 0; to < 3; to += 1) {
      if (from === to) continue;
      const target = state.pegs[to][state.pegs[to].length - 1];
      if (target === undefined || disk < target) actions.push({ from, to });
    }
  }
  return actions;
}

export function evaluateState(state) {
  const goal = state.pegs[2];
  if (goal.length === state.diskCount &&
      goal.every((disk, index) => disk === state.diskCount - index) &&
      state.pegs[0].length === 0 &&
      state.pegs[1].length === 0) {
    return { outcome: "win", winner: "player" };
  }
  return { outcome: null, winner: null };
}

export function applyAction(state, from, to) {
  if (![from, to].every((peg) => Number.isInteger(peg) && peg >= 0 && peg <= 2)) {
    throw new RangeError("Peg indices must be 0, 1 or 2");
  }
  if (state.outcome) throw new Error("The puzzle is already solved");
  if (from === to) throw new Error("Choose a different peg");
  if (!state.pegs[from].length) throw new Error("The source peg is empty");
  const disk = state.pegs[from][state.pegs[from].length - 1];
  const target = state.pegs[to][state.pegs[to].length - 1];
  if (target !== undefined && disk > target) throw new Error("A larger disk cannot go on a smaller disk");
  const pegs = state.pegs.map((peg) => peg.slice());
  pegs[from].pop();
  pegs[to].push(disk);
  const result = evaluateState({ ...state, pegs });
  return {
    pegs,
    diskCount: state.diskCount,
    moves: state.moves + 1,
    outcome: result.outcome,
    winner: result.winner
  };
}

export function getMinimumMoves(diskCount) {
  if (!Number.isInteger(diskCount) || diskCount < 1) throw new RangeError("Disk count must be positive");
  return 2 ** diskCount - 1;
}

function stateKey(state) {
  return state.pegs.map((peg) => peg.join(",")).join("|");
}

export function getHintMove(state) {
  if (state.outcome) return null;
  const queue = [{ state, first: null }];
  const visited = new Set([stateKey(state)]);
  while (queue.length) {
    const current = queue.shift();
    for (const action of getLegalActions(current.state)) {
      const next = applyAction(current.state, action.from, action.to);
      if (next.outcome) return current.first || action;
      const key = stateKey(next);
      if (visited.has(key)) continue;
      visited.add(key);
      queue.push({ state: next, first: current.first || action });
    }
  }
  return null;
}
