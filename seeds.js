'use strict';
const $=id=>document.getElementById(id);
const get=f=>fetch(f).then(r=>{if(!r.ok)throw Error(f);return r.json()});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const NOW=new Date().getMonth()+1, NEXT=NOW%12+1;
const FLOWERS=['Daisies and asters','Beds and pots','Country garden','Carnations and pinks','Alyssum and stock','Marigolds and zinnias','Climbers','Flower spikes','Pansies and petunias','Amaranth and celosia','Sunflowers','Special ones'];
const FIRST=['lettuce-romaine','lettuce-iceberg','lettuce-butterhead','lettuce-lollo-green','lettuce-lollo-red','lettuce-oak-red','lettuce-oak-green','lettuce-trento','lettuce-curly'];
/* Lebanon coast months exist only for lettuce (source L-let): winter crop, then spring crop */
const LEBANON=[['Sow',8,9],['Move',9,11],['Sow',12,1],['Move',2,3],['Harvest',4,5]];

let PLANTS=[],SORT={},SRC={},crops={},cache={},picked=null,filter='all',words='',lang=localStorage.getItem('leafly-lang')||'en';

/* ---------- fit the phone ---------- */
function fit(){
  const s=Math.min(innerWidth/402,innerHeight/800);
  const st=$('stage');st.style.height=innerHeight/s+'px';st.style.transform=`translateX(-50%) scale(${s})`;
}
if(navigator.standalone)document.documentElement.classList.add('app');
addEventListener('resize',fit);fit();
const bg=$('bg');
if(matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem('leafly-still')==='1'){bg.removeAttribute('autoplay');bg.pause()}
else addEventListener('touchstart',()=>bg.paused&&bg.play().catch(()=>{}),{passive:true});

/* ---------- one plant's data: the family first, the plant's own lines on top ---------- */
async function plant(id){
  if(cache[id])return cache[id];
  let d=await get(`data/details/${id}.json`);
  if(d.crop){const c=await(crops[d.crop]??=get(`data/crops/${d.crop}.json`));d={...c,...d,steps:c.steps.map(s=>d.steps?.[s[0]]||s)}}
  return cache[id]=d;
}
const step=(d,k)=>(d.steps||[]).find(s=>s[0]===k);
const fact=(d,k)=>(d.facts||[]).find(f=>f[0]===k);
const inRange=(m,a,b)=>a<=b?m>=a&&m<=b:m>=a||m<=b;
const span=(a,b)=>a===b?MON[a-1]:MON[a-1]+' – '+MON[b-1];
const isFlower=p=>FLOWERS.includes(p.g);
const name_=(p,d)=>lang==='ar'?(d?.ar||p.ar||d?.en||p.en):(d?.en||p.en);

