import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleTent,evaluateState,TREE,TENT}from"../rules.js";
test("initial no tents",()=>{const s=createInitialState();assert(s.tents.every(v=>v===false));assert.equal(TREE.size,5)});
test("tree cannot contain tent",()=>{const s=createInitialState();assert.throws(()=>toggleTent(s,0),/Tree/)});
test("toggle tent",()=>{let s=createInitialState();s=toggleTent(s,1);assert.equal(s.tents[1],true)});
test("fixed solution solves",()=>{let s=createInitialState();for(const i of TENT)s=toggleTent(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("five tents exist",()=>assert.equal(TENT.size,5));
