import test from"node:test";import assert from"node:assert/strict";import{createInitialState,select}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().found.length,0));
test("find CAT",()=>{let s=createInitialState();for(let i=0;i<3;i++)s=select(s,i);assert.equal(s.found.includes("CAT"),false)});
test("invalid index",()=>assert.throws(()=>select(createInitialState(),99),/Invalid selection/));
