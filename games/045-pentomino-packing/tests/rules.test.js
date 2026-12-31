import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleRegion,evaluateState,SOLUTION}from"../rules.js";
test("initial empty target",()=>{const s=createInitialState();assert(s.regions.every(v=>v===0))});
test("cycle region",()=>{let s=createInitialState();s=toggleRegion(s,0);assert.equal(s.regions[0],1)});
test("fixed partition solves",()=>{let s=createInitialState();for(let i=0;i<20;i++){const r=Math.floor(i/5),c=i%5;while(s.regions[i]!==SOLUTION[r][c])s=toggleRegion(s,i)}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleRegion(s,-1),/Invalid cell/)});
