import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,togglePiece,evaluateState,SOLUTION}from"../rules.js";
test("initial empty target",()=>{const s=createInitialState();assert(s.pieces.every(v=>v===0))});
test("cycle piece",()=>{let s=createInitialState();s=togglePiece(s,0);assert.equal(s.pieces[0],1)});
test("fixed partition solves",()=>{let s=createInitialState();for(let i=0;i<16;i++){const r=Math.floor(i/4),c=i%4;while(s.pieces[i]!==SOLUTION[r][c])s=togglePiece(s,i)}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>togglePiece(s,-1),/Invalid cell/)});