/* ---------- the year clock ---------- */
function months(p,d){
  if(d.crop==='lettuce')return{list:LEBANON,where:'Lebanon coast'};
  return{list:(d.cal||[]).map(c=>[c[0],c[1],c[2]]),where:'Italian months'};
}
const kind=n=>/^Sow/.test(n)?0:/^Move/.test(n)?1:2;
const pt=(r,deg)=>{const a=(deg-90)*Math.PI/180;return[(100+r*Math.cos(a)).toFixed(2),(100+r*Math.sin(a)).toFixed(2)]};
function arc(r,a,b,color,width,opacity){
  const s=(a-1)*30+3;let e=b*30-3;if(e<=s)e+=360;
  return`<path d="M${pt(r,s)}A${r} ${r} 0 ${e-s>180?1:0} 1 ${pt(r,e)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
}
const wait=(a,b)=>inRange(NOW,a,b)?0:(a-NOW+12)%12;
function ring(p,d){
  const{list,where}=months(p,d),R=[81,70,59],C=['#ffc980','#e09a54','#c9ee9a'];
  let s=R.map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="8"/>`).join('');
  const sow=list.filter(c=>kind(c[0])===0).sort((x,y)=>wait(x[1],x[2])-wait(y[1],y[2]));
  const main=sow[0];
  /* what follows this sowing: the first move and pick that start after it */
  const after=k=>main&&list.filter(c=>kind(c[0])===k).sort((x,y)=>((x[1]-main[1]+12)%12)-((y[1]-main[1]+12)%12))[0];
  const move=after(1),pick=after(2);
  list.forEach(c=>{const k=kind(c[0]),strong=d.crop!=='lettuce'||c===main||c===move||c===pick;
    const col=strong?C[k]:'#a27a4c';
    if(strong)s+=arc(R[k],c[1],c[2],col,9,.25);
    s+=arc(R[k],c[1],c[2],col,4,strong?1:.6)});
  const day=(NOW-1)*30+Math.min(29,new Date().getDate()-1),[x,y]=pt(R[0],day);
  s+=`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/><circle cx="${x}" cy="${y}" r="2" fill="#c98f45"/>`;
  'JFMAMJJASOND'.split('').forEach((l,i)=>{const[a,b]=pt(94,i*30+15);s+=`<text x="${a}" y="${+b+3}" text-anchor="middle" font-size="9" fill="${main&&inRange(i+1,main[1],main[2])?'#ffe2a3':'#a9a69e'}">${l}</text>`});
  const t=(y,txt,size,col,w)=>`<text x="100" y="${y}" text-anchor="middle" font-size="${size}" fill="${col}" font-weight="${w||400}">${txt}</text>`;
  const pickWord=isFlower(p)?'THEN FLOWERS':'THEN PICK';
  if(main){
    s+=t(73,inRange(NOW,main[1],main[2])?'SOW NOW':'SOW IN',13,'#ffe2a3',600)+t(86,span(main[1],main[2]),11,'#f2e6c8');
    if(move)s+=t(101,'NEXT: MOVE OUT',7.5,'#b9b6ae')+t(112,span(move[1],move[2]),10.5,'#f0a95c',600);
    if(pick)s+=t(move?125:106,pickWord,7.5,'#b9b6ae')+t(move?136:118,span(pick[1],pick[2]),10.5,'#c9ee9a',600);
    s+=t(148,where,6.5,'#8e8b84');
  }else s+=t(98,'MONTHS',11,'#ffe2a3',600)+t(112,'No source yet',10,'#b9b6ae');
  $('ring').innerHTML=s;
  $('ring').setAttribute('aria-label',main?`Sow ${span(main[1],main[2])}, ${where}`:'No source yet for the months');
}

/* ---------- the four squares ---------- */
const ICON={
  sprout:'<path d="M12 22V11M12 13C5 14 3 9 3 6c6-1 9 2 9 7ZM12 10c0-5 3-8 9-7 0 5-3 8-9 7ZM6 22h12"/>',
  ready:'<path d="M12 3c4 4 4 9 0 14-4-5-4-10 0-14ZM12 17C6 18 3 15 3 10c5 0 8 2 9 7ZM12 17c6 1 9-2 9-7-5 0-8 2-9 7ZM6 21h12"/>',
  space:'<path d="M3 5v14M21 5v14M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3"/>',
  water:'<path d="M12 3c4 5 7 8 7 11a7 7 0 0 1-14 0c0-3 3-6 7-11Z"/>',
  flower:'<circle cx="12" cy="9" r="2.5"/><path d="M12 6.500C10 1 16 1 13 7M14.500 9C20 7 20 13 14 10M12 11.500C14 17 8 17 11 11M9.500 9C4 11 4 5 10 8M12 16v6"/>',
  tall:'<path d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5"/>'
};
function range(d){
  const g=step(d,'grow')?.[2]?.range;if(!g)return null;
  const one=n=>{const r=g.find(x=>x[0].startsWith(n));if(!r?.[3]?.length)return'';return n+' '+Math.min(...r[3].map(v=>v[0]))+'–'+Math.max(...r[3].map(v=>v[1]))};
  return[one('EC'),one('pH')].filter(Boolean).join('<br>')||null;
}
function boxes(p,d){
  const none='No source yet',sp=fact(d,'Sprouts')?.[1]??step(d,'sprout')?.[3]?.[0]?.[1];
  const space=fact(d,'Space')?.[1]??step(d,'move')?.[3]?.[0]?.[1];
  const b=(i,icon,label,value)=>$('b'+i).innerHTML=`<i><svg viewBox="0 0 24 24">${ICON[icon]}</svg></i><b>${label}</b><span>${value||none}</span>`;
  b(0,'sprout','Sprouts',esc(sp));
  if(isFlower(p))b(1,'flower','Blooms',esc(fact(d,'Flowers')?.[1]));
  else b(1,'ready','Ready',esc(SORT[p.id]?.days?SORT[p.id].days[0]+' days':fact(d,'Ready')?.[1]));
  b(2,'space','Space',esc(space));
  if(isFlower(p))b(3,'tall','Height',esc(fact(d,'Height')?.[1]));
  else b(3,'water','Tower',range(d));
}

