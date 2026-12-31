import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial board has 24 legal edges",()=>{const s=createInitialState();assert.equal(getLegalActions(s).length,24)});
test("closing a box awards it and extra turn",()=>{let s=createInitialState();for(const action of [{type:"h",index:0},{type:"h",index:3},{type:"v",index:0},{type:"v",index:1}]){s.turn="b";s=applyAction(s,action)}assert.equal(s.owners[0],"b");assert.equal(s.turn,"b")});
test("illegal edge rejected",()=>{const s=createInitialState();const n=applyAction(s,{type:"h",index:0});assert.throws(()=>applyAction(n,{type:"h",index:0}),/Illegal edge/)});
test("full board score wins",()=>{const s=createInitialState();s.h=Array(12).fill(true);s.v=Array(12).fill(true);s.owners=Array(9).fill("b");assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("computer move is legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.type===m.type&&a.index===m.index))}});
