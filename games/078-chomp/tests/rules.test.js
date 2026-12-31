import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove}from"../rules.js";
test("initial grid",()=>assert.equal(createInitialState().cells.filter(Boolean).length,16));
test("cell consumes right and below",()=>{const s=applyMove(createInitialState(),1,1);assert.equal(s.cells[1*4+1],false);assert.equal(s.cells[2*4+2],false);assert.equal(s.cells[0*4+0],true)});
test("poison loses",()=>assert.equal(applyMove(createInitialState(),0,0).outcome,"loss"));
test("consumed cell rejected",()=>assert.throws(()=>{let s=applyMove(createInitialState(),1,1);applyMove(s,2,2)}));
test("invalid cell rejected",()=>assert.throws(()=>applyMove(createInitialState(),4,0),/Invalid cell/));
