import test from"node:test";import assert from"node:assert/strict";import{createInitialState,assign}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().answer.Red,undefined));
test("solve",()=>{let s=createInitialState();s=assign(s,"Red","A");s=assign(s,"Blue","B");s=assign(s,"Green","C");assert.equal(s.outcome,"win")});
