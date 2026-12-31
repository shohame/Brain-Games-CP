import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial level",()=>{const s=createInitialState();assert.equal(s.player,11);assert.equal(s.crate,12);assert.equal(s.goal,13)});
test("push crate onto goal",()=>{let s=createInitialState();const action=getLegalActions(s).find(a=>a.to===12&&a.beyond);assert(action);s=applyAction(s,action);assert.equal(s.crate,13);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("illegal wall move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{to:10,beyond:false}),/Illegal move/)});
test("player moves without crate",()=>{let s=createInitialState();const action=getLegalActions(s).find(a=>a.to===6&&!a.beyond);assert(action);s=applyAction(s,action);assert.equal(s.player,6);assert.equal(s.crate,12)});
