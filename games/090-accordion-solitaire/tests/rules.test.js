import test from"node:test";import assert from"node:assert/strict";import{createInitialState,removeCard}from"../rules.js";
test("initial cards",()=>assert.equal(createInitialState().cards.length,6));
test("remove matching rank",()=>assert.equal(removeCard(createInitialState(),2).cards.length,5));
test("remove matching suit",()=>assert.equal(removeCard(createInitialState(),3).cards.length,5));
test("invalid first card",()=>assert.throws(()=>removeCard(createInitialState(),0),/Invalid card/));
