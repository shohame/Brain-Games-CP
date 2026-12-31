import test from"node:test";import assert from"node:assert/strict";import{createInitialState,reveal}from"../rules.js";
test("initial 12 piles",()=>assert.equal(createInitialState().piles.length,12));
test("reveal increases count",()=>assert.equal(reveal(createInitialState(),0).revealed,1));
test("complete wins",()=>{let s=createInitialState();for(let i=0;i<12;i++)s=reveal(s,i);assert.equal(s.outcome,"win")});
test("invalid clock",()=>assert.throws(()=>reveal(createInitialState(),12),/Invalid clock/));
