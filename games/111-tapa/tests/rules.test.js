import test from"node:test";import assert from"node:assert/strict";import{createInitialState,toggle}from"../rules.js";
test("initial",()=>assert.equal(createInitialState().shades.size,4));
test("toggle",()=>assert.equal(toggle(createInitialState(),2).shades.size,5));
