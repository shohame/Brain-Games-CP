import test from"node:test";import assert from"node:assert/strict";import{createInitialState,select}from"../rules.js";
test("find CAT",()=>{let s=createInitialState();for(const i of[0,1,2])s=select(s,i);assert.equal(s.outcome,"win")});
test("reuse rejected",()=>assert.throws(()=>{let s=select(createInitialState(),0);select(s,0)},/Invalid cell/));
