import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial board and legal moves",()=>{
 const state=createInitialState();
 assert.equal(state.board.filter(p=>p==="b").length,2);
 assert.equal(state.board.filter(p=>p==="w").length,2);
 assert.deepEqual(getLegalActions(state).sort((a,b)=>a-b),[19,26,37,44]);
});
test("placing flips bracketed discs",()=>{
 let state=createInitialState();
 state=applyAction(state,19);
 assert.equal(state.board[19],"b");
 assert.equal(state.board[27],"b");
 assert.equal(state.turn,"w");
});
test("illegal move and terminal full board",()=>{
 const state=createInitialState();
 assert.throws(()=>applyAction(state,0),/Illegal move/);
 const full=createInitialState();full.board=Array(64).fill("b");assert.deepEqual(evaluateState(full),{outcome:"win",winner:"b"});
});
test("computer moves are legal",()=>{
 for(const difficulty of ["easy","medium","hard"]){const state=createInitialState();const move=chooseComputerMove(state,difficulty,()=>0);assert(getLegalActions(state).includes(move))}
});
