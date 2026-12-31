import test from"node:test";import assert from"node:assert/strict";import{createInitialState,reveal,neighbors,MINES}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().revealed.size,0));
test("safe reveal",()=>assert.equal(reveal(createInitialState(),0).revealed.has(0),true));
test("mine loss",()=>assert.equal(reveal(createInitialState(),2).outcome,"loss"));
test("neighbor count",()=>assert.ok(neighbors(0)>=0));
