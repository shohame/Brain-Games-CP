import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial setup",()=>{const s=createInitialState();assert.equal(s.board.filter(p=>p==="b").length,18);assert.equal(s.board.filter(p=>p==="w").length,18);assert.equal(s.turn,"b")});
test("legal move and turn change",()=>{const s=createInitialState();const action=getLegalActions(s)[0];const n=applyAction(s,action);assert.equal(n.turn,"w")});
test("approach capture",()=>{const s=createInitialState();s.board=Array(45).fill(null);s.board[20]="b";s.board[22]="w";const n=applyAction(s,{from:20,to:21});assert.equal(n.board[21],"b");assert.equal(n.board[22],null)});
test("terminal state",()=>{const s=createInitialState();s.board=Array(45).fill(null);s.board[0]="b";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.from===m.from&&a.to===m.to))}});
