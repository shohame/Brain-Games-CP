import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove}from"../rules.js";
test("initial setup",()=>{const s=createInitialState();assert.equal(s.board.filter(p=>p==="g").length,17);assert.equal(s.board[24],"f")});
test("fox move",()=>{const s=createInitialState();const action=getLegalActions(s).find(a=>a.from===24);assert(action);const n=applyAction(s,action);assert.equal(n.turn,"g")});
test("fox jump captures goose",()=>{const s=createInitialState();s.board=Array(49).fill(null);s.board[24]="f";s.board[17]="g";const action={from:24,to:10,jump:true,jumped:17};const n=applyAction(s,action);assert.equal(n.board[17],null);assert.equal(n.board[10],"f")});
test("few geese means fox wins",()=>{const s=createInitialState();s.board=Array(49).fill(null);s.board[24]="f";s.board[0]="g";s.board[1]="g";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"f"})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.from===m.from&&a.to===m.to))}});
