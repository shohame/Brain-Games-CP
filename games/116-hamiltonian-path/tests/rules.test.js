import test from"node:test";import assert from"node:assert/strict";import{createInitialState,visit}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().path.length,0));
test("complete",()=>{let s=createInitialState();for(let i=1;i<=5;i++)s=visit(s,i);assert.equal(s.outcome,"win")});
