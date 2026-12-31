import test from"node:test";import assert from"node:assert/strict";import{createInitialState,guess}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().guesses.size,0));
test("find first atom",()=>assert.equal(guess(createInitialState(),0).outcome,null));
test("find both wins",()=>{let s=guess(createInitialState(),0);s=guess(s,8);assert.equal(s.outcome,"win")});
