import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove,nimSum}from"../rules.js";
test("initial heaps",()=>assert.deepEqual(createInitialState().heaps,[3,5,7]));
test("nim sum initial is 1",()=>assert.equal(nimSum([3,5,7]),1));
test("valid removal",()=>assert.deepEqual(applyMove(createInitialState(),0,2).heaps,[1,5,7]));
test("rejects empty heap removal",()=>assert.throws(()=>applyMove(createInitialState(),0,4),/Invalid count/));
test("last move wins",()=>assert.equal(applyMove({heaps:[0,0,1],player:"P1",outcome:null},2,1).winner,"P1"));
test("terminal state rejects moves",()=>assert.throws(()=>applyMove({heaps:[0,0,0],player:"P2",outcome:"win"},0,1),/Game over/));
