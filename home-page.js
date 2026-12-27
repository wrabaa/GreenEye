// The first page: what to do today, the seed trays, the towers, what to sow and what is coming. Loaded by home.html after its own script.
(()=>{
const H=views[0];H.classList.add('scroll');H.querySelector('p').remove();
H.insertAdjacentHTML('beforeend','<p class="day"></p><div id="today"></div>');
const box=H.querySelector('#today');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let all=[],by={},nums={},page={};
const name=id=>(by[id]?.en||id).split(' (')[0];
const pic=id=>by[id]?.i?`<img src="images/plants/small/${id}.webp" alt="" loading="lazy">`:LEAF;
const inMonth=(id,m)=>!!nums[id]?.sow&&nums[id].sow[0].some(([a,b])=>a<=b?m>=a&&m<=b:m>=a||m<=b);
const fact=(id,k)=>{const f=page[id]?.facts?.find(f=>f[0]===k);return f&&/\d/.test(f[1])?{n:f[1].match(/\d+/g).map(x=>x*(/month/.test(f[1])?30:1)),kind:f[4]||''}:null};
// tray or outside, only when the plant's own page says so
const where=(id,m)=>{const c=(page[id]?.cal||[]).filter(x=>/^(sow|in a tray)/i.test(x[0])&&(x[1]<=x[2]?m>=x[1]&&m<=x[2]:m>=x[1]||m<=x[2])).map(x=>/tray/i.test(x[0])?'tray':'outside');return[...new Set(c)].join(' or ')};
async function need(ids){await Promise.all(ids.filter(id=>by[id]?.r&&!(id in page)).map(async id=>{try{page[id]=await get('details/'+id)}catch{}}))}
const strip=(ids,m)=>ids.length?`<div class="strip">${ids.slice().sort((a,b)=>(by[b].i||0)-(by[a].i||0)).map(id=>`<a href="${by[id].r?'plant.html#'+id:'home.html#plants'}"${by[id].r?'':' data-soon'}><span>${pic(id)}</span><b>${esc(name(id))}</b><small>${where(id,m)}</small></a>`).join('')}</div>`:'<div class="card line">Nothing in the booklet for this month</div>';
// Every row has the same picture column, so all names start on one line. of() = the picture of what is in a tower or tray.
const of=list=>{const f=list.find(x=>by[x.id]?.i)||list[0];return f?pic(f.id):LEAF};
const empty=(a,b)=>`<div class="line tl"><i class="tp">${LEAF}</i><span>${a}<small>${b}</small></span></div>`;
const towerRow=(href,img,a,b,end='')=>`<a class="line tl" href="${href}"><i class="tp">${img}</i><span>${a}<small>${b}</small></span>${end}</a>`;
// The parts of the page, in his order. Hold one, drag it up or down, let go (the same as the cards in RISEN).
const PARTS=['sky','todo','trays','towers','sow','ready','next'];
function order(){let o=[];try{o=JSON.parse(localStorage.getItem('leafly-order'))||[]}catch{}o=o.filter(k=>PARTS.includes(k));PARTS.forEach((k,i)=>{if(!o.includes(k))o.splice(i,0,k)});return o}
function draw(){if(!all.length||held)return;
  const towers=T.load(),trays=R.load(),now=new Date(),m=now.getMonth()+1,nx=m%12+1;
  H.querySelector('.day').textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  // to do today
  const todo=[];
  for(const t of towers){if(!t.plants.length)continue;const due=T.JOBS.map(j=>T.job(t,j)).filter(j=>j.left===null||j.left<=0);
    if(due.length)todo.push(towerRow('tower.html#'+t.id,of(t.plants),esc(t.name),due.map(j=>j.name).join(' · '),`<em class="${due.some(j=>j.left<0)?'late':''}">${due.length}</em>`))}
  const ready=[];
  for(const t of towers)for(const p of t.plants){const r=fact(p.id,'Ready');if(!r||!p.date)continue;const a=T.add(p.date,r.n[0]),b=T.add(p.date,r.n[r.n.length-1]);ready.push({t,id:p.id,a,b,left:T.until(a)})}
  ready.sort((x,y)=>x.left-y.left);
  for(const r of ready)if(r.left<=0)todo.push(towerRow('tower.html#'+r.t.id,pic(r.id),esc(name(r.id)),'Look, it may be ready · '+esc(r.t.name)));
  for(const t of trays){const look=t.seeds.filter(s=>R.state(page[s.id],s).look),due=R.jobs(t).filter(j=>j.left===null||j.left<=0);
    const what=[look.length&&'Look for sprouts: '+look.map(s=>name(s.id)).join(', '),...due.map(j=>j.name)].filter(Boolean);
    if(what.length)todo.unshift(towerRow('tray.html#'+t.id,of(t.seeds),esc(t.name),esc(what.join(' · ')),`<em class="${due.some(j=>j.left<0)?'late':''}">${what.length}</em>`))}
  const nowIds=all.filter(p=>!p.f&&inMonth(p.id,m)).map(p=>p.id),nextIds=all.filter(p=>!p.f&&inMonth(p.id,nx)&&!inMonth(p.id,m)).map(p=>p.id),month=n=>new Date(2000,n-1,1).toLocaleDateString('en-GB',{month:'long'});
  const S={
  todo:`<h2>To do today</h2><div class="card">${todo.join('')||empty('All good','Nothing to do today')}</div>`,
  trays:`<h2>Seed trays</h2><div class="card">${trays.map(t=>{const names=[...new Set(t.seeds.map(s=>name(s.id)))],up=t.seeds.filter(s=>s.up).length,first=t.seeds.find(s=>by[s.id]?.i)||t.seeds[0];
      return towerRow('tray.html#'+t.id,first?pic(first.id):LEAF,esc(t.name),names.length?esc(names.slice(0,2).join(', '))+(names.length>2?' +'+(names.length-2):''):'Empty. Tap to sow',t.seeds.length?`<em>${up} of ${t.seeds.length} up</em>`:'')}).join('')||'<div class="line">No tray yet</div>'}</div>`,
  towers:`<h2>My towers</h2><div class="card">${towers.map(t=>{const names=[...new Set(t.plants.map(p=>name(p.id)))],t_=T.target(t,'ph',nums),w=t.water.ph,first=t.plants.find(p=>by[p.id]?.i)||t.plants[0];
      return towerRow('tower.html#'+t.id,first?pic(first.id):LEAF,esc(t.name),names.length?esc(names.slice(0,2).join(', '))+(names.length>2?' +'+(names.length-2):''):'Empty. Tap to plant',w?`<em>pH ${esc(w)}</em>`:t_.lo!=null&&!t_.clash?`<em>pH ${T.range(t_.lo,t_.hi)}</em>`:'')}).join('')||'<div class="line">No tower yet</div>'}</div>`,
  sow:`<h2>Sow in ${month(m)} <i>${nowIds.length}</i></h2>${strip(nowIds,m)}`,
  ready:`<h2>Ready soon</h2><div class="card">${ready.filter(r=>r.left>0).slice(0,4).map(r=>towerRow('tower.html#'+r.t.id,pic(r.id),esc(name(r.id)),'About '+T.nice(r.a)+(r.a!==r.b?' to '+T.nice(r.b):'')+' · '+esc(r.t.name),`<em>${r.left} days</em>`)).join('')||empty('Nothing yet','Plant in a tower and put the date')}</div>`,
  next:`<h2>Get ready for ${month(nx)} <i>${nextIds.length}</i></h2>${strip(nextIds,nx)}`};
  const sky=H.querySelector('#sky');
  box.innerHTML=order().map(k=>`<div class="sec" data-k="${k}">${S[k]||''}</div>`).join('')+`<p class="note">Sowing months are from the Italian seed maker. Lebanon months: only lettuce so far, on its own page. Hold any part to move it.</p>`;
  if(sky)box.querySelector('[data-k=sky]').append(sky);
  const off=list('leafly-hide');box.querySelectorAll('.sec').forEach(x=>x.classList.toggle('gone',off.includes(x.dataset.k)));
  const s=shut();box.querySelectorAll('.sec>h2').forEach(t=>{const x=t.parentNode,c=s.includes(x.dataset.k);x.classList.toggle('shut',c);t.setAttribute('role','button');t.setAttribute('aria-expanded',!c)})}
const list=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
window.redrawHome=()=>draw();
// Tap a title to fold that part away or open it again. Remembered on the phone.
function shut(){try{return JSON.parse(localStorage.getItem('leafly-shut'))||[]}catch{return[]}}
async function load(){if(!all.length)return;const ids=[...T.load().flatMap(t=>t.plants.map(p=>p.id)),...R.load().flatMap(t=>t.seeds.map(s=>s.id))],m=new Date().getMonth()+1,nx=m%12+1;
  await need([...new Set([...ids,...all.filter(p=>!p.f&&(inMonth(p.id,m)||inMonth(p.id,nx))).map(p=>p.id)])]);draw()}
box.addEventListener('click',e=>{if(e.target.closest('[data-soon]')){e.preventDefault();const s=$('say');s.textContent='Its page is coming';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),1600)}});
let held=null,timer=0,sx=0,sy=0,grab=0,ty=0,lastY=0,roll=0,eat=false;
const stop=()=>{clearTimeout(timer);timer=0};
function place(y){const at=()=>held.getBoundingClientRect().top-ty,move=()=>{ty=(y-grab)-at();held.style.transform=`translateY(${ty}px) scale(1.02)`};move();
  const mid=y-grab+held.offsetHeight/2,before=[...box.querySelectorAll('.sec')].filter(x=>x!==held).find(x=>{const r=x.getBoundingClientRect();return mid<r.top+r.height/2})||box.querySelector('.note');
  if(before!==held.nextElementSibling){box.insertBefore(held,before);move()}}
