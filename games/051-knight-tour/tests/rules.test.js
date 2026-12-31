import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial position",()=>{const s=createInitialState();assert.equal(s.position,0);assert.equal(s.visited.filter(Boolean).length,1)});
test("knight move legal",()=>{const s=createInitialState();assert(getLegalActions(s).includes(10)||getLegalActions(s).includes(17));const n=applyAction(s,10);assert.equal(n.position,10);assert.equal(n.visited[10],true)});
test("visited square rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,0),/Illegal move/)});
test("64 visited wins",()=>{const s=createInitialState();s.visited=Array(64).fill(true);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
