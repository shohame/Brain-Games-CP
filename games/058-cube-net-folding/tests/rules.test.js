import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleFace,evaluateState,SOLUTION}from"../rules.js";
test("initial empty net",()=>{const s=createInitialState();assert(s.faces.every(v=>v===false))});
test("toggle face",()=>{let s=createInitialState();s=toggleFace(s,0);assert.equal(s.faces[0],true)});
test("fixed six-face net solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleFace(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleFace(s,-1),/Invalid face/)});
