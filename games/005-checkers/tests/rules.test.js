import test from "node:test";
import assert from "node:assert/strict";
import { BLACK, RED, createInitialState, getLegalActions, applyAction, evaluateState, chooseComputerMove } from "../rules.js";

test("initial board setup", () => {
  const state = createInitialState();
  assert.equal(state.board.filter((piece) => piece === BLACK).length, 12);
  assert.equal(state.board.filter((piece) => piece === RED).length, 12);
  assert.equal(state.turn, BLACK);
  assert(getLegalActions(state).every((action) => !action.capture));
});

test("black moves forward and occupied destinations are rejected", () => {
  let state = createInitialState();
  state = applyAction(state, { from: 17, to: 26, capture: false, jumped: null });
  assert.equal(state.board[26], BLACK);
  assert.equal(state.turn, RED);
  assert.throws(() => applyAction(state, { from: 26, to: 17, capture: false, jumped: null }), /illegal/);
});

test("capture removes the jumped piece and is mandatory", () => {
  const state = createInitialState();
  state.board[17] = BLACK;
  state.board[26] = RED;
  state.board[35] = null;
  state.continuedFrom = null;
  const next = applyAction(state, { from: 17, to: 35, capture: true, jumped: 26 });
  assert.equal(next.board[26], null);
  assert.equal(next.board[35], BLACK);
  assert.equal(next.turn, RED);
});

test("king moves and promotes", () => {
  const state = createInitialState();
  state.board = Array(64).fill(null);
  state.board[8] = RED;
  state.turn = RED;
  assert(getLegalActions(state).some((action) => action.from === 8));
  const promoted = applyAction(state, { from: 8, to: 1, capture: false, jumped: null });
  assert.equal(promoted.board[1], "R");
});

test("terminal state and legal computer moves", () => {
  const empty = createInitialState();
  empty.board = Array(64).fill(null);
  empty.board[0] = RED;
  assert.deepEqual(evaluateState(empty), { outcome: "win", winner: RED });
  for (const difficulty of ["easy", "medium", "hard"]) {
    const move = chooseComputerMove(createInitialState(), difficulty, () => 0);
    assert(getLegalActions(createInitialState()).some((action) => action.from === move.from && action.to === move.to));
  }
});
