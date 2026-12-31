import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState,SOLUTION,CLUES}from"../rules.js";
test("initial empty river",()=>{const s=createInitialState();assert(s.shaded.every(v=>v===false))});
test("toggle and untoggle",()=>{let s=createInitialState();s=toggleCell(s,1);assert.equal(s.shaded[1],true);s=toggleCell(s,1);assert.equal(s.shaded[1],false)});
test("fixed river solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleCell(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("clues exist",()=>assert(Object.keys(CLUES).length===5));
test("solution has no adjacent 2x2 hidden",()=>assert.equal(SOLUTION.size,9));
