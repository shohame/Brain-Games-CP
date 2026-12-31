import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState, applyAction, evaluateState, isSafeState, getLegalActions, getHintMove } from "../rules.js";

test("initial state and cargo limits", () => {
  const state = createInitialState();
  assert.equal(state.farmer, "left");
  assert.equal(state.wolf, "left");
  assert.equal(state.sheep, "left");
  assert.equal(state.carrot, "left");
  assert.deepEqual(getLegalActions(state), [null, "wolf", "sheep", "carrot"]);
});

test("documented seven-crossing solution wins", () => {
  let state = createInitialState();
  for (const cargo of ["sheep", null, "wolf", "sheep", "carrot", null, "sheep"]) {
    state = applyAction(state, cargo);
  }
  assert.deepEqual(evaluateState(state), { outcome: "win", winner: "player" });
  assert.equal(state.boatSide, "right");
});

test("unsafe and wrong-side actions are rejected", () => {
  const state = createInitialState();
  assert.throws(() => applyAction(state, "wolf"), /dangerous|already|that cargo/i);
  const onRight = { ...createInitialState(), farmer: "right", boatSide: "right", wolf: "left", sheep: "left", carrot: "left" };
  assert.equal(isSafeState(onRight), false);
});

test("cargo must be on the boat side", () => {
  let state = applyAction(createInitialState(), "sheep");
  assert.throws(() => applyAction(state, "wolf"), /not on the boat side/);
});

test("BFS hint solves the puzzle", () => {
  let state = createInitialState();
  for (let crossing = 0; crossing < 7; crossing += 1) {
    const hint = getHintMove(state);
    assert(hint === null || getLegalActions(state).includes(hint));
    state = applyAction(state, hint);
  }
  assert.equal(state.outcome, "win");
});
