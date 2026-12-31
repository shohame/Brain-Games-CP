import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,rotateCell,evaluateState}from"../rules.js";
test("initial rotations",()=>{const s=createInitialState();assert.equal(s.rotations.length,16)});
test("rotate increments",()=>{let s=createInitialState();s=rotateCell(s,1);assert.equal(s.rotations[1],2)});
test("fixed puzzle solves",()=>{let s=createInitialState();for(let i=0;i<16;i++)while(s.rotations[i]!==0)s=rotateCell(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>rotateCell(s,-1),/Invalid pipe/)});
