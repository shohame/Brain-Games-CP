import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial target and legal moves",()=>{const s=createInitialState();assert.equal(s.target.c,3);assert(getLegalActions(s).some(a=>a.vehicle==="target"))});
test("move target right exits",()=>{let s=createInitialState();const a=getLegalActions(s).find(a=>a.vehicle==="target"&&a.direction===1);s=applyAction(s,a);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("illegal move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{vehicle:"target",direction:-2}),/Illegal move/)});
test("restart creates initial target",()=>{const s=createInitialState();assert.equal(s.target.c,3)});
