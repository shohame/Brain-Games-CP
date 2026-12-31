import test from"node:test";import assert from"node:assert/strict";import{createInitialState,select}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().selected.length,0));
test("LISTEN wins",()=>{let s=createInitialState();for(const l of["L","I","S","T","E","N"])s=select(s,l);assert.equal(s.outcome,"win")});
test("invalid letter",()=>assert.throws(()=>select(createInitialState(),"X"),/Invalid letter/));
