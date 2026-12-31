import test from "node:test";
import assert from "node:assert/strict";
import { RED, YELLOW, createInitialState, getLegalActions, applyAction, evaluateState, chooseComputerMove } from "../rules.js";

test("initial state and gravity", () => {
  const state = createInitialState();
  assert.equal(state.board.length, 42);
  assert.equal(state.turn, RED);
  assert.deepEqual(getLegalActions(state), [0, 1, 2, 3, 4, 5, 6]);
  const dropped = applyAction(state, 3);
  assert.equal(dropped.board[38], RED);
  assert.equal(dropped.turn, YELLOW);
});

test("full column is rejected", () => {
  let state = createInitialState();
  for (let move = 0; move < 6; move += 1) state = applyAction(state, 0);
  assert.throws(() => applyAction(state, 0), /column is full/);
  assert.equal(getLegalActions(state).includes(0), false);
});

test("horizontal, vertical and diagonal wins", () => {
  const horizontal = createInitialState();
  horizontal.board = Array(42).fill(null);
  for (const index of [35, 36, 37, 38]) horizontal.board[index] = RED;
  assert.deepEqual(evaluateState(horizontal), { outcome: "win", winner: RED });

  const vertical = createInitialState();
  vertical.board = Array(42).fill(null);
  vertical.board[35] = YELLOW;
  vertical.board[28] = YELLOW;
  vertical.board[21] = YELLOW;
  vertical.board[14] = YELLOW;
  assert.deepEqual(evaluateState(vertical), { outcome: "win", winner: YELLOW });

  const rising = createInitialState();
  rising.board = Array(42).fill(null);
  rising.board[38] = RED;
  rising.board[32] = RED;
  rising.board[26] = RED;
  rising.board[20] = RED;
  assert.deepEqual(evaluateState(rising), { outcome: "win", winner: RED });

  const falling = createInitialState();
  falling.board = Array(42).fill(null);
  falling.board[35] = YELLOW;
  falling.board[29] = YELLOW;
  falling.board[23] = YELLOW;
  falling.board[17] = YELLOW;
  assert.deepEqual(evaluateState(falling), { outcome: "win", winner: YELLOW });
});

test("draw and terminal states reject moves", () => {
  const state = createInitialState();
  state.board = ["R","Y","R","R","Y","R","R","Y","R","Y","R","Y","Y","Y","R","R","R","Y","R","R","Y","R","Y","R","Y","R","Y","Y","Y","R","R","Y","R","R","R","Y","Y","Y","R","Y","Y","Y"];
  assert.deepEqual(evaluateState(state), { outcome: "draw", winner: null });
  assert.throws(() => applyAction({ ...state, outcome: "draw" }, 0), /already over/);
});

test("medium AI wins and blocks", () => {
  let win = createInitialState();
  win.turn = YELLOW;
  win.board[35] = YELLOW;
  win.board[36] = YELLOW;
  win.board[37] = YELLOW;
  assert.equal(chooseComputerMove(win, "medium", () => 0), 3);

  let block = createInitialState();
  block.turn = YELLOW;
  block.board[35] = RED;
  block.board[36] = RED;
  block.board[37] = RED;
  assert.equal(chooseComputerMove(block, "medium", () => 0), 3);
});

test("all AI difficulties choose legal moves", () => {
  for (const difficulty of ["easy", "medium", "hard"]) {
    const move = chooseComputerMove(createInitialState(), difficulty, () => 0);
    assert(getLegalActions(createInitialState()).includes(move));
  }
});
