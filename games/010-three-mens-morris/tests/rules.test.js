import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial placement",()=>{const s=createInitialState();assert.equal(getLegalActions(s).length,9);const n=applyAction(s,{type:"place",to:4});assert.equal(n.board[4],"b");assert.equal(n.turn,"w")});
test("placement win",()=>{let s=createInitialState();for(const [turn,to] of [["b",0],["w",3],["b",1],["w",4],["b",2]]){s={...s,turn};s=applyAction(s,{type:"place",to});}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("movement is adjacent",()=>{const s=createInitialState();s.board=[ "b","w","b","w","b","w","b",null,null];s.unplaced={b:0,w:0};s.turn="b";assert(getLegalActions(s).every(a=>a.type==="move"));assert(getLegalActions(s).some(a=>a.from===6&&a.to===7))});
test("illegal actions reject",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,{type:"place",to:-1}),/Illegal|Invalid/)});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).some(a=>a.type===m.type&&a.to===m.to))}});
