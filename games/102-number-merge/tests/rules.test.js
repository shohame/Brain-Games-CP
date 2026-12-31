import test from"node:test";import assert from"node:assert/strict";import{createInitialState,moveLeft}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().grid[0],2));
test("left merge",()=>assert.equal(moveLeft(createInitialState()).grid[0],4));