/* ---------- show one plant on top ---------- */
async function show(id){
  const p=PLANTS.find(x=>x.id===id);if(!p)return;
  picked=id;
  if(p.i)$('img').src=`images/seeds/${id}.webp`; /* picture first, never waits for the data */
  $('img').hidden=!p.i;
  let d;try{if(!p.i)throw 0;d=await plant(id)}catch{d={en:p.en,say:'No page yet',facts:[],steps:[],cal:[]}}
  if(picked!==id)return;
  $('img').alt=name_(p,d);
  $('name').textContent=name_(p,d);$('say').textContent=(d.say||'').replace(/\.$/,'');
  const n=$('name');n.style.fontSize='21px';while(n.scrollWidth>n.clientWidth&&parseFloat(n.style.fontSize)>13)n.style.fontSize=parseFloat(n.style.fontSize)-1+'px';
  const y=$('say');y.style.fontSize='12px';while(y.scrollWidth>y.clientWidth&&parseFloat(y.style.fontSize)>9)y.style.fontSize=parseFloat(y.style.fontSize)-.5+'px';
  ring(p,d);boxes(p,d);
  for(const r of $('list').children)r.setAttribute?.('aria-current',r.dataset.id===id);
}

/* ---------- the list and sorting ---------- */
function sowsIn(p,m){
  if(p.id.startsWith('lettuce-'))return LEBANON.some(c=>c[0]==='Sow'&&inRange(m,c[1],c[2]));
  return(SORT[p.id]?.sow?.[0]||[]).some(r=>r&&inRange(m,r[0],r[1]));
}
const TEST={all:()=>true,food:p=>!isFlower(p),flowers:isFlower,herbs:p=>p.g==='Herbs',
  this:p=>sowsIn(p,NOW),next:p=>sowsIn(p,NEXT),
  spring:p=>[3,4,5].some(m=>sowsIn(p,m)),summer:p=>[6,7,8].some(m=>sowsIn(p,m)),
  autumn:p=>[9,10,11].some(m=>sowsIn(p,m)),winter:p=>[12,1,2].some(m=>sowsIn(p,m)),
  tower:p=>!isFlower(p)&&!!SORT[p.id]?.ec,soil:p=>isFlower(p)||!SORT[p.id]?.ec,
  quick:p=>!!(SORT[p.id]?.days?.[0]&&SORT[p.id].days[0]<=60)};
let order='ours';
const right=p=>{
  if(order==='small'){const g=SORT[p.id]?.gap?.[0];return g?g.replace('x','×')+' cm':'no number'}
  const days=SORT[p.id]?.days?.[0];return days?days+' days':order==='fast'?'no number':isFlower(p)?'flower':''};
