import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,chooseComputerMove} from "../rules.js";
test("initial state",()=>{const s=createInitialState();assert.equal(s.pits.length,14);assert.equal(s.pits[6],0);assert.equal(s.pits[13],0);assert.equal(getLegalActions(s).length,6)});
test("sowing from pit 2",()=>{const s=createInitialState();const n=applyAction(s,2);assert.equal(n.pits[2],0);assert.equal(n.pits[3],5)});
test("own store extra turn",()=>{const s=createInitialState();const n=applyAction(s,2);assert.equal(n.turn,"b")});
test("terminal state",()=>{const s=createInitialState();s.pits=Array(14).fill(0);s.pits[6]=24;s.pits[13]=24;assert.deepEqual(evaluateState(s),{outcome:"draw",winner:null})});
test("computer move legal",()=>{const s=createInitialState();for(const d of ["easy","medium","hard"]){const m=chooseComputerMove(s,d,()=>0);assert(getLegalActions(s).includes(m))}});
