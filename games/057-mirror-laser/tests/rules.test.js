import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,rotateMirror,evaluateState,SOLUTION}from"../rules.js";
test("initial mirror set",()=>{const s=createInitialState();assert(Object.keys(s.mirrors).length===3)});
test("rotate mirror",()=>{let s=createInitialState();s=rotateMirror(s,7);assert.equal(s.mirrors[7],1)});
test("fixed solution solves",()=>{let s=createInitialState();for(const [i,v]of Object.entries(SOLUTION)){while(s.mirrors[Number(i)]!==v)s=rotateMirror(s,Number(i))}assert.deepEqual(evaluateState(s),{outcome:"win",winner:"player"})});
test("invalid mirror rejected",()=>{const s=createInitialState();assert.throws(()=>rotateMirror(s,0),/No mirror/)});
