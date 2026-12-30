// Settings: the button on top of the card pages. Everything here stays on the phone.
(()=>{
const VERSION='1.101';
document.body.insertAdjacentHTML('beforeend','<dialog id="prefs" aria-label="Settings"></dialog>');
const box=document.getElementById('prefs'),get=k=>{try{return localStorage.getItem(k)}catch{return null}},json=(k,d)=>{try{return JSON.parse(get(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const KEEP=['leafly-towers','leafly-trays','leafly-still','leafly-kwh','leafly-lamps','leafly-mix']; // what a backup holds
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Every row is a real button: a glass bubble with its picture, the name, and an arrow or an on/off switch (27 Dec)
const ICON={save:'M0-8V3M-4-1 0 3 4-1M-8 4V8H8V4',open:'M0 3V-8M-4-4 0-8 4-4M-8 4V8H8V4',light:'M0-8A5 5 0 0 1 3 1V3H-3V1A5 5 0 0 1 0-8ZM-2 6H2M-1 9H1',
  clips:'M-8-7H8V7H-8ZM-2-3 4 0-2 3Z',new:'M7-2A7 7 0 0 0-6-3M-7 2A7 7 0 0 0 6 3M-6-8V-3H-1M6 8V3H1'};
const line=(data,a,b='',on)=>`<button data-do="${data}"${on===undefined?'':` aria-pressed="${on}"`}><i><svg viewBox="-12 -12 24 24"><path d="${ICON[data]}"/></svg></i><span>${a}${b?`<small>${b}</small>`:''}</span><u class="${on===undefined?'go':'sw'}"></u></button>`;
let said='';
function draw(){const clips=get('leafly-still')!=='1';
  box.innerHTML='<h3>Settings</h3>'
    +'<h4>Backup</h4>'+line('save','Save a copy','towers, trays and choices')+line('open','Bring a copy back','')+'<input type="file" accept=".txt,.json" hidden>'+(said?`<p>${esc(said)}</p>`:'')
    +'<h4>Light</h4>'+line('light','Light calculator','amps and cost')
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
  const d=b.dataset.do;
  if(d==='save')return save();
  if(d==='open')return box.querySelector('input').click();
  if(d==='close')return box.close();
  if(d==='light'){box.close();location.href='lamps.html';return}
  if(d==='new'){box.close();return refreshNow()}
  if(d==='clips'){put('leafly-still',get('leafly-still')==='1'?'0':'1');play()}
  const y=box.scrollTop;draw();box.scrollTop=y});
document.getElementById('set').addEventListener('click',()=>{said='';draw();box.showModal();box.scrollTop=0;document.activeElement?.blur()});
})();
// the Menu on page 1 opens Settings through this address
if(/[?&]settings/.test(location.search))document.getElementById('set').click();
