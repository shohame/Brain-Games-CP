export function createInitialState(){return{colors:[1,1,2,2,3,3],outcome:null}}
export function setColor(state,index,color){const colors=[...state.colors];colors[index]=color;const win=colors[0]!==colors[1]&&colors[2]!==colors[3];return{colors,outcome:win?"win":null}}
