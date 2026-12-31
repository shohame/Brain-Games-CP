import test from"node:test";import assert from"node:assert/strict";import{createInitialState,move}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().pegs.length,3));
test("move ball",()=>assert.equal(move(createInitialState(),0,2).pegs[2].length,1));
