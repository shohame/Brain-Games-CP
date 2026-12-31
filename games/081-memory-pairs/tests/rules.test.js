import test from"node:test";import assert from"node:assert/strict";import{createInitialState,flipCard,hideOpen}from"../rules.js";
test("initial board",()=>assert.equal(createInitialState().cards.length,16));
test("first flip opens card",()=>assert.equal(flipCard(createInitialState(),0).open.length,1));
test("matching pair stays matched",()=>{let s=flipCard(createInitialState(),0);s=flipCard(s,1);assert.equal(s.matched.length,2)});
test("mismatch hides",()=>{let s=flipCard(createInitialState(),0);s=flipCard(s,2);s=hideOpen(s);assert.equal(s.open.length,0)});
test("invalid repeat flip",()=>{let s=flipCard(createInitialState(),0);assert.throws(()=>flipCard(s,0),/Invalid flip/)});
