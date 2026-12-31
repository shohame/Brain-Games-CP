import test from"node:test";import assert from"node:assert/strict";import{createInitialState,getLegalActions,applyAction}from"../rules.js";
test("initial state",()=>assert.equal(createInitialState().left.length,4));
test("initial left actions include pairs and singles",()=>assert.ok(getLegalActions(createInitialState()).length>=10));
test("crossing pair counts slower person",()=>assert.equal(applyAction(createInitialState(),["A","C"]).elapsed,5));
test("returner can only cross alone",()=>{let s=applyAction(createInitialState(),["A","B"]);s=applyAction(s,["A"]);assert.equal(s.elapsed,3);assert.equal(s.torch,"left")});
test("minimum solution",()=>{let s=createInitialState();for(const ids of[["A","B"],["A"],["C","D"],["B"],["A","B"]])s=applyAction(s,ids);assert.equal(s.elapsed,17);assert.equal(s.outcome,"win")});
test("invalid people rejected",()=>assert.throws(()=>applyAction(createInitialState(),["A","A"]),/Invalid people/));
