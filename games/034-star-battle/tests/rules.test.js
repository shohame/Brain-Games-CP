import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleStar,evaluateState,SOLUTION}from"../rules.js";
test("initial empty board",()=>{const s=createInitialState();assert(s.stars.every(v=>v===false))});
test("toggle star",()=>{let s=createInitialState();s=toggleStar(s,0);assert.equal(s.stars[0],true)});
test("touching stars are rejected",()=>{let s=createInitialState();s=toggleStar(s,0);assert.equal(toggleStar(s,1).outcome,null)});
test("fixed solution solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleStar(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("six stars are placed",()=>assert.equal(SOLUTION.size,6));
