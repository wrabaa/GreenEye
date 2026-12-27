// Hydro towers: what is shared by the cards (home.html) and one tower (tower.html). His records stay on this phone only.
const T={
  KEY:'leafly-towers',
  blank:n=>({id:'t'+Date.now().toString(36)+n,name:'Tower '+n,plants:[],water:{},done:{},power:{}}),
  // if what is saved can't be read, keep it (never overwrite it) and say so once, instead of quietly starting empty
  load(){const raw=localStorage.getItem(T.KEY);let a=null;try{a=JSON.parse(raw)}catch{}
    if(!Array.isArray(a)){
      if(raw!=null){try{localStorage.setItem(T.KEY+'-broken',raw)}catch{}
        try{if(!sessionStorage.getItem('leafly-broken-told')){sessionStorage.setItem('leafly-broken-told','1');alert('Your saved towers could not be read. Nothing was deleted: the old data is kept safe. Please ask for help before changing anything.')}}catch{}}
      a=[T.blank(1),T.blank(2)];if(raw==null)T.save(a)}
    return a},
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
// Lamps and what they cost, for a tower or a tray. The price of 1 kWh is one for all the app.
const L={
  KEY:'leafly-kwh',
  price(){try{const v=parseFloat(localStorage.getItem(L.KEY));return v>=0?v:.6}catch{return .6}},
  setPrice(v){try{localStorage.setItem(L.KEY,v)}catch{}},
  // how many lamps, watts each, hours a day (an older record only has the total watts)
  of(p){const has=k=>p[k]!=null&&p[k]!=='',old=!has('lampN')&&+p.lampW>0;
    return{n:has('lampN')?+p.lampN||0:old?1:0,w:has('lampEach')?+p.lampEach||0:old?+p.lampW:30,h:has('lampH')?+p.lampH||0:14}},
  // the days he counts: p.log[day] = [hours, lamps, watts, price], so an old day keeps what it cost then
  sync(p){const d=p.log?.[T.today()];if(d)p.log[T.today()]=[d[0],d[1],L.of(p).w,L.price()]},
  add(p,day,hours,lamps){const{w}=L.of(p),h=parseFloat(hours),n=parseInt(lamps,10);if(!(n>0)){alert('How many lamps were on?');return false}
    if(!day||!(h>=0&&h<=24)){alert('Type the hours, from 0 to 24.');return false}(p.log||={})[day]=[h,n,w,L.price()];return true},
  days(p){const all=Object.entries(p.log||{}).sort((a,b)=>b[0].localeCompare(a[0]));if(!all.length)return'<div class="row"><span><small>No day counted yet</small></span></div>';
    const kwh=([h,n,w])=>h*n*w/1000,sum=a=>[a.reduce((s,[,d])=>s+d[0],0),a.reduce((s,[,d])=>s+kwh(d),0),a.reduce((s,[,d])=>s+kwh(d)*d[3],0)];
    const row=(a,small,b)=>`<div class="row"><span>${a}<small>${small}</small></span><b>${b}</b></div>`,total=(title,a)=>{const[h,k,c]=sum(a);return row(title,`${a.length} day${a.length>1?'s':''} · ${+h.toFixed(1)} h · ${k.toFixed(2)} kWh`,L.money(c))};
    const month=all.filter(([d])=>d.slice(0,7)===T.today().slice(0,7));
    return(month.length?total('This month',month):'')+(all.length>month.length?total('All days',all):'')+all.slice(0,7).map(([d,v])=>row(d===T.today()?'Today':T.nice(d),`${v[0]} h · ${v[1]} lamp${v[1]>1?'s':''}`,L.money(kwh(v)*v[3]))).join('')},
  money:x=>x&&x<1?+(x*100).toFixed(1)+' cents':'$'+x.toFixed(2),
  // other: [watts, hours a day] of a pump or a heat mat
  total(p,other){const{n,w,h}=L.of(p),price=L.price(),lamps=n*w/1000,day=lamps*h+(parseFloat(p[other+'W'])||0)*(parseFloat(p[other+'H'])||0)/1000;
    const row=(a,small,b)=>`<div class="row"><span>${a}<small>${small}</small></span><b>${b}</b></div>`;
    return row('Lamps on, one hour',n?`${n} lamp${n>1?'s':''} × ${w} W`:'Type how many lamps',n?L.money(lamps*price):'-')+
      row('A usual day',day?day.toFixed(2)+' kWh':'-',day?L.money(day*price):'-')+
      row('30 usual days',day?(day*30).toFixed(1)+' kWh':'-',day?L.money(day*30*price):'-')},
  html(p,other,label){const{n,w,h}=L.of(p),field=(k,l,v)=>`<label>${l}<input type="number" inputmode="decimal" min="0" data-p="${k}" value="${v??''}"></label>`,safe=k=>String(p[k]??'').replace(/[^\d.]/g,'');
    return`<h2>Lamps and cost</h2><div class="box glass pw"><div class="grid">${field('lampN','Number of lamps',n||'')}${field('lampEach','Watts, each lamp',w)}${field('lampH','Lamps, usual hours',h)}${field(other+'W',label+', watts',safe(other+'W'))}${field(other+'H',label+', hours a day',safe(other+'H'))}<label>Price of 1 kWh, $<input type="number" inputmode="decimal" min="0" step="0.01" data-kwh value="${L.price()}"></label></div><div id="total">${L.total(p,other)}</div></div>
    <h2>Count your hours</h2><div class="box glass pw"><div class="grid three"><label>Day<input type="date" id="logDay" value="${T.today()}" max="${T.today()}"></label><label>Lamps on<input type="number" id="logN" inputmode="numeric" min="1" value="${p.log?.[T.today()]?.[1]||n||''}" placeholder="10"></label><label>Hours<input type="number" id="logH" inputmode="decimal" min="0" max="24" placeholder="6"></label></div><button class="logadd" data-logadd>Add</button><div id="days">${L.days(p)}</div></div>`}
};
