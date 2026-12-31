import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove}from"../rules.js";
test("initial numbers",()=>assert.equal(createInitialState().available.length,9));
test("draft removes number",()=>assert.equal(applyMove(createInitialState(),5).available.includes(5),false));
test("triple wins",()=>{let s=createInitialState();for(const n of[1,2,5,3,9])s=applyMove(s,n);assert.equal(s.outcome,"win")});
test("unavailable rejected",()=>assert.throws(()=>applyMove({...createInitialState(),available:[1]},2),/Number unavailable/));
