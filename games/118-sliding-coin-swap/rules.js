export function createInitialState(){return{row:["L","L","_","R","R"],outcome:null}}
export function move(state,index){
  if(index<0||index>=state.row.length||state.row[index]==="_")throw new Error("Invalid");
  const row=[...state.row];
  const target=index+1;
  if(target<row.length&&row[target]==="_"){[row[index],row[target]]=[row[target],row[index]]}
  return{row,outcome:row.join("")==="RR_LL"?"win":null};
}
