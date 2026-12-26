// Hydro towers: what is shared by the cards (home.html) and one tower (tower.html). His records stay on this phone only.
const T={
  KEY:'leafly-towers',
  blank:n=>({id:'t'+Date.now().toString(36)+n,name:'Tower '+n,plants:[],water:{},done:{},power:{}}),
  load(){let a=null;try{a=JSON.parse(localStorage.getItem(T.KEY))}catch{}
    if(!Array.isArray(a)){a=[T.blank(1),T.blank(2)];T.save(a)}return a},
  save(a){try{localStorage.setItem(T.KEY,JSON.stringify(a));return true}catch{return false}},
  today:()=>T.day(new Date()),
  day:d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,
  add:(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return T.day(d)},
  until:s=>Math.round((new Date(s+'T12:00')-new Date(T.today()+'T12:00'))/864e5),
  nice:s=>new Date(s+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}),
  // follow-up jobs: key, name, every how many days, source
  JOBS:[['check','Check pH and EC',1,'okph'],['change','Change the water',14,'okph'],['pump','Clean the pump filter',30,'tg'],['ports','Clean the holes inside',182,'dal'],['deep','Take apart and disinfect',365,'dal']],
  job(t,[k,name,every,src]){const last=t.done[k];if(!last)return{k,name,every,src,left:null,say:'Not done yet'};const left=T.until(T.add(last,every));return{k,name,every,src,left,say:left<0?`Late by ${-left} day${left<-1?'s':''}`:left===0?'Today':left===1?'Tomorrow':`In ${left} days`}},
  next(t){if(!t.plants.length)return null;const a=T.JOBS.map(j=>T.job(t,j));return a.find(j=>j.left===null)||a.sort((x,y)=>x.left-y.left)[0]},
  // the water that suits every plant in the tower. info is data/sort.json
  target(t,key,info){const known=[],none=[];for(const id of[...new Set(t.plants.map(p=>p.id))]){const r=info[id]&&info[id][key];if(r)known.push([id,Math.min(...r.map(x=>x[0])),Math.max(...r.map(x=>x[1]))]);else none.push(id)}
    if(!known.length)return{known,none};const lo=Math.max(...known.map(x=>x[1])),hi=Math.min(...known.map(x=>x[2]));return{known,none,lo,hi,clash:lo>hi}},
  range:(a,b)=>a===b?a.toFixed(1):a.toFixed(1)+'-'+b.toFixed(1)
};
