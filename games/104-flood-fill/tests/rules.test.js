import test from"node:test";import assert from"node:assert/strict";import{createInitialState,fill}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().grid.length,16));
test("fill changes",()=>assert.equal(fill(createInitialState(),"B").moves,1));
