import test from"node:test";import assert from"node:assert/strict";import{createInitialState,playCard}from"../rules.js";
test("initial waste",()=>assert.equal(createInitialState().waste,5));
test("adjacent card",()=>assert.equal(playCard(createInitialState(),0).waste,4));
test("nonadjacent rejected",()=>assert.throws(()=>playCard(createInitialState(),2),/not adjacent/));
