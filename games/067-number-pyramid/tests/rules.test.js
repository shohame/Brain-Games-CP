import test from"node:test";import assert from"node:assert/strict";import{createInitialState,validateSolution,applyAttempt}from"../rules.js";
test("initial state",()=>assert.deepEqual(createInitialState().bottom,[3,4,5]));
test("valid pyramid solution",()=>assert.equal(validateSolution([7,9,16]),true));
test("rejects missing values",()=>assert.throws(()=>validateSolution([7,9]),/three/));
test("rejects middle value",()=>assert.throws(()=>validateSolution([8,9,17]),/middle/));
test("rejects top value",()=>assert.throws(()=>validateSolution([7,9,15]),/top/));
test("winning attempt",()=>assert.equal(applyAttempt(createInitialState(),[7,9,16]).outcome,"win"));
