import test from"node:test";import assert from"node:assert/strict";import{createInitialState,use}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().edges.length,4));
test("complete",()=>{let s=createInitialState();for(let i=0;i<4;i++)s=use(s,i);assert.equal(s.outcome,"win")});
