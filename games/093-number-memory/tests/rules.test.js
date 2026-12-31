import test from"node:test";import assert from"node:assert/strict";import{createInitialState,enter}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().input.length,0));
test("correct sequence",()=>{let s=createInitialState();for(const n of[1,3,5])s=enter(s,n);assert.equal(s.outcome,"win")});
test("wrong sequence",()=>assert.equal(enter(createInitialState(),2).outcome,"loss"));
