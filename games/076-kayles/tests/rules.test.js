import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove}from"../rules.js";
test("initial pins",()=>assert.equal(createInitialState().pins.filter(Boolean).length,10));
test("knock one pin",()=>{const s=applyMove(createInitialState(),3,1);assert.equal(s.pins[3],false)});
test("knock adjacent pair",()=>{const s=applyMove(createInitialState(),4,2);assert.equal(s.pins[4],false);assert.equal(s.pins[5],false)});
test("reject down pair",()=>{let s=applyMove(createInitialState(),4,2);assert.throws(()=>applyMove(s,4,2),/Invalid pair/)});
test("reject invalid count",()=>assert.throws(()=>applyMove(createInitialState(),0,3),/Invalid count/));
test("last move wins",()=>assert.equal(applyMove({pins:[false,false,true],player:"P1",outcome:null},2,1).winner,"P1"));