function edge(){cancelAnimationFrame(roll);roll=0;if(!held)return;const d=lastY<130?-(130-lastY)/8:lastY>innerHeight-170?(lastY-(innerHeight-170))/8:0;if(!d)return;H.scrollTop+=d;place(lastY);roll=requestAnimationFrame(edge)}
box.addEventListener('touchstart',e=>{if(held||e.touches.length!==1)return;const sec=e.target.closest('.sec');if(!sec)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;stop();
  timer=setTimeout(()=>{timer=0;held=sec;grab=sy-sec.getBoundingClientRect().top;ty=0;lastY=sy;sec.classList.add('held');H.classList.add('moving');navigator.vibrate?.(12)},450)},{passive:true});
box.addEventListener('touchmove',e=>{const t=e.touches[0];if(timer&&Math.hypot(t.clientX-sx,t.clientY-sy)>8)stop(); // moved first = scroll or swipe
  if(!held)return;e.preventDefault();e.stopPropagation();lastY=t.clientY;place(lastY);if(!roll)roll=requestAnimationFrame(edge)},{passive:false});
function drop(e){stop();if(!held)return;e.stopPropagation();cancelAnimationFrame(roll);roll=0;held.style.transform='';held.classList.remove('held');H.classList.remove('moving');held=null;eat=true;setTimeout(()=>eat=false,400);
  try{localStorage.setItem('leafly-order',JSON.stringify([...box.querySelectorAll('.sec')].map(x=>x.dataset.k)))}catch{}}
