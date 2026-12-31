export const WOLF = "wolf";
export const SHEEP = "sheep";
export const CARROT = "carrot";
export const LEFT = "left";
export const RIGHT = "right";

export function createInitialState() {
  return {
    farmer: LEFT,
    wolf: LEFT,
    sheep: LEFT,
    carrot: LEFT,
    boatSide: LEFT,
    outcome: null,
    winner: null
  };
}

function opposite(side) {
  return side === LEFT ? RIGHT : LEFT;
}

export function isSafeState(state) {
  for (const side of [LEFT, RIGHT]) {
    if (state.farmer !== side) {
      if (state.wolf === side && state.sheep === side) return false;
      if (state.sheep === side && state.carrot === side) return false;
    }
  }
  return true;
}

export function evaluateState(state) {
  if (state.farmer === RIGHT &&
      state.wolf === RIGHT &&
      state.sheep === RIGHT &&
      state.carrot === RIGHT) {
    return { outcome: "win", winner: "player" };
  }
  return { outcome: null, winner: null };
}

export function getLegalActions(state) {
  if (state.outcome) return [];
  const actions = [null];
  for (const cargo of [WOLF, SHEEP, CARROT]) {
    if (state[cargo] === state.boatSide) actions.push(cargo);
  }
  return actions;
}

export function applyAction(state, cargo = null) {
  if (state.outcome) throw new Error("The puzzle is already solved");
  if (cargo !== null && ![WOLF, SHEEP, CARROT].includes(cargo)) {
    throw new RangeError("Cargo must be wolf, sheep, carrot or null");
  }
  if (state.farmer !== state.boatSide) throw new Error("The farmer is not with the boat");
  if (cargo !== null && state[cargo] !== state.boatSide) throw new Error("That cargo is not on the boat side");
  const next = { ...state };
  const destination = opposite(state.boatSide);
  next.farmer = destination;
  next.boatSide = destination;
  if (cargo !== null) next[cargo] = destination;
  next.outcome = null;
  next.winner = null;
  if (!isSafeState(next)) throw new Error("That crossing leaves a dangerous pair alone");
  const result = evaluateState(next);
  return { ...next, outcome: result.outcome, winner: result.winner };
}

function stateKey(state) {
  return [state.farmer, state.wolf, state.sheep, state.carrot, state.boatSide].join("|");
}

export function getHintMove(state) {
  if (state.outcome) return null;
  const queue = [{ state, first: undefined }];
  const visited = new Set([stateKey(state)]);
  while (queue.length) {
    const current = queue.shift();
    for (const cargo of getLegalActions(current.state)) {
      let next;
      try {
        next = applyAction(current.state, cargo);
      } catch {
        continue;
      }
      if (next.outcome) return current.first === undefined ? cargo : current.first;
      const key = stateKey(next);
      if (visited.has(key)) continue;
      visited.add(key);
      queue.push({ state: next, first: current.first === undefined ? cargo : current.first });
    }
  }
  return null;
}
