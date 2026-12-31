import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyAction}from"../rules.js";
test("initial state",()=>assert.deepEqual(createInitialState(),{small:0,large:0,outcome:null}));
test("fill jugs",()=>{let s=applyAction(createInitialState(),"fill-small");assert.equal(s.small,3);s=applyAction(s,"fill-large");assert.equal(s.large,5)});
test("pour 3 to 5",()=>{let s=applyAction(createInitialState(),"fill-small");s=applyAction(s,"pour-small-large");assert.deepEqual({small:s.small,large:s.large},{small:0,large:3})});
test("known four litre solution",()=>{let s=applyAction(createInitialState(),"fill-large");s=applyAction(s,"pour-large-small");s=applyAction(s,"empty-small");s=applyAction(s,"pour-large-small");s=applyAction(s,"fill-large");s=applyAction(s,"pour-large-small");assert.equal(s.outcome,"win");assert.equal(s.large,4)});
test("terminal state rejects actions",()=>{const s={small:1,large:4,outcome:"win"};assert.throws(()=>applyAction(s,"fill-large"),/Game over/)});
