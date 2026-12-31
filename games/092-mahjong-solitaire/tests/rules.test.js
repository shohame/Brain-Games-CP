import test from"node:test";import assert from"node:assert/strict";import{createInitialState,selectTile}from"../rules.js";
test("initial tiles",()=>assert.equal(createInitialState().tiles.length,6));
test("select first",()=>assert.equal(selectTile(createInitialState(),0).selected,0));
test("matching pair removed",()=>{let s=selectTile(createInitialState(),0);s=selectTile(s,1);assert.equal(s.removed.length,2)});
test("invalid removed tile",()=>assert.throws(()=>selectTile({...createInitialState(),removed:[0]},0),/Invalid tile/));
