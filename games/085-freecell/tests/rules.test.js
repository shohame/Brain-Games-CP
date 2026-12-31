import test from"node:test";import assert from"node:assert/strict";import{createInitialState,moveTop}from"../rules.js";
test("initial piles",()=>assert.equal(createInitialState().tableau.length,8));
test("move ace",()=>assert.equal(moveTop(createInitialState(),0).foundation.S,1));
test("invalid move",()=>assert.throws(()=>moveTop(createInitialState(),1),/Invalid foundation/));
test("free cells preserved",()=>assert.equal(createInitialState().free.length,4));
