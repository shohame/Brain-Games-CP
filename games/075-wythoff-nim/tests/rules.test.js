import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove}from"../rules.js";
test("initial heaps",()=>assert.deepEqual(createInitialState().heaps,[8,13]));
test("remove first heap",()=>assert.deepEqual(applyMove(createInitialState(),"first",3).heaps,[5,13]));
test("remove second heap",()=>assert.deepEqual(applyMove(createInitialState(),"second",4).heaps,[8,9]));
test("remove both equally",()=>assert.deepEqual(applyMove(createInitialState(),"both",5).heaps,[3,8]));
test("reject excessive removal",()=>assert.throws(()=>applyMove(createInitialState(),"both",9),/Invalid count/));
test("last move wins",()=>assert.equal(applyMove({heaps:[0,1],player:"P2",outcome:null},"second",1).winner,"P2"));
