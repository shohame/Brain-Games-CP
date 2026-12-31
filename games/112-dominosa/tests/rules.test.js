import test from"node:test";import assert from"node:assert/strict";import{createInitialState,select}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().pairs.length,2));
test("complete",()=>{let s=createInitialState();for(let i=0;i<6;i++)s=select(s,i);assert.equal(s.outcome,"win")});
