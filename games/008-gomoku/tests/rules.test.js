import test from"node:test";import assert from"node:assert/strict";import{createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove}from"../rules.js";
test("initial state",()=>{const s=createInitialState();assert.equal(s.board.length,225);assert.equal(s.turn,"b");assert.equal(getLegalActions(s).length,225)});
test("horizontal win",()=>{const s=createInitialState();for(let i=0;i<5;i++){s.board[30+i]="b"}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("occupied move rejected",()=>{const s=createInitialState();const n=applyAction(s,112);assert.throws(()=>applyAction(n,112),/occupied|illegal/)});
test("computer move is legal",()=>{const s=createInitialState();const m=chooseComputerMove(s,"easy",()=>0);assert(getLegalActions(s).includes(m))});
