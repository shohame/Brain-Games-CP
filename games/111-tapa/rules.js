export function createInitialState(){return{shades:new Set([0,1,4,5]),outcome:null}}
export function toggle(state,index){const shades=new Set(state.shades);shades.has(index)?shades.delete(index):shades.add(index);return{shades,outcome:shades.size===4?"win":null}}