/* no number, no guess: those go to the bottom */
const fast=p=>parseInt(SORT[p.id]?.days?.[0])||Infinity;
const room_=p=>{const g=SORT[p.id]?.gap?.[0];if(!g)return Infinity;const[a,b]=g.split('x').map(n=>parseInt(n));return a*(b||a)};
const ORDER={az:(a,b)=>a.en.localeCompare(b.en),ar:(a,b)=>(a.ar||'').localeCompare(b.ar||'','ar'),fast:(a,b)=>(fast(a)-fast(b))||0,small:(a,b)=>(room_(a)-room_(b))||0};
function rows(){
  const q=words.trim().toLowerCase();
  const found=PLANTS.filter(p=>TEST[filter](p)&&(!q||[p.en,p.ar,...(p.types||[]).flat()].join(' ').toLowerCase().includes(q)));
  if(ORDER[order])found.sort(ORDER[order]);
  $('list').innerHTML=found.length?found.map((p,i)=>`<button class="row" data-id="${esc(p.id)}" aria-current="${p.id===picked}"><i></i><span>${lang==='ar'?esc(p.ar||p.en):`${i+1}. ${esc(p.en)}`}</span><small>${esc(right(p))}</small></button>`).join(''):'<p id="none">Nothing found</p>';
  $('list').scrollTop=0;room();
  if(found.length){show(found[0].id);ahead(0)}
}
/* scrolling picks: the name at the top of the list is the one shown above it */
const list=$('list');
const ROW=37;
function room(){ /* empty space after the last name, so it can reach the top too */
  list.style.paddingBottom=Math.max(34,list.clientHeight-ROW-22)+'px';
}
addEventListener('resize',room);
/* change while the finger is still moving: once per screen frame */
let frame=0;
list.addEventListener('scroll',()=>{
  frame||=requestAnimationFrame(()=>{
    frame=0;
    const all=list.querySelectorAll('.row');if(!all.length)return;
    const n=Math.max(0,Math.min(all.length-1,Math.round(list.scrollTop/ROW)));
    if(all[n].dataset.id!==picked){show(all[n].dataset.id);ahead(n)}
  });
},{passive:true});
/* fetch the pictures and data around this name before they are needed */
const ready=new Map();
function ahead(n){
  const all=list.querySelectorAll('.row');
  for(let k=Math.max(0,n-8);k<Math.min(all.length,n+20);k++){
    const id=all[k].dataset.id,p=PLANTS.find(x=>x.id===id);
    if(!p?.i||ready.has(id))continue;
    const im=new Image();im.src=`images/seeds/${id}.webp`;ready.set(id,im);
    plant(id).catch(()=>ready.delete(id));
  }
}
list.addEventListener('click',e=>{const r=e.target.closest('.row');if(r)open_(r.dataset.id)});

