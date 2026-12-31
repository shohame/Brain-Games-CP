import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState, getLegalActions, applyAction, evaluateState, chooseComputerMove } from "../rules.js";

test("initial state and turn order", () => {
  const state = createInitialState();
  assert.deepEqual(state.board, Array(9).fill(null));
  assert.equal(state.turn, "X");
  assert.equal(getLegalActions(state).length, 9);
  assert.equal(applyAction(state, 4).turn, "O");
});

test("occupied square is rejected", () => {
  const state = applyAction(createInitialState(), 0);
  assert.throws(() => applyAction(state, 0), /occupied/);
});

test("all win directions and draw", () => {
  const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (const line of wins) {
    const state = createInitialState();
    state.board[line[0]] = "X";
    state.board[line[1]] = "X";
    state.board[line[2]] = "X";
    assert.deepEqual(evaluateState(state), { outcome: "win", winner: "X" });
  }
  const draw = createInitialState();
  draw.board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
  assert.deepEqual(evaluateState(draw), { outcome: "draw", winner: null });
});

test("terminal state rejects actions", () => {
  let state = createInitialState();
  for (const index of [0, 3, 1, 4, 2]) state = applyAction(state, index);
  assert.equal(state.outcome, "win");
  assert.throws(() => applyAction(state, 8), /already over/);
  assert.deepEqual(getLegalActions(state), []);
});

test("computer moves are legal and medium blocks wins", () => {
  let state = createInitialState();
  state = applyAction(state, 0);
  state = applyAction(state, 4);
  state = applyAction(state, 1);
  const block = chooseComputerMove(state, "medium", () => 0);
  assert.equal(block, 2);
  for (const difficulty of ["easy", "medium", "hard"]) {
    const move = chooseComputerMove(createInitialState(), difficulty, () => 0);
    assert(getLegalActions(createInitialState()).includes(move));
  }
});

test("hard AI never loses a reachable state", () => {
  function explore(state) {
    const result = evaluateState(state);
    if (result.outcome) return result.winner !== "X";
    if (state.turn === "O") {
      const move = chooseComputerMove(state, "hard", () => 0);
      return explore(applyAction(state, move));
    }
    for (const move of getLegalActions(state)) {
      if (!explore(applyAction(state, move))) return false;
    }
    return true;
  }
  assert.equal(explore(createInitialState()), true);
});
