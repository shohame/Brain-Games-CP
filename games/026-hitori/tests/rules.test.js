import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState,SOLUTION,GRID}from"../rules.js";
test("initial state",()=>{const s=createInitialState();assert.equal(s.shaded.length,25);assert(s.shaded.every(v=>v===false))});
test("toggle and untoggle",()=>{let s=createInitialState();s=toggleCell(s,2);assert.equal(s.shaded[2],true);s=toggleCell(s,2);assert.equal(s.shaded[2],false)});
test("fixed solution solves",()=>{let s=createInitialState();for(const i of SOLUTION)s=toggleCell(s,i);assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("grid is 5x5",()=>assert.equal(GRID.length,5)&&assert(GRID.every(row=>row.length===5)));
test("adjacent shaded cells remain optional until final",()=>{let s=createInitialState();s=toggleCell(s,0);s=toggleCell(s,1);assert.equal(s.shaded[0],true);assert.equal(s.shaded[1],true)});
