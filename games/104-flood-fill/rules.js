export function createInitialState(){return{grid:["R","R","B","B","R","G","G","B","Y","Y","G","B","Y","R","R","B"],moves:0,outcome:null}}
export function fill(state,color){const grid=[...state.grid],target=grid[0],moves=state.moves+1;for(let i=0;i<grid.length;i++){if(grid[i]===target||grid[i]===color)grid[i]=color}const outcome=new Set(grid).size===1?"win":null;return{grid,moves,outcome}}
