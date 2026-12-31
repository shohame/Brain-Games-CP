export const CARDS=[
 {id:1,a:"A",b:"X",c:"1"},{id:2,a:"A",b:"Y",c:"2"},{id:3,a:"A",b:"Z",c:"3"},
 {id:4,a:"B",b:"X",c:"2"},{id:5,a:"B",b:"Y",c:"3"},{id:6,a:"B",b:"Z",c:"1"},
 {id:7,a:"C",b:"X",c:"3"},{id:8,a:"C",b:"Y",c:"1"},{id:9,a:"C",b:"Z",c:"2"}];
export function createInitialState(){return{selected:[],outcome:null}}
export function isValidTriple(ids){
 if(ids.length!==3)return false;
 const cards=ids.map(id=>CARDS.find(c=>c.id===id));if(cards.some(c=>!c))return false;
 for(const key of["a","b","c"]){const values=cards.map(c=>c[key]);const allSame=new Set(values).size===1;const allDifferent=new Set(values).size===3;if(!allSame&&!allDifferent)return false}
 return true;
}
export function toggleCard(state,id){if(state.outcome)throw new Error("Game over");const selected=state.selected.includes(id)?state.selected.filter(v=>v!==id):[...state.selected,id].slice(-3);let outcome=null;if(selected.length===3)outcome=isValidTriple(selected)?"win":"loss";return{selected,outcome}}
