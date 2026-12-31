import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove}from"../rules.js";
test("initial setup",()=>{const s=createInitialState();assert.equal(s.board.filter(p=>p==="b").length,12);assert.equal(s.board.filter(p=>p==="w").length,12);assert.equal(s.board[12],null)});
test("adjacent move",()=>{const s=createInitialState();const action=getLegalActions(s).find(a=>!a.capture&&a.to===s.board.length-1);if(action){const n=applyAction(s,action);assert.equal(n.turn,"w")}});
test("capture jump",()=>{const s=createInitialState();s.board=Array(25).fill(null);s.board[10]="b";s.board[11]="w";const action={from:10,to:12,capture:true,jumped:11};const n=applyAction(s,action);assert.equal(n.board[12],"b");assert.equal(n.board[11],null)});
test("terminal state",()=>{const s=createInitialState();s.board=Array(25).fill(null);s.board[0]="b";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.from===m.from&&a.to===m.to))}});