box.addEventListener('touchend',drop);box.addEventListener('touchcancel',drop);
box.addEventListener('click',e=>{if(eat){e.stopPropagation();e.preventDefault();eat=false}},true);
box.addEventListener('click',e=>{const t=e.target.closest('.sec>h2');if(!t)return;const x=t.parentNode,c=x.classList.toggle('shut'),k=x.dataset.k;t.setAttribute('aria-expanded',!c);
  try{localStorage.setItem('leafly-shut',JSON.stringify([...shut().filter(v=>v!==k),...(c?[k]:[])]))}catch{}});
box.addEventListener('contextmenu',e=>e.preventDefault());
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
const KINDS=[[1,'sunny','Sunny'],[2,'partly','Partly cloudy'],[3,'cloudy','Cloudy'],[48,'fog','Fog'],[67,'rain','Rain'],[77,'snow','Snow'],[82,'rain','Showers'],[86,'snow','Snow showers'],[99,'storm','Storm']];
let note='';
function draw(){const s=read(),d=s.data;
  if(!d){sky.innerHTML=s.asked?`<button class="off">${note||'Weather is off. Tap to try again'}</button>`:'';sky.className='';return}
  const c=d.current,day=d.daily,k=KINDS.find(x=>c.weather_code<=x[0])||KINDS[1],night=!c.is_day&&k[1]==='sunny',pic=night?'night':k[1],words=night?'Clear night':k[2];
  const low=Math.round(day.temperature_2m_min[0]),high=Math.round(day.temperature_2m_max[0]),rain=day.precipitation_probability_max[0];
  const tip=low<=2?'Very cold tonight. Cover young plants.':low<=8?'Cold night. Warm lovers stay inside.':high>=30?'Hot day. Check the tower water.':'';
  const old=Date.now()-s.at>3*36e5,when=new Date(s.at).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  sky.className=pic;
  sky.innerHTML=`<img src="images/weather/${pic}.webp" alt=""><div><b>${Math.round(c.temperature_2m)}°</b><span>${words}<small>${high}° / ${low}°${rain!=null?' · rain '+rain+'%':''}</small></span></div>${tip?`<p>${tip}</p>`:''}${old?`<p class="old">From ${when}</p>`:''}`;
  sky.querySelector('img').addEventListener('error',e=>e.target.remove())}