/* ---------- all details of one plant ---------- */
function source(code){
  return String(code||'').split(',').map(c=>{const s=SRC[c.trim()];return s?(s[1]?`<a href="${esc(s[1])}" target="_blank" rel="noopener" title="${esc(s[0])}">source</a>`:`<a title="${esc(s[0])}">source</a>`):''}).join('');
}
const line=(a,b,c)=>`<div class="line"><span>${esc(a)}</span><b>${esc(b)}${source(c)}</b></div>`;
function full(d){
  let h=lang==='ar'
    ?`<h2 dir="rtl" lang="ar">${esc(d.ar||d.en)}</h2><p class="ar">${esc(d.en)}</p><p class="say">${esc(d.say)}</p>`
    :`<h2>${esc(d.en)}</h2><p class="ar" dir="rtl" lang="ar">${esc(d.ar)}</p><p class="say">${esc(d.say)}</p>`;
  if(d.facts?.length)h+='<h3>In short</h3>'+d.facts.map(f=>line(f[0],f[1],f[2])).join('');
  h+='<h3>Its year</h3>';
  if(d.crop==='lettuce'){const L=['Autumn crop: sow','Move out','Spring crop: sow','Move out','Pick'];h+=LEBANON.map((c,i)=>line(L[i],span(c[1],c[2]),'L-let')).join('')+'<p class="note">Lebanon coast. Below: Italy.</p>'}
  h+=(d.cal||[]).map(c=>line(c[0],span(c[1],c[2]),c[4])).join('')||'<p class="note">No source yet</p>';
  for(const[,title,x={},list=[],note]of d.steps||[]){
    h+=`<h3>${esc(title)}</h3>`;
    for(const[name,,,vals]of x.range||[])h+=vals.map(v=>line(name+', '+v[2],v[0]+' – '+v[1],'')).join('');
    if(x.range)h+=source(x.s);
    if(x.bad)h+=x.bad.map(b=>line(b[0],b[1],'')).join('')+source(x.s);
    h+=list.map(r=>line(r[0],r[1],r[2])).join('');
    if(note)h+=`<p class="note">${esc(note)}</p>`;
  }
  return h;
}
let seen=null;
const place=()=>{const ids=[...list.querySelectorAll('.row')].map(r=>r.dataset.id);return{ids,at:ids.indexOf(seen)}};
/* swipe on a plant's page: the next or previous name in the list, and the list follows */
function turn(step){
  const{ids,at}=place(),n=at+step;if(at<0||n<0||n>=ids.length)return;
  list.scrollTop=n*ROW;show(ids[n]);
  open_(ids[n]).then(()=>{const a=$('all');a.classList.remove('in-left','in-right');void a.offsetWidth;a.classList.add(step>0?'in-right':'in-left')});
}
let x0=null,y0=0;
$('details').addEventListener('touchstart',e=>{x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
$('details').addEventListener('touchend',e=>{
  if(x0===null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
  if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))turn(dx<0?1:-1);
},{passive:true});
/* swipe left on the main stage (outside any sheet) → home */
let sx0=null,sy0=0;
document.addEventListener('touchstart',e=>{
  const anySheet=!$('details').hidden||!$('sort').hidden||!$('welcome').hidden;
  sx0=(!anySheet&&e.touches.length===1)?e.touches[0].clientX:null;
  sy0=e.touches[0]?.clientY||0;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(sx0===null)return;
  const t=e.changedTouches[0],dx=t.clientX-sx0,dy=t.clientY-sy0;sx0=null;
  if(dx<-65&&Math.abs(dx)>1.8*Math.abs(dy))location.href='home.html';
},{passive:true});
async function open_(id){
  const p=PLANTS.find(x=>x.id===id);if(!p)return;
  seen=id;
  const sb=$('sharebtn');if(sb&&navigator.share){sb.hidden=false;sb.dataset.id=id}
  let h;
  try{if(!p.i)throw 0;h=`<img class="big" src="images/plants/${esc(id)}.webp" alt="">`+full(await plant(id))+`<a class="more" href="plant.html#${esc(id)}">Full plant page: sources and seed codes</a>`}
  catch{h=`<h2>${esc(p.en)}</h2><p class="note">No page yet</p>`}
  if(id!==seen)return;
  $('all').innerHTML=h;$('details').hidden=false;$('all').scrollTop=0;
  const{ids,at}=place();$('count').textContent=(at+1)+' / '+ids.length;
  if(history.state!=='plant')history.pushState('plant','');
}
function shut(){if(history.state==='plant')history.back();else $('details').hidden=true}
addEventListener('popstate',()=>{$('details').hidden=true});
$('top').addEventListener('click',()=>picked&&open_(picked));

/* ---------- menu and sheets ---------- */
function menu(open){$('tray').hidden=$('dim').hidden=!open;$('menu').setAttribute('aria-expanded',open)}
$('menu').addEventListener('click',()=>menu($('tray').hidden));
$('dim').addEventListener('click',()=>menu(false));
$('tray').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;menu(false);if(b.dataset.go==='sort')$('sort').hidden=false});
for(const s of document.querySelectorAll('.sheet'))s.addEventListener('click',e=>{if(e.target===s||e.target.closest('.close')){if(s.id==='details')shut();else s.hidden=true}});
function sortDot(){$('sortbtn').classList.toggle('active',filter!=='all'||order!=='ours'||lang!=='en')}
$('sortbtn').addEventListener('click',()=>{$('sort').hidden=false});
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.f;for(const c of $('chips').children)c.classList.toggle('on',c===b);$('sort').hidden=true;sortDot();rows()});
$('order').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;order=b.dataset.o;for(const c of $('order').children)c.classList.toggle('on',c===b);$('sort').hidden=true;sortDot();rows()});
$('langrow').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.l;localStorage.setItem('leafly-lang',lang);for(const c of $('langrow').children)c.classList.toggle('on',c===b);$('sort').hidden=true;sortDot();rows()});
for(const c of $('langrow').children)c.classList.toggle('on',c.dataset.l===lang);
$('q').addEventListener('input',e=>{words=e.target.value;rows()});
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){$('q').blur();$('sort').hidden=true}});
if(!localStorage.getItem('leafly-welcome'))setTimeout(()=>{$('welcome').hidden=false},700);
$('welcome').addEventListener('click',e=>{if(e.target===$('welcome')||e.target.closest('.close')||e.target.id==='welcome-go'){$('welcome').hidden=true;localStorage.setItem('leafly-welcome','1')}});
document.querySelectorAll('#tray i').forEach((i,n)=>{
  const d=[ICON.sprout,'<path d="M3 13h18l-2 7H5ZM8 13V9M16 13V9M8 9C5 9 4 7 4 5c3 0 4 1 4 4ZM16 9c3 0 4-2 4-4-3 0-4 1-4 4Z"/>','<path d="M9 8h6v11H9ZM5 22h14M12 2v6M9 12c-3 0-5-2-5-4 3 0 5 1 5 4ZM15 16c3 0 5-2 5-4-3 0-5 1-5 4Z"/>',ICON.water,'<path d="M4 8h9M17 8h3M4 16h3M11 16h9M15 5v6M9 13v6"/>','<path d="M4 7h16M7 12h10M10 17h4"/>'][n];
  i.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#e6d2a6" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`)}")`;
});

