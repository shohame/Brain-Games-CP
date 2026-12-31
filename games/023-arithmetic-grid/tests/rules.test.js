import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,SOLUTION,CAGES}from"../rules.js";
test("initial grid has givens",()=>{const s=createInitialState();assert.equal(s.given.filter(Boolean).length,5)});
test("blank rejects row duplicate",()=>{const s=createInitialState();const a=getLegalActions(s,2);assert(a.length>0);assert(!a.includes(1))});
test("given cannot change",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,0,1),/Given|Illegal/)});
test("solution completes",()=>{let s=createInitialState();for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(!s.given[r*4+c])s=applyAction(s,r*4+c,SOLUTION[r][c]);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("cage sums match 3 or 7",()=>{for(const[, ,target]of CAGES)assert(target===3||target===7)});
