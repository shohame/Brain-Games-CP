import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove}from"../rules.js";
test("initial board",()=>{const s=createInitialState();assert.equal(s.board.length,121);assert.equal(getLegalActions(s).length,121)});
test("red left-right connection",()=>{const s=createInitialState();for(let c=0;c<11;c++)s.board[c]="r";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"r"})});
test("blue top-bottom connection",()=>{const s=createInitialState();for(let r=0;r<11;r++)s.board[r*11+5]="b";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("occupied move rejected",()=>{const s=createInitialState();const n=applyAction(s,60);assert.throws(()=>applyAction(n,60),/occupied/)});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).includes(m))}});
