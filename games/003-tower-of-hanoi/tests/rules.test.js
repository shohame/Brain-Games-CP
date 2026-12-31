import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState, getLegalActions, applyAction, evaluateState, getMinimumMoves, getHintMove } from "../rules.js";

test("initial state and minimum moves", () => {
  const state = createInitialState(3);
  assert.deepEqual(state.pegs, [[3, 2, 1], [], []]);
  assert.equal(state.moves, 0);
  assert.equal(getMinimumMoves(3), 7);
  assert.equal(getMinimumMoves(8), 255);
});

test("top disk moves and larger-on-smaller rejection", () => {
  let state = createInitialState(3);
  state = applyAction(state, 0, 2);
  assert.deepEqual(state.pegs, [[3, 2], [], [1]]);
  assert.throws(() => applyAction(state, 0, 2), /larger disk|source peg|The source peg/);
});

test("empty peg and terminal move rejection", () => {
  const state = createInitialState(3);
  assert.throws(() => applyAction(state, 1, 2), /source peg is empty/);
  assert.throws(() => applyAction(state, 0, 0), /different peg/);
});

test("three-disk seven-move solution", () => {
  let state = createInitialState(3);
  for (const [from, to] of [[0,2],[0,1],[2,1],[0,2],[1,0],[1,2],[0,2]]) {
    state = applyAction(state, from, to);
  }
  assert.deepEqual(state.pegs, [[], [], [3,2,1]]);
  assert.deepEqual(evaluateState(state), { outcome: "win", winner: "player" });
  assert.equal(state.moves, 7);
  assert.deepEqual(getLegalActions(state), []);
  assert.throws(() => applyAction(state, 0, 2), /already solved/);
});

test("hint returns a legal move and reaches the shortest solution", () => {
  let state = createInitialState(3);
  for (let move = 0; move < 7; move += 1) {
    const hint = getHintMove(state);
    assert(hint);
    assert(getLegalActions(state).some((action) => action.from === hint.from && action.to === hint.to));
    state = applyAction(state, hint.from, hint.to);
  }
  assert.equal(state.moves, 7);
  assert.equal(state.outcome, "win");
});
