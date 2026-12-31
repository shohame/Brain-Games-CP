import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleLamp,evaluateState,SOLUTION,WALLS}from"../rules.js";
test("initial no lamps",()=>{const s=createInitialState();assert(s.lamps.every(v=>v===false))});
test("wall cannot contain lamp",()=>{const s=createInitialState();assert.throws(()=>toggleLamp(s,4),/Wall/)});
test("toggle lamp",()=>{let s=createInitialState();s=toggleLamp(s,0);assert.equal(s.lamps[0],true)});
test("fixed solution solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleLamp(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("numbered walls exist",()=>assert.equal(WALLS.size,3));
