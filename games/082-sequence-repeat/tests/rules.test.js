import test from"node:test";import assert from"node:assert/strict";import{createInitialState,submitSymbol,resetInput,SEQUENCE}from"../rules.js";
test("initial sequence",()=>assert.deepEqual(createInitialState().sequence,["A","B","C","D"]));
test("correct first symbol",()=>assert.equal(submitSymbol(createInitialState(),"A").outcome,null));
test("complete sequence",()=>{let s=createInitialState();for(const v of SEQUENCE)s=submitSymbol(s,v);assert.equal(s.outcome,"win")});
test("wrong symbol",()=>assert.equal(submitSymbol(createInitialState(),"B").outcome,"loss"));
test("reset input",()=>{let s=submitSymbol(createInitialState(),"A");s=resetInput(s);assert.equal(s.input.length,0)});
