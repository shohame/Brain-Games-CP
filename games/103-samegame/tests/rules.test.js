import test from"node:test";import assert from"node:assert/strict";import{createInitialState,removeGroup}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().grid.length,16));
test("remove group",()=>assert.equal(removeGroup(createInitialState(),0).grid[0],null));
test("single rejected",()=>assert.throws(()=>removeGroup(createInitialState(),15),/No group/));
