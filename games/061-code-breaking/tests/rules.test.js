import test from "node:test";
import assert from "node:assert/strict";
import {createInitialState,evaluateGuess,applyGuess}from"../rules.js";
test("initial guess state",()=>{const s=createInitialState();assert.deepEqual(s.guesses,[])});
test("exact and misplaced feedback",()=>assert.deepEqual(evaluateGuess([1,2,3,4],[1,2,3,4]),{exact:4,misplaced:0}));
test("reverse guess no exacts",()=>assert.deepEqual(evaluateGuess([1,2,3,4],[4,3,2,1]),{exact:0,misplaced:4}));
test("winning guess",()=>{const s=applyGuess(createInitialState(),[1,2,3,4]);assert.equal(s.outcome,"win");assert.equal(s.guesses.length,1)});
test("invalid guess length rejected",()=>assert.throws(()=>evaluateGuess([1,2,3,4],[1,2,3]),/four digits/));
