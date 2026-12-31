import test from"node:test";import assert from"node:assert/strict";import{createInitialState,chooseDoor,decide}from"../rules.js";
test("initial state",()=>assert.equal(createInitialState(2).phase,"choose"));
test("host reveals valid goat",()=>{const s=chooseDoor(createInitialState(2),1);assert.notEqual(s.reveal,1);assert.notEqual(s.reveal,2)});
test("keep wins when prize chosen",()=>assert.equal(decide(chooseDoor(createInitialState(2),2),"keep").outcome,"win"));
test("switch loses when prize chosen",()=>assert.equal(decide(chooseDoor(createInitialState(2),2),"switch").outcome,"lose"));
test("switch wins when prize not chosen",()=>assert.equal(decide(chooseDoor(createInitialState(2),1),"switch").outcome,"win"));
test("invalid door rejected",()=>assert.throws(()=>chooseDoor(createInitialState(2),4),/Invalid door/));
