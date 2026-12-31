import test from"node:test";import assert from"node:assert/strict";import{createInitialState,submit}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().values.length,3));
test("correct answers",()=>assert.equal(submit(createInitialState(),["CAT","TEA","EAR"]).outcome,"win"));
test("wrong answers",()=>assert.equal(submit(createInitialState(),["DOG","TEA","EAR"]).outcome,"loss"));
