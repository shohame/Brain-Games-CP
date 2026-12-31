import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState, getLegalActions, applyAction, evaluateState, isInCheck } from "../rules.js";

test("initial state and pawn opening", () => {
  const state = createInitialState();
  assert.equal(state.board.filter((piece) => piece?.startsWith("w")).length, 16);
  assert.equal(state.board.filter((piece) => piece?.startsWith("b")).length, 16);
  assert(getLegalActions(state).some((action) => action.from === 52 && action.to === 36));
  const next = applyAction(state, { from:52, to:36, promotion:null });
  assert.equal(next.board[36], "wP");
  assert.equal(next.turn, "b");
});

test("illegal moves and knight jumps", () => {
  const state = createInitialState();
  assert.throws(() => applyAction(state, { from:52, to:35, promotion:null }), /illegal/);
  assert(getLegalActions(state).some((action) => action.from === 57 && action.to === 42));
});

test("castling is available with clear rank", () => {
  const state = createInitialState();
  state.board = Array(64).fill(null);
  state.board[60] = "wK";
  state.board[63] = "wR";
  state.turn = "w";
  assert(getLegalActions(state).some((action) => action.from === 60 && action.to === 62 && action.castle === "king"));
});

test("en passant captures an immediately passed pawn", () => {
  let state = createInitialState();
  state = applyAction(state, { from:52, to:36, promotion:null });
  state = applyAction(state, { from:8, to:16, promotion:null });
  state = applyAction(state, { from:36, to:28, promotion:null });
  state = applyAction(state, { from:11, to:27, promotion:null });
  const action = getLegalActions(state).find((move) => move.from === 28 && move.to === 19 && move.ep);
  assert(action);
  state = applyAction(state, action);
  assert.equal(state.board[19], "wP");
  assert.equal(state.board[27], null);
});

test("fools mate ends in checkmate", () => {
  let state = createInitialState();
  for (const move of [
    {from:53,to:45,promotion:null},
    {from:12,to:28,promotion:null},
    {from:54,to:38,promotion:null},
    {from:3,to:39,promotion:null}
  ]) state = applyAction(state, move);
  assert.deepEqual(evaluateState(state), { outcome:"win", winner:"b" });
  assert.equal(isInCheck(state, "w"), true);
});
