import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState,SOLUTION,CLUES}from"../rules.js";
test("initial empty grid",()=>{const s=createInitialState();assert(s.shaded.every(v=>v===false))});
test("toggle and untoggle",()=>{let s=createInitialState();s=toggleCell(s,2);assert.equal(s.shaded[2],true);s=toggleCell(s,2);assert.equal(s.shaded[2],false)});
test("fixed solution solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleCell(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("clues exist",()=>assert.equal(Object.keys(CLUES).length,5));
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleCell(s,-1),/Invalid cell/)});
