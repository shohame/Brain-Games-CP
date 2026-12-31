import test from"node:test";import assert from"node:assert/strict";import{createInitialState,reveal}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().revealed.size,0));
test("reveal ship",()=>{let s=createInitialState();for(const i of[0,1,2])s=reveal(s,i);assert.equal(s.outcome,"win")});