async function get_(lat,lon){keep({...read(),lat,lon}); // the place first, so it is asked only once
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`,{cache:'no-store'});if(!r.ok)throw Error(r.status);const data=await r.json();keep({...read(),lat,lon,at:Date.now(),data});note='';draw()}
  catch(e){if(!read().data){note='No weather answer yet. Tap to try again';draw()}}}
function update(){const s=read();if(s.lat!=null&&(!s.at||Date.now()-s.at>18e5))get_(s.lat,s.lon)}
// The first time only: our own question, then the phone's "Allow". Both must come from his tap, or an iPhone may stay quiet.
const box=document.createElement('dialog');box.id='where';document.body.append(box);
const show=(title,text,btn)=>{box.innerHTML=`<h3>${title}</h3><p>${text}</p>${btn}`;if(!box.open)box.showModal()};
const question=()=>show('Please share your location','So Leafly can show your weather.','<button class="yes">Yes</button><button class="no">Not now</button>');
const FORM='<form><input name="town" placeholder="Your town" autocomplete="off" required><button class="yes">Find it</button></form><div id="hits"></div>';
const failed=text=>{note='';draw();show('No weather yet',`${text}</p><p>Or type your town. It stays on this phone.`,FORM+'<button class="again">Try my location again</button><button class="no">Close</button>')};
// Settings uses this to change the town
window.chooseTown=()=>show('My town','Type your town. It stays on this phone.',FORM+'<button class="again">Use my location</button><button class="no">Close</button>');
// The way round a phone that says no: his town, typed once (names and places from Open-Meteo).
box.addEventListener('submit',async e=>{e.preventDefault();const name=e.target.town.value.trim(),hits=box.querySelector('#hits');if(!name)return;e.target.town.blur();hits.textContent='Looking…';
  try{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=4&language=en`);if(!r.ok)throw Error(r.status);const list=(await r.json()).results||[];
    hits.textContent=list.length?'':'Not found. Try another spelling, or a bigger town near you.';
    for(const t of list){const b=document.createElement('button');b.className='hit';b.textContent=[t.name,t.admin1,t.country].filter(Boolean).join(', ');
      b.onclick=()=>{box.close();keep({asked:1,name:t.name});get_(t.latitude.toFixed(2),t.longitude.toFixed(2))};hits.append(b)}}
  catch{hits.textContent='No answer. Check the internet and try again.'}});
function ask(quiet){keep({...read(),asked:1});
  if(!navigator.geolocation)return failed('This phone cannot give a location.');
  navigator.geolocation.getCurrentPosition(p=>{box.close();const s=read();delete s.name;keep(s);get_(p.coords.latitude.toFixed(2),p.coords.longitude.toFixed(2))},
    e=>{if(quiet||read().data)return;failed(e.code===1?'Your iPhone is not giving Leafly your location.':'The phone could not find where you are.')},{timeout:15000,maximumAge:18e5,enableHighAccuracy:false})}
box.addEventListener('click',e=>{const c=e.target.className;if(c==='again'||(c==='yes'&&!e.target.closest('form'))){box.innerHTML='<h3>One moment…</h3><p>If your iPhone asks, tap Allow.</p><button class="no">Close</button>';ask()}else if(c==='no'){keep({...read(),asked:1});box.close();draw()}});
// a tap on the weather asks again, so it follows him
sky.addEventListener('click',()=>{const s=read();if(s.name&&s.lat!=null)get_(s.lat,s.lon);else s.data?ask(true):question()});
draw();if(read().lat!=null)update();else if(!read().asked)question();addEventListener('pageshow',update);document.addEventListener('visibilitychange',()=>document.hidden||update());
})();
