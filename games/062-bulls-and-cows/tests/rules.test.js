import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,evaluateGuess,applyGuess}from"../rules.js";
test("initial state",()=>assert.deepEqual(createInitialState().guesses,[]));
test("all bulls",()=>assert.deepEqual(evaluateGuess([1,2,3,4],[1,2,3,4]),{bulls:4,cows:0}));
test("all cows",()=>assert.deepEqual(evaluateGuess([1,2,3,4],[4,3,2,1]),{bulls:0,cows:4}));
test("duplicate guess rejected",()=>assert.throws(()=>evaluateGuess([1,2,3,4],[1,1,2,3]),/distinct digits/));
test("winning guess",()=>assert.equal(applyGuess(createInitialState(),[1,2,3,4]).outcome,"win"));
