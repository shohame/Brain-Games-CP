import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleValue,evaluateState,SOLUTION}from"../rules.js";
test("initial empty board",()=>{const s=createInitialState();assert(s.board.every(v=>v===0))});
test("cycle values",()=>{let s=createInitialState();for(let k=0;k<5;k++)s=toggleValue(s,0);assert.equal(s.board[0],0)});
test("fixed solution solves",()=>{let s=createInitialState();for(let i=0;i<16;i++){const r=Math.floor(i/4),c=i%4;while(s.board[i]!==SOLUTION[r][c])s=toggleValue(s,i)}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleValue(s,-1),/Invalid cell/)});
