import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState,SOLUTION,ARROWS}from"../rules.js";
test("initial empty loop",()=>{const s=createInitialState();assert(s.loop.every(v=>v===false))});
test("toggle and untoggle",()=>{let s=createInitialState();s=toggleCell(s,0);assert.equal(s.loop[0],true);s=toggleCell(s,0);assert.equal(s.loop[0],false)});
test("fixed loop solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleCell(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("arrows exist",()=>assert(Object.keys(ARROWS).length>=4));
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleCell(s,-1),/Invalid cell/)});
