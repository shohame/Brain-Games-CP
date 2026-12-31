import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState,SOLUTION}from"../rules.js";
test("initial empty board",()=>{const s=createInitialState();assert(s.board.every(v=>v===null))});
test("cycle null zero one",()=>{let s=createInitialState();s=toggleCell(s,0);assert.equal(s.board[0],0);s=toggleCell(s,0);assert.equal(s.board[0],1);s=toggleCell(s,0);assert.equal(s.board[0],null)});
test("fixed solution solves",()=>{let s=createInitialState();for(let r=0;r<6;r++)for(let c=0;c<6;c++){while(s.board[r*6+c]!==SOLUTION[r][c])s=toggleCell(s,r*6+c)}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("solution has balanced rows",()=>{for(const row of SOLUTION)assert.equal(row.reduce((a,v)=>a+v,0),3)});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleCell(s,-1),/Invalid cell/)});
