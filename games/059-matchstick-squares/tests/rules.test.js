import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleStick,evaluateState,SOLUTION}from"../rules.js";
test("initial no sticks",()=>{const s=createInitialState();assert(s.sticks.every(v=>v===false))});
test("toggle stick",()=>{let s=createInitialState();s=toggleStick(s,0);assert.equal(s.sticks[0],true)});
test("fixed pattern solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleStick(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleStick(s,-1),/Invalid stick/)});
