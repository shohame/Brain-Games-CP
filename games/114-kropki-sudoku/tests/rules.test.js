import test from"node:test";import assert from"node:assert/strict";import{createInitialState,setCell}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().grid.length,9));
test("set solution",()=>assert.equal(setCell(createInitialState(),0,1).outcome,"win"));