/* ---------- share ---------- */
if(navigator.share){$('sharebtn').hidden=false}
$('sharebtn').addEventListener('click',()=>{
  const p=PLANTS.find(x=>x.id===$('sharebtn').dataset.id);if(!p)return;
  navigator.share({title:p.en,text:p.en+' — growing guide',url:location.origin+'/seeds.html#'+p.id}).catch(()=>{});
});

/* ---------- save & restore filter state across page visits ---------- */
addEventListener('pagehide',()=>{try{sessionStorage.setItem('leafly-seeds',JSON.stringify({filter,order,lang,words,scroll:$('list').scrollTop,pid:picked}))}catch{}});

/* ---------- start ---------- */
(async()=>{
  try{
    const[plants,sort,src]=await Promise.all([get('data/plants.json'),get('data/sort.json'),get('data/sources.json')]);
    SORT=sort;SRC=src;
    const rank=p=>{const i=FIRST.indexOf(p.id);return i>=0?i:isFlower(p)?1000:100};
    PLANTS=plants.map((p,i)=>[p,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]);
    /* restore previous session filter */
    const sv=(()=>{try{return JSON.parse(sessionStorage.getItem('leafly-seeds')||'null')}catch{return null}})();
    if(sv){filter=sv.filter||'all';order=sv.order||'ours';lang=sv.lang||lang;words=sv.words||'';
      if(words)$('q').value=words;
      for(const c of $('chips').children)c.classList.toggle('on',c.dataset.f===filter);
      for(const c of $('order').children)c.classList.toggle('on',c.dataset.o===order);
      for(const c of $('langrow').children)c.classList.toggle('on',c.dataset.l===lang);
      sortDot()}
    rows();
    if(sv?.scroll)setTimeout(()=>{$('list').scrollTop=sv.scroll;if(sv.pid)show(sv.pid)},80);
  }catch{$('list').innerHTML='<div id="none"><p>Couldn\'t load the plants</p><small>Check your connection and try again</small><button id="retry">Try again</button></div>';document.getElementById('retry')?.addEventListener('click',()=>location.reload())}
})();
