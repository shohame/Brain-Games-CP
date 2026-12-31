import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,applyAction,evaluateState,getLegalActions}from"../rules.js";
test("initial no bridges",()=>{const s=createInitialState();assert.deepEqual(s.bridges,[0,0,0,0]);assert.equal(getLegalActions(s).length,4)});
test("cycling bridge count",()=>{let s=createInitialState();s=applyAction(s,0);assert.equal(s.bridges[0],1);s=applyAction(s,0);assert.equal(s.bridges[0],2);s=applyAction(s,0);assert.equal(s.bridges[0],0)});
test("one bridge chain solves",()=>{let s=createInitialState();for(let i=0;i<4;i++)s=applyAction(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid pair rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,-1),/Invalid pair/)});
