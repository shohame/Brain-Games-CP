import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,getMills,evaluateState,chooseComputerMove} from "../rules.js";

test("initial placement and alternating turns",()=>{
 let state=createInitialState();
 assert.equal(state.unplaced.b,9);
 assert.equal(getLegalActions(state).length,24);
 state=applyAction(state,{type:"place",to:0});
 assert.equal(state.board[0],"b");
 assert.equal(state.turn,"w");
 assert.equal(state.unplaced.b,8);
});

test("mill requires an opponent removal",()=>{
 let state=createInitialState();
 state.board[0]="b";state.board[1]="b";state.unplaced.b=7;
 state.board[8]="w";
 state=applyAction(state,{type:"place",to:2});
 assert.equal(state.removeRequired,true);
 assert.equal(state.turn,"b");
 assert(getLegalActions(state).every(action=>action.type==="remove"));
 state=applyAction(state,{type:"remove",from:8});
 assert.equal(state.board[8],null);
 assert.equal(state.turn,"w");
});

test("movement is adjacent after placement",()=>{
 let state=createInitialState();
 state.unplaced={b:0,w:0};state.phase="move";state.board[0]="b";state.turn="b";
 assert(getLegalActions(state).some(action=>action.type==="move"&&action.from===0&&action.to===1));
 assert(getLegalActions(state).some(action=>action.type==="move"&&action.from===0&&action.to===7));
});

test("three pieces may fly",()=>{
 const state=createInitialState();
 state.phase="move";state.unplaced={b:0,w:0};state.board[0]="b";state.board[1]="b";state.board[2]="b";state.turn="b";
 assert(getLegalActions(state).some(action=>action.type==="move"&&action.from===0&&action.to===23));
});

test("computer move is legal",()=>{
 const state=createInitialState();
 for(const difficulty of ["easy","medium","hard"]){
  const move=chooseComputerMove(state,difficulty,()=>0);
  assert(getLegalActions(state).some(action=>action.type===move.type&&action.to===move.to));
 }
});
