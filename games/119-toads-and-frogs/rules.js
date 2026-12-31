export function createInitialState(){return{row:["T","T","_","F","F"],outcome:null}}
export function move(state,index){
  if(index<0||index>=state.row.length||state.row[index]==="_")throw new Error("Invalid");
  const row=[...state.row],piece=row[index];
  const target=piece==="T"?index+1:index-1;
  if(target>=0&&target<row.length&&row[target]==="_"){[row[index],row[target]]=[row[target],row[index]]}
  return{row,outcome:null};
}
