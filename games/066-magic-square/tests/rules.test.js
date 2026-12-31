import test from"node:test";import assert from"node:assert/strict";import{createInitialState,validateSolution,applyAttempt}from"../rules.js";
test("initial state",()=>assert.equal(createInitialState().target,15));
test("valid Lo Shu square",()=>assert.equal(validateSolution([8,1,6,3,5,7,4,9,2]),true));
test("rejects missing values",()=>assert.throws(()=>validateSolution([8,1,6,3,5,7,4,9]),/nine/));
test("rejects duplicate values",()=>assert.throws(()=>validateSolution([8,1,6,3,5,7,4,8,2]),/Use every/));
test("rejects bad row",()=>assert.throws(()=>validateSolution([8,1,5,2,6,7,4,9,3]),/row/));
test("rejects bad column",()=>assert.throws(()=>validateSolution([8,1,6,3,5,7,4,2,9]),/column/));
test("winning attempt",()=>assert.equal(applyAttempt(createInitialState(),[8,1,6,3,5,7,4,9,2]).outcome,"win"));
