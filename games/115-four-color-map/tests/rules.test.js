import test from"node:test";import assert from"node:assert/strict";import{createInitialState,setColor}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().colors.length,6));
test("set color",()=>assert.equal(setColor(createInitialState(),0,2).colors[0],2));
