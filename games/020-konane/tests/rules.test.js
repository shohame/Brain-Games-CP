import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove}from"../rules.js";
test("initial checkerboard and removal",()=>{const s=createInitialState();assert.equal(s.board.length,64);assert.equal(getLegalActions(s).length,4);const n=applyAction(s,{from:27});assert.equal(n.board[27],null);assert.equal(n.phase,"jump");assert.equal(n.turn,"w")});
test("orthogonal jump",()=>{let s=createInitialState();s=applyAction(s,{from:27});s.turn="b";s.board[27]="b";s.board[19]="w";s.board[11]=null;const n=applyAction(s,{from:27,to:11,jumped:19});assert.equal(n.board[27],null);assert.equal(n.board[19],null);assert.equal(n.board[11],"b")});
test("occupied destination rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{from:0}),/Illegal action/)});
test("terminal no moves",()=>{const s=createInitialState();s.phase="jump";s.board=Array(64).fill(null);s.board[0]="b";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"w"})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.from===m.from))}});
