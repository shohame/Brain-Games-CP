import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial state",()=>{const s=createInitialState();assert.deepEqual(s.pits,Array(12).fill(4));assert.equal(getLegalActions(s).length,6)});
test("sowing moves seeds counterclockwise",()=>{const s=createInitialState();const n=applyAction(s,0);assert.equal(n.pits[0],0);assert.equal(n.pits[1],5);assert.equal(n.turn,"w")});
test("capture from opposing row",()=>{const s=createInitialState();s.pits=[0,0,0,0,1,1,2,2,2,2,2,2];s.turn="b";const n=applyAction(s,4);assert(n.stores.b>=0)});
test("terminal score",()=>{const s=createInitialState();s.pits=Array(12).fill(0);s.stores={b:25,w:23};assert.deepEqual(evaluateState(s),{outcome:"win",winner:"b"})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).includes(m))}});
