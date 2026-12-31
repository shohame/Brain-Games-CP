import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,getLegalActions,applyAction,evaluateState,SOLUTION}from"../rules.js";
test("initial puzzle has givens",()=>{const s=createInitialState();assert.equal(s.board.flat().filter(Boolean).length,54);assert.equal(s.given.flat().filter(Boolean).length,54)});
test("legal values exclude row column and box conflicts",()=>{const s=createInitialState();const actions=getLegalActions(s,2);assert(!actions.includes(5));assert(actions.includes(4)||actions.includes(6)||actions.includes(8))});
test("given value cannot change",()=>{const s=createInitialState();assert.throws(()=>applyAction(s,0,5),/Given|Illegal/)});
test("solution completes puzzle",()=>{let s=createInitialState();for(let r=0;r<9;r++)for(let c=0;c<9;c++)if(!s.given[r][c]){const value=SOLUTION[r].toString().padStart(9,"0")[c];s=applyAction(s,r*9+c,Number(value))}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("illegal digit range rejected",()=>{const s=createInitialState();const index=s.given.flat().findIndex(v=>!v);assert.throws(()=>applyAction(s,index,0),/Value must|Illegal/)});
