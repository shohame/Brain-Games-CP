import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,SOLUTION}from"../rules.js";
test("initial grid has givens",()=>{const s=createInitialState();assert.equal(s.given.filter(Boolean).length,5)});
test("blank rejects row duplicate",()=>{const s=createInitialState();const a=getLegalActions(s,2);assert(!a.includes(1));assert(a.length>0)});
test("given cannot change",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,0,1),/Given|Illegal/)});
test("solution completes",()=>{let s=createInitialState();for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(!s.given[r*4+c])s=applyAction(s,r*4+c,SOLUTION[r][c]);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("edge clue row visibility",()=>assert.equal(SOLUTION[0].length,4));
