import test from"node:test";import assert from"node:assert/strict";import{createInitialState,step}from"../rules.js";
test("first step",()=>assert.equal(step(createInitialState(),"COT").step,1));
test("second step",()=>{let s=step(createInitialState(),"COT");s=step(s,"DOT");assert.equal(s.outcome,"win")});
test("invalid step",()=>assert.throws(()=>step(createInitialState(),"CAT"),/Invalid step/));
