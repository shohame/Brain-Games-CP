import test from"node:test";import assert from"node:assert/strict";import{createInitialState,press}from"../rules.js";
test("first",()=>assert.equal(press(createInitialState(),1).next,2));
test("complete",()=>{let s=createInitialState();for(let i=1;i<=9;i++)s=press(s,i);assert.equal(s.outcome,"win")});
test("wrong",()=>assert.equal(press(createInitialState(),2).outcome,"loss"));
