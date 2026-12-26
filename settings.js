// Settings: the button on top of the first page. Everything here stays on the phone.
(()=>{
const VERSION='1.32';
document.body.insertAdjacentHTML('beforeend','<dialog id="prefs" aria-label="Settings"></dialog>');
const box=document.getElementById('prefs'),get=k=>{try{return localStorage.getItem(k)}catch{return null}},json=(k,d)=>{try{return JSON.parse(get(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const PARTS=[['sky','Weather'],['todo','To do today'],['trays','Seed trays'],['towers','My towers'],['sow','Sow this month'],['ready','Ready soon'],['next','Get ready for next month']];
const KEEP=['leafly-towers','leafly-trays','leafly-sky','leafly-order','leafly-shut','leafly-hide','leafly-still']; // what a backup holds
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const line=(data,a,b='',on)=>`<button data-do="${data}"${on===undefined?'':` aria-pressed="${on}"`}><span>${a}</span><small>${b}</small></button>`;
let said='';
function draw(){const s=json('leafly-sky',{}),off=json('leafly-hide',[]),clips=get('leafly-still')!=='1';
  box.innerHTML='<h3>Settings</h3>'
    +'<h4>Backup</h4>'+line('save','Save a copy','towers, trays and choices')+line('open','Bring a copy back','')+'<input type="file" accept=".txt,.json" hidden>'+(said?`<p>${esc(said)}</p>`:'')
    +'<h4>Weather</h4>'+line('town','My town',esc(s.name||(s.lat!=null?'Your location':'Not set')))
    +'<h4>Home page</h4>'+PARTS.map(([k,n])=>line('part:'+k,n,off.includes(k)?'Hidden':'Shown',!off.includes(k))).join('')+line('order','Put the order back','')
    +'<h4>Clips</h4>'+line('clips','Moving clips',clips?'On':'Off: still pictures',clips)
    +'<h4>App</h4>'+line('new','Check for new','Version '+VERSION)+line('close','Close','')}
async function save(){const data={};KEEP.forEach(k=>{const v=get(k);if(v!==null)data[k]=v});
  const file=new File([JSON.stringify({app:'leafly',day:new Date().toISOString(),data})],`Leafly backup ${new Date().toLocaleDateString('en-CA')}.txt`,{type:'text/plain'});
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
  if(d==='town'){box.close();return chooseTown()}
  if(d==='new'){box.close();return refreshNow()}
  if(d==='part'){const off=json('leafly-hide',[]);put('leafly-hide',JSON.stringify(off.includes(k)?off.filter(x=>x!==k):[...off,k]));redrawHome()}
  if(d==='order'){try{localStorage.removeItem('leafly-order');localStorage.removeItem('leafly-shut')}catch{}redrawHome()}
  if(d==='clips'){put('leafly-still',get('leafly-still')==='1'?'0':'1');play()}
  const y=box.scrollTop;draw();box.scrollTop=y});
document.getElementById('set').addEventListener('click',()=>{said='';draw();box.showModal();box.scrollTop=0;document.activeElement?.blur()});
})();
