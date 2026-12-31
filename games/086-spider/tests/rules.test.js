import test from"node:test";import assert from"node:assert/strict";import{createInitialState,removeRun}from"../rules.js";
test("13 card run",()=>assert.equal(createInitialState().run.length,13));
test("remove run wins",()=>assert.equal(removeRun(createInitialState()).outcome,"win"));
test("terminal rejected",()=>assert.throws(()=>removeRun({run:[],outcome:"win"}),/Game over/));
