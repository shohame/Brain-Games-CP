import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove}from"../rules.js";
test("initial setup",()=>{const s=createInitialState();assert.equal(s.board.filter(p=>p==="d").length,3);assert.equal(s.board[12],"h");assert.equal(s.turn,"d")});
test("hound advances and hare move",()=>{const s=createInitialState();const hound=getLegalActions(s)[0];const n=applyAction(s,hound);assert.equal(n.turn,"h");assert.equal(n.board[hound.to],"d");});
test("hare escape wins",()=>{const s=createInitialState();s.board=Array(25).fill(null);s.board[2]="h";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"h"})});
test("hare immobilized by hounds",()=>{const s=createInitialState();s.board=Array(25).fill(null);s.board[12]="h";for(const i of [6,7,8,11,13,16,17,18])s.board[i]="d";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"d"})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.from===m.from&&a.to===m.to))}});
