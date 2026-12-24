/* Pull down to refresh, shared by index.html and classic.html. The page sets window.ptrState() to remember where you are. */
(()=>{
  const sc=document.getElementById('scroll'); if(!sc)return;
  const el=document.createElement('div'); el.setAttribute('role','status');
  el.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 8px);z-index:200;background:#B7E64B;color:#071004;font:800 13px "Hanken Grotesk",sans-serif;padding:7px 14px;border-radius:999px;transform:translate(-50%,-90px);visibility:hidden;transition:.2s;white-space:nowrap';
  document.body.appendChild(el);
  const T={en:['Pull to refresh','Release to refresh','Refreshing…'],ar:['اسحب للتحديث','اترك للتحديث','جارٍ التحديث…']};
  const say=i=>{el.textContent=(T[document.documentElement.lang]||T.en)[i]};
  const show=on=>{el.style.transform='translate(-50%,'+(on?'0':'-90px')+')';el.style.visibility=on?'visible':'hidden'};
  let x0=0,y0=null,d=0;
  sc.addEventListener('touchstart',e=>{d=0;const p=e.touches[0];x0=p.clientX;y0=sc.scrollTop<=0&&e.touches.length===1?p.clientY:null},{passive:true});
  sc.addEventListener('touchmove',e=>{
    if(y0===null)return;
    const p=e.touches[0],dy=p.clientY-y0;
    if(dy<=0||sc.scrollTop>0||Math.abs(p.clientX-x0)>dy){d=0;show(false);return}
    d=dy;e.preventDefault();say(d>90?1:0);show(true);
  },{passive:false});
  const end=cancel=>{
    const ok=!cancel&&y0!==null&&d>90;y0=null;d=0;
    if(!ok)return show(false);
    say(2);
    try{if(window.ptrState)sessionStorage.setItem('ge_ptr:'+location.pathname,JSON.stringify(window.ptrState()))}catch(e){}
    const up=navigator.serviceWorker?navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}):Promise.resolve();
    Promise.race([up,new Promise(r=>setTimeout(r,3000))]).then(()=>location.reload());
  };
  sc.addEventListener('touchend',()=>end(false));
  sc.addEventListener('touchcancel',()=>end(true));
  window.ptrSaved=()=>{try{const k='ge_ptr:'+location.pathname,v=sessionStorage.getItem(k);sessionStorage.removeItem(k);return v&&JSON.parse(v)}catch(e){return null}};
})();
