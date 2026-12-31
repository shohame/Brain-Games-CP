import test from"node:test";import assert from"node:assert/strict";import{createInitialState,applyMove}from"../rules.js";
test("initial edges",()=>assert.equal(createInitialState().active.length,4));
test("cut red edge",()=>{const s=applyMove(createInitialState(),"R");assert.equal(s.active.includes("R"),false)});
test("disconnected edges removed",()=>{let s=applyMove(createInitialState(),"R");s=applyMove(s,"G");assert.ok(s.active.length<=2)});
test("missing edge rejected",()=>assert.throws(()=>applyMove(createInitialState(),"X"),/unavailable/));
test("terminal state rejected",()=>assert.throws(()=>applyMove({active:[],player:"P1",outcome:"win"},"R"),/Game over/));
