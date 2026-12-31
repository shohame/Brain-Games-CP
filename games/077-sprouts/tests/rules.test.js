import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove}from"../rules.js";
test("initial state",()=>assert.equal(createInitialState().nodes.length,2));
test("move adds midpoint",()=>{const s=applyMove(createInitialState(),1,2);assert.equal(s.nodes.length,3);assert.equal(s.nodes[2].degree,2)});
test("endpoints gain degree",()=>{const s=applyMove(createInitialState(),1,2);assert.equal(s.nodes[0].degree,1);assert.equal(s.nodes[1].degree,1)});
test("duplicate edge rejected",()=>{let s=applyMove(createInitialState(),1,2);assert.throws(()=>applyMove(s,1,2),/Edge already exists/)});
test("self move rejected",()=>assert.throws(()=>applyMove(createInitialState(),1,1),/Invalid move/));
test("terminal state rejected",()=>assert.throws(()=>applyMove({nodes:[],edges:[{key:"1-2"}],outcome:"win"},1,2),/Game over/));
