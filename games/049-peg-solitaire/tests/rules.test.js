import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial cross board",()=>{const s=createInitialState();assert.equal(s.board.filter(v=>v===true).length,32);assert.equal(s.board[24],false)});
test("orthogonal jump",()=>{let s=createInitialState();const action=getLegalActions(s).find(a=>a.from===10&&a.to===24);assert(action);s=applyAction(s,action);assert.equal(s.board[10],false);assert.equal(s.board[17],false);assert.equal(s.board[24],true)});
test("illegal move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{from:24,to:16,jumped:20}),/Illegal move/)});
test("one peg terminal",()=>{const s=createInitialState();s.board=Array(49).fill(false);s.board[24]=true;assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
