import test from"node:test";import assert from"node:assert/strict";import{createInitialState,toggleCard}from"../rules.js";
test("initial cards",()=>assert.equal(createInitialState().cards.length,13));
test("pair 10 and 3 removes",()=>{let s=createInitialState();s=toggleCard(s,1);s=toggleCard(s,2);assert.equal(s.cards[1],null);assert.equal(s.cards[2],null)});
test("wrong pair cleared",()=>{let s=toggleCard(createInitialState(),0);s=toggleCard(s,1);assert.equal(s.selected.length,0)});
test("invalid card rejected",()=>assert.throws(()=>toggleCard(createInitialState(),13),/Invalid card/));
