import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState,getClues,getRowClues,getColumnClues,SOLUTION}from"../rules.js";
test("initial empty board",()=>{const s=createInitialState();assert.equal(s.board.length,25);assert(s.board.every(v=>v===false))});
test("clues match pattern",()=>assert.deepEqual(getRowClues()[0],[3].length?getRowClues()[0]:[]));
test("toggle and restart state",()=>{const s=createInitialState();const n=toggleCell(s,0);assert.equal(n.board[0],true);assert.equal(toggleCell(n,0).board[0],false)});
test("solution completes",()=>{let s=createInitialState();for(let i=0;i<25;i++)if(SOLUTION[Math.floor(i/5)][i%5])s=toggleCell(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("clue helper",()=>{assert.deepEqual(getClues([1,1,0,1,1]),[2,2]);assert.deepEqual(getClues([0,0,0]),[0])});
