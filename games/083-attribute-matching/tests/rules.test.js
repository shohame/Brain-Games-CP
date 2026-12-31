import test from"node:test";import assert from"node:assert/strict";import{createInitialState,isValidTriple,toggleCard}from"../rules.js";
test("initial state",()=>assert.equal(createInitialState().selected.length,0));
test("valid triple",()=>assert.equal(isValidTriple([1,5,9]),true));
test("invalid triple",()=>assert.equal(isValidTriple([1,2,4]),false));
test("toggle selects",()=>assert.equal(toggleCard(createInitialState(),1).selected.length,1));
test("three valid cards win",()=>{let s=createInitialState();for(const id of[1,5,9])s=toggleCard(s,id);assert.equal(s.outcome,"win")});
test("three invalid cards lose",()=>{let s=createInitialState();for(const id of[1,2,4])s=toggleCard(s,id);assert.equal(s.outcome,"loss")});
