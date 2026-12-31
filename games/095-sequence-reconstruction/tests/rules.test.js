import test from"node:test";import assert from"node:assert/strict";import{createInitialState,choose}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().order.length,4));
test("correct reconstruction",()=>{let s=createInitialState();for(const v of["A","B","C","D"])s=choose(s,v);assert.equal(s.outcome,"win")});
test("wrong reconstruction",()=>assert.equal(choose(createInitialState(),"D").outcome,"loss"));
