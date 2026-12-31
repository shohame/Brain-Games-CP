import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial block and moves",()=>{const s=createInitialState();assert.equal(s.block.r,2);assert(getLegalActions(s).length>0)});
test("move block to goal",()=>{let s=createInitialState();s=applyAction(s,{dr:-1,dc:0});assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("illegal move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{dr:9,dc:0}),/Illegal move/)});
