// Settings: the button on top of the first page. Everything here stays on the phone.
(()=>{
const VERSION='1.97';
document.body.insertAdjacentHTML('beforeend','<dialog id="prefs" aria-label="Settings"></dialog>');
const box=document.getElementById('prefs'),get=k=>{try{return localStorage.getItem(k)}catch{return null}},json=(k,d)=>{try{return JSON.parse(get(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const PARTS=[['sky','Weather'],['todo','To do today'],['trays','Seed trays'],['towers','My towers'],['sow','Sow this month'],['ready','Ready soon'],['next','Get ready for next month']];
const KEEP=['leafly-towers','leafly-trays','leafly-sky','leafly-order','leafly-shut','leafly-hide','leafly-still','leafly-kwh','leafly-lamps','leafly-mix']; // what a backup holds
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Every row is a real button: a glass bubble with its picture, the name, and an arrow or an on/off switch (27 Dec)
const ICON={save:'M0-8V3M-4-1 0 3 4-1M-8 4V8H8V4',open:'M0 3V-8M-4-4 0-8 4-4M-8 4V8H8V4',light:'M0-8A5 5 0 0 1 3 1V3H-3V1A5 5 0 0 1 0-8ZM-2 6H2M-1 9H1',
  town:'M0 9C-4 4-6 1-6-2A6 6 0 0 1 6-2C6 1 4 4 0 9ZM0-4A2 2 0 1 0 .1-4',sky:'M-5 5A4 4 0 0 1-4-3A5 5 0 0 1 5-2A3.5 3.5 0 0 1 5 5Z',todo:'M-7 0-2 5 7-5',
  trays:'M-9 1H9L7 8H-7ZM-3 1V8M3 1V8M0 1V-4M0-4C-1-7-4-7-5-6C-4-3-1-3 0-4C1-7 4-7 5-6',towers:'M-3-9H3V7H-3ZM-6 9H6M-3-4-7-6M3 0 7-2M-3 3-7 1',
  sow:'M0 8V-1M0-1C0-5-4-7-8-6C-7-2-4 0 0-1M0 2C1-2 4-4 8-3C7 1 4 3 0 2',ready:'M0-4C-3-7-8-5-8 0C-8 5-4 9-1 7Q0 6.4 1 7C4 9 8 5 8 0C8-5 3-7 0-4ZM0-4Q0-8 3-9',
  next:'M-8-6H8V8H-8ZM-8-2H8M-4-9V-5M4-9V-5M-2 3H3M1 1 3 3 1 5',order:'M-6-3A7 7 0 1 1-6 4M-7-8-6-3-1-4',clips:'M-8-7H8V7H-8ZM-2-3 4 0-2 3Z',new:'M7-2A7 7 0 0 0-6-3M-7 2A7 7 0 0 0 6 3M-6-8V-3H-1M6 8V3H1'};
const line=(data,a,b='',on)=>`<button data-do="${data}"${on===undefined?'':` aria-pressed="${on}"`}><i><svg viewBox="-12 -12 24 24"><path d="${ICON[data.split(':').pop()]}"/></svg></i><span>${a}${b?`<small>${b}</small>`:''}</span><u class="${on===undefined?'go':'sw'}"></u></button>`;
let said='';
function draw(){const s=json('leafly-sky',{}),off=json('leafly-hide',[]),clips=get('leafly-still')!=='1';
  box.innerHTML='<h3>Settings</h3>'
    +'<h4>Backup</h4>'+line('save','Save a copy','towers, trays and choices')+line('open','Bring a copy back','')+'<input type="file" accept=".txt,.json" hidden>'+(said?`<p>${esc(said)}</p>`:'')
    +'<h4>Light</h4>'+line('light','Light calculator','amps and cost')
    +'<h4>Weather</h4>'+line('town','My town',esc(s.name||(s.lat!=null?'Your location':'Not set')))
    +'<h4>Home page</h4>'+PARTS.map(([k,n])=>line('part:'+k,n,off.includes(k)?'Hidden':'Shown',!off.includes(k))).join('')+line('order','Put the order back','')
    +'<h4>Clips</h4>'+line('clips','Moving clips',clips?'On':'Off: still pictures',clips)
    +'<h4>App</h4>'+line('new','Check for new','Version '+VERSION)+'<button data-do="close" class="end">Done</button>'}
async function save(){const data={};KEEP.forEach(k=>{const v=get(k);if(v!==null)data[k]=v});
  const file=new File([JSON.stringify({app:'leafly',day:new Date().toISOString(),data})],'Leafly backup.txt',{type:'text/plain'});
  if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e4)}
// Only a real Leafly copy is taken, and only after he says yes
async function bring(file){let data;try{const o=JSON.parse(await file.text());if(o.app!=='leafly')throw 0;data=o.data;
    for(const k of['leafly-towers','leafly-trays'])if(data[k]&&!JSON.parse(data[k]).every(t=>/^[\w-]+$/.test(t.id)))throw 0}
  catch{said='That is not a Leafly copy. Nothing changed.';draw();return}
  if(!confirm('Put this copy back? It replaces what is in Leafly now.'))return;
  KEEP.forEach(k=>{if(typeof data[k]==='string')put(k,data[k])});location.reload()}
box.addEventListener('change',e=>{if(e.target.files?.[0])bring(e.target.files[0])});
box.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b){if(e.target===box&&e.clientY<box.getBoundingClientRect().top)box.close();return}
  const[d,k]=b.dataset.do.split(':');
  if(d==='save')return save();
  if(d==='open')return box.querySelector('input').click();
  if(d==='close')return box.close();
  if(d==='light'){box.close();location.href='lamps.html';return}
  if(d==='town'){box.close();return chooseTown()}
  if(d==='new'){box.close();return refreshNow()}
  if(d==='part'){const off=json('leafly-hide',[]);put('leafly-hide',JSON.stringify(off.includes(k)?off.filter(x=>x!==k):[...off,k]));redrawHome()}
  if(d==='order'){try{localStorage.removeItem('leafly-order');localStorage.removeItem('leafly-shut')}catch{}redrawHome()}
  if(d==='clips'){put('leafly-still',get('leafly-still')==='1'?'0':'1');play()}
  const y=box.scrollTop;draw();box.scrollTop=y});
document.getElementById('set').addEventListener('click',()=>{said='';draw();box.showModal();box.scrollTop=0;document.activeElement?.blur()});
})();
// the Menu on page 1 opens Settings through this address
if(/[?&]settings/.test(location.search))document.getElementById('set').click();
