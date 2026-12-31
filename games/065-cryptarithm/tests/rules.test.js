import test from"node:test";import assert from"node:assert/strict";import{createInitialState,validateSolution,applyAttempt}from"../rules.js";
const solution={S:9,E:5,N:6,D:7,M:1,O:0,R:8,Y:2};
test("initial letters",()=>assert.equal(createInitialState().letters.length,8));
test("valid solution",()=>assert.equal(validateSolution(solution),true));
test("rejects missing digit",()=>assert.throws(()=>validateSolution({...solution,E:undefined}),/Every letter/));
test("rejects duplicate digits",()=>assert.throws(()=>validateSolution({...solution,Y:5}),/distinct/));
test("rejects leading zero",()=>assert.throws(()=>validateSolution({...solution,S:0,M:2,O:1,Y:9}),/Leading/));
test("rejects unbalanced equation",()=>assert.throws(()=>validateSolution({...solution,Y:3}),/does not balance/));
test("winning attempt",()=>assert.equal(applyAttempt(createInitialState(),solution).outcome,"win"));
