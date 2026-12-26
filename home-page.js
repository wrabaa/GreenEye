// The first page: what to do today, the towers, what to sow, the seed tray and what is coming. Loaded by home.html after its own script.
(()=>{
const H=views[0];H.classList.add('scroll');H.querySelector('p').remove();
H.insertAdjacentHTML('beforeend','<p class="day"></p><div id="today"></div>');
document.body.insertAdjacentHTML('beforeend','<dialog id="sown" aria-label="What did you sow?"><input type="search" placeholder="What did you sow?" aria-label="Search a plant" autocomplete="off"><div></div></dialog>');
const box=H.querySelector('#today'),dlg=document.getElementById('sown'),find=dlg.querySelector('input'),found=dlg.querySelector('div');
const KEY='leafly-tray',tray=()=>{try{const a=JSON.parse(localStorage.getItem(KEY));return Array.isArray(a)?a:[]}catch{return[]}},keepTray=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch{alert('This phone did not save it.')}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let all=[],by={},nums={},page={};
const name=id=>(by[id]?.en||id).split(' (')[0];
const pic=id=>by[id]?.i?`<img src="images/plants/small/${id}.webp" alt="" loading="lazy">`:LEAF;
const inMonth=(id,m)=>!!nums[id]?.sow&&nums[id].sow[0].some(([a,b])=>a<=b?m>=a&&m<=b:m>=a||m<=b);
const fact=(id,k)=>{const f=page[id]?.facts?.find(f=>f[0]===k);return f&&/\d/.test(f[1])?{n:f[1].match(/\d+/g).map(Number),kind:f[4]||''}:null};
// tray or outside, only when the plant's own page says so
const where=(id,m)=>{const c=(page[id]?.cal||[]).filter(x=>/^(sow|in a tray)/i.test(x[0])&&(x[1]<=x[2]?m>=x[1]&&m<=x[2]:m>=x[1]||m<=x[2])).map(x=>/tray/i.test(x[0])?'tray':'outside');return[...new Set(c)].join(' or ')};
async function need(ids){await Promise.all(ids.filter(id=>by[id]?.r&&!(id in page)).map(async id=>{try{page[id]=await get('details/'+id)}catch{}}))}
const strip=(ids,m)=>ids.length?`<div class="strip">${ids.slice().sort((a,b)=>(by[b].i||0)-(by[a].i||0)).map(id=>`<a href="${by[id].r?'plant.html#'+id:'home.html#plants'}"${by[id].r?'':' data-soon'}><span>${pic(id)}</span><b>${esc(name(id))}</b><small>${where(id,m)}</small></a>`).join('')}</div>`:'<div class="card line">Nothing in the booklet for this month</div>';
const row=(href,a,b,end='')=>`<a class="line" href="${href}"><span>${a}<small>${b}</small></span>${end}</a>`;
function draw(){if(!all.length)return;
  const towers=T.load(),sowings=tray(),now=new Date(),m=now.getMonth()+1,nx=m%12+1;
  H.querySelector('.day').textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  // to do today
  const todo=[];
  for(const t of towers){if(!t.plants.length)continue;const due=T.JOBS.map(j=>T.job(t,j)).filter(j=>j.left===null||j.left<=0);
    if(due.length)todo.push(row('tower.html#'+t.id,esc(t.name),due.map(j=>j.name).join(' · '),`<em class="${due.some(j=>j.left<0)?'late':''}">${due.length}</em>`))}
  const ready=[];
  for(const t of towers)for(const p of t.plants){const r=fact(p.id,'Ready');if(!r||!p.date)continue;const a=T.add(p.date,r.n[0]),b=T.add(p.date,r.n[r.n.length-1]);ready.push({t,id:p.id,a,b,left:T.until(a)})}
  ready.sort((x,y)=>x.left-y.left);
  for(const r of ready)if(r.left<=0)todo.push(row('tower.html#'+r.t.id,esc(name(r.id)),'Look, it may be ready · '+esc(r.t.name)));
  const seeds=sowings.map((s,i)=>{const r=fact(s.id,'Sprouts');if(!r)return{s,i,say:'Sown '+T.nice(s.date)+' · sprout days: no source yet'};
    const a=T.add(s.date,r.n[0]),b=T.add(s.date,r.n[r.n.length-1]),left=T.until(a);
    return{s,i,left,say:left<=0?'Should be up. Look at it':'Sprouts about '+T.nice(a)+(a!==b?' to '+T.nice(b):'')}});
  for(const x of seeds)if(x.left<=0)todo.push(`<div class="line"><span>${esc(name(x.s.id))}<small>In the seed tray: should be up</small></span></div>`);
  const nowIds=all.filter(p=>!p.f&&inMonth(p.id,m)).map(p=>p.id),nextIds=all.filter(p=>!p.f&&inMonth(p.id,nx)&&!inMonth(p.id,m)).map(p=>p.id),month=n=>new Date(2000,n-1,1).toLocaleDateString('en-GB',{month:'long'});
  box.innerHTML=`<h2>To do today</h2><div class="card">${todo.join('')||'<div class="line"><span>All good<small>Nothing to do today</small></span></div>'}</div>
  <h2>My towers</h2><div class="card">${towers.map(t=>{const names=[...new Set(t.plants.map(p=>name(p.id)))],t_=T.target(t,'ph',nums),w=t.water.ph;
      return row('tower.html#'+t.id,esc(t.name),names.length?esc(names.slice(0,2).join(', '))+(names.length>2?' +'+(names.length-2):''):'Empty. Tap to plant',w?`<em>pH ${esc(w)}</em>`:t_.lo!=null&&!t_.clash?`<em>pH ${T.range(t_.lo,t_.hi)}</em>`:'')}).join('')||'<div class="line">No tower yet</div>'}</div>
  <h2>Sow in ${month(m)} <i>${nowIds.length}</i></h2>${strip(nowIds,m)}
  <h2>Seed tray</h2><div class="card">${seeds.map(x=>`<div class="line"><span>${esc(name(x.s.id))}<small>${x.say}</small></span><button data-out="${x.i}" aria-label="Remove ${esc(name(x.s.id))}">×</button></div>`).join('')}<button class="line add">+ Add what I sowed</button></div>
  <h2>Ready soon</h2><div class="card">${ready.filter(r=>r.left>0).slice(0,4).map(r=>row('tower.html#'+r.t.id,esc(name(r.id)),'About '+T.nice(r.a)+(r.a!==r.b?' to '+T.nice(r.b):'')+' · '+esc(r.t.name),`<em>${r.left} days</em>`)).join('')||'<div class="line"><span>Nothing yet<small>Plant in a tower and put the date</small></span></div>'}</div>
  <h2>Get ready for ${month(nx)} <i>${nextIds.length}</i></h2>${strip(nextIds,nx)}
  <p class="note">Sowing months are from the Italian seed maker. We have no good Lebanon months yet.</p>`}
async function load(){if(!all.length)return;const ids=[...T.load().flatMap(t=>t.plants.map(p=>p.id)),...tray().map(s=>s.id)],m=new Date().getMonth()+1,nx=m%12+1;
  await need([...new Set([...ids,...all.filter(p=>!p.f&&(inMonth(p.id,m)||inMonth(p.id,nx))).map(p=>p.id)])]);draw()}
box.addEventListener('click',e=>{const out=e.target.closest('[data-out]');
  if(out){const a=tray(),s=a[out.dataset.out];if(s&&confirm('Take '+name(s.id)+' out of the seed tray?')){a.splice(out.dataset.out,1);keepTray(a);draw()}return}
  if(e.target.closest('.add')){find.value='';list_();dlg.showModal();return}
  if(e.target.closest('[data-soon]')){e.preventDefault();const s=$('say');s.textContent='Its page is coming';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),1600)}});
