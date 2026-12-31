import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState}from"../rules.js";
test("initial setup",()=>{const s=createInitialState();assert.equal(s.board.slice(0,7).filter(p=>p==="b").length,7);assert.equal(s.board.slice(42,49).filter(p=>p==="r").length,7)});
test("adjacent move",()=>{const s=createInitialState();const a=getLegalActions(s).find(a=>a.from===42&&a.to===35);assert(a);const n=applyAction(s,a);assert.equal(n.board[35],"r");assert.equal(n.turn,"b")});
test("illegal move rejected",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{from:42,to:0}),/Illegal move/)});
test("red reaches top wins",()=>{const s=createInitialState();s.board=Array(49).fill(null);for(let c=0;c<7;c++)s.board[c]="r";assert.deepEqual(evaluateState(s),{outcome:"win",winner:"r"})});
