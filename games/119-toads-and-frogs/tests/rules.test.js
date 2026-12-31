import test from"node:test";import assert from"node:assert/strict";import{createInitialState,move}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().row.join(""),"TT_FF"));