function list_(){const w=find.value.toLowerCase().trim();
  found.innerHTML=all.filter(p=>!p.f&&(!w||(p.en+' '+p.ar+' '+(p.types||[]).flat().join(' ')).toLowerCase().includes(w))).sort((a,b)=>(b.i||0)-(a.i||0)).map(p=>`<button data-id="${p.id}"><span>${pic(p.id)}</span>${esc(p.en)}</button>`).join('')||'<p>No plant with this name.</p>'}
find.addEventListener('input',list_);
found.addEventListener('click',async e=>{const b=e.target.closest('[data-id]');if(!b)return;const a=tray();a.push({id:b.dataset.id,date:T.today()});keepTray(a);dlg.close();await need([b.dataset.id]);draw()});
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()});
H.addEventListener('scroll',()=>$('set').classList.toggle('away',page_()===0&&H.scrollTop>90),{passive:true});
const page_=()=>views.findIndex(v=>!v.inert);
tabs.forEach((b,i)=>b.addEventListener('click',()=>{if(i===0)$('set').classList.toggle('away',H.scrollTop>90)}));
Promise.all([get('plants'),get('sort').catch(()=>({}))]).then(([d,s])=>{all=d;nums=s;d.forEach(p=>by[p.id]=p);load()});
addEventListener('pageshow',load);
})();
// The weather, on top. It comes from Open-Meteo when there is internet; the last one is kept for offline.
// The place is asked from the phone, rounded to about 1 km, and kept on this phone only.
(()=>{
const H=views[0],sky=document.createElement('div');sky.id='sky';H.querySelector('#today').before(sky);
const KEY='leafly-sky',read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}},keep=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}};
// weather codes: [up to this code, picture name, words]
const KINDS=[[1,'sunny','Sunny'],[3,'cloudy','Cloudy'],[48,'fog','Fog'],[67,'rain','Rain'],[77,'snow','Snow'],[82,'rain','Showers'],[86,'snow','Snow showers'],[99,'storm','Storm']];
let note='';
function draw(){const s=read(),d=s.data;
  if(!d){sky.innerHTML=`<button class="ask">${note||'Show today\'s weather<small>Tap, then allow your place</small>'}</button>`;sky.className='';return}
  const c=d.current,day=d.daily,k=KINDS.find(x=>c.weather_code<=x[0])||KINDS[1],night=!c.is_day&&k[1]==='sunny',pic=night?'night':k[1],words=night?'Clear night':k[2];
  const low=Math.round(day.temperature_2m_min[0]),high=Math.round(day.temperature_2m_max[0]),rain=day.precipitation_probability_max[0];
  const tip=low<=2?'Very cold tonight. Cover young plants.':low<=8?'Cold night. Warm lovers stay inside.':high>=30?'Hot day. Check the tower water.':'';
  const old=Date.now()-s.at>3*36e5,when=new Date(s.at).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  sky.className=pic;
  sky.innerHTML=`<img src="images/weather/${pic}.webp" alt=""><div><b>${Math.round(c.temperature_2m)}°</b><span>${words}<small>${high}° / ${low}°${rain!=null?' · rain '+rain+'%':''}</small></span></div>${tip?`<p>${tip}</p>`:''}${old?`<p class="old">From ${when}</p>`:''}`;
  sky.querySelector('img').addEventListener('error',e=>e.target.remove())}
async function get_(lat,lon){try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`,{cache:'no-store'});if(!r.ok)throw 0;const data=await r.json();keep({lat,lon,at:Date.now(),data});note='';draw()}catch{if(!read().data){note='No weather yet<small>Needs internet. Tap to try again</small>';draw()}}}
function update(){const s=read();if(s.lat!=null&&(!s.at||Date.now()-s.at>18e5))get_(s.lat,s.lon)}
sky.addEventListener('click',()=>{const s=read();if(s.data){if(s.lat!=null)get_(s.lat,s.lon);return}
  if(!navigator.geolocation){note='This phone gives no place';draw();return}
  navigator.geolocation.getCurrentPosition(p=>get_(p.coords.latitude.toFixed(2),p.coords.longitude.toFixed(2)),()=>{note='No place allowed<small>Tap to try again</small>';draw()},{timeout:15000,maximumAge:36e5})});
draw();update();addEventListener('pageshow',update);document.addEventListener('visibilitychange',()=>document.hidden||update());
})();
