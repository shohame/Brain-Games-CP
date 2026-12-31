import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,toggleCell,evaluateState}from"../rules.js";
test("initial state",()=>{const s=createInitialState();assert.equal(s.lights.length,25);assert(s.lights.some(v=>v))});
test("cross toggle",()=>{const s=createInitialState();const n=toggleCell(s,12);assert.equal(n.lights[12],!s.lights[12]);assert.equal(n.lights[7],!s.lights[7]);assert.equal(n.lights[17],!s.lights[17])});
test("invalid index rejected",()=>{const s=createInitialState();assert.throws(()=>toggleCell(s,-1),/Invalid cell/)});
test("all off wins",()=>{const s=createInitialState();const n={...s,lights:Array(25).fill(false)};assert.deepEqual(evaluateState(n),{outcome:"win",winner:"player"})});
