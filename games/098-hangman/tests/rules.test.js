import test from"node:test";import assert from"node:assert/strict";import{createInitialState,guess}from"../rules.js";
test("correct first",()=>assert.equal(guess(createInitialState(),"C").outcome,null));
test("word found",()=>{let s=createInitialState();for(const l of["C","A","T"])s=guess(s,l);assert.equal(s.outcome,"win")});
test("three wrong loses",()=>{let s=createInitialState();for(const l of["B","D","E"])s=guess(s,l);assert.equal(s.outcome,"loss")});
