import test from"node:test";import assert from"node:assert/strict";import{createInitialState,moveTop}from"../rules.js";
test("initial tableau",()=>assert.equal(createInitialState().tableau.length,3));
test("invalid top rejected",()=>assert.throws(()=>moveTop(createInitialState(),1),/Invalid foundation/));
test("valid ace move",()=>{const s={...createInitialState(),tableau:[["AS"],[],[]]};const n=moveTop(s,0);assert.equal(n.foundations.S,1)});
test("sequence move",()=>assert.equal(moveTop({tableau:[["AS","2S"],[],[]],foundations:{S:1,H:0,D:0,C:0},outcome:null},0).foundations.S,2));
