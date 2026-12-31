export const ANSWERS=["CAT","TEA","EAR"];export function createInitialState(){return{values:["","",""],outcome:null}}
export function submit(state,values){if(values.length!==3||values.some((v,i)=>v.toUpperCase()!==ANSWERS[i]))return{...state,outcome:"loss"};return{values,outcome:"win"}}
