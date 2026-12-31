import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleQueen,evaluateState,SOLUTION}from"../rules.js";
test("initial empty board",()=>{const s=createInitialState();assert(s.queens.every(v=>v===false))});
test("toggle queen",()=>{let s=createInitialState();s=toggleQueen(s,0);assert.equal(s.queens[0],true)});
test("attacking queens do not solve",()=>{let s=createInitialState();s=toggleQueen(s,0);s=toggleQueen(s,1);assert.equal(s.outcome,null)});
test("fixed solution solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleQueen(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleQueen(s,-1),/Invalid square/)});
