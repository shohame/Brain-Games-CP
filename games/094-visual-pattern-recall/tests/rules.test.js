import test from"node:test";import assert from"node:assert/strict";import{createInitialState,toggle,PATTERN}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().selected.length,0));
test("pattern wins",()=>{let s=createInitialState();for(const i of PATTERN)s=toggle(s,i);assert.equal(s.outcome,"win")});
test("wrong exactness",()=>{let s=createInitialState();for(const i of[1,2,3,4,5])s=toggle(s,i);assert.equal(s.outcome,"loss")});
