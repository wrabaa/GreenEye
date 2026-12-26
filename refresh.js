// Pull down to refresh, on every page. It really asks for a newer version, downloads what changed and opens the same page again.
// The page tells it two things: pullTarget() = what moves with the finger, beforeRefresh() = remember the place. It never touches his records.
(()=>{
  const css=document.createElement('style');css.textContent=`
#pull{position:fixed;z-index:50;left:50%;top:calc(env(safe-area-inset-top) + 12px);height:52px;min-width:52px;display:flex;align-items:center;border-radius:26px;color:#DAF1DE;font:300 16px/1 Tight,system-ui,sans-serif;white-space:nowrap;pointer-events:none;opacity:0;transform:translate(-50%,-90px);background:linear-gradient(165deg,rgba(255,255,255,.1),rgba(3,12,10,.3) 55%,rgba(255,255,255,.05)),rgba(11,43,38,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px rgba(226,236,226,.4),inset 0 0 9px rgba(226,240,226,.2),0 10px 26px -10px rgba(0,8,6,.8)}
#pull.go{transition:transform .35s cubic-bezier(.3,1.2,.5,1),opacity .3s}
#pull svg{flex:none;width:36px;height:36px;margin:8px;overflow:visible;fill:none;stroke:none;filter:none}
#pull span{max-width:0;overflow:hidden;transition:max-width .4s,padding .4s}#pull.say span{max-width:270px;padding-right:20px}
#pull .leaf{transform-box:fill-box;transition:transform .12s linear}
#pull.wait svg{animation:sway 1.3s ease-in-out infinite;transform-origin:50% 85%}@keyframes sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
.back{transition:transform .4s cubic-bezier(.25,.8,.3,1)!important}
.pulling #dots{visibility:hidden}`;document.head.append(css);
  const box=document.createElement('div');box.id='pull';box.setAttribute('role','status');
  box.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M5 30C11 27 25 27 31 30" stroke="#8a5a34" stroke-width="2.200" stroke-linecap="round"/><ellipse cx="18" cy="29" rx="4.200" ry="3" fill="#E9C98A"/><path class="stem" d="M18 28C17 22 19 18 18 11" stroke="#8EB69B" stroke-width="2" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"/><path class="leaf" style="transform-origin:100% 100%" d="M18 13C11 13 7 10 6 4 13 4 18 7 18 13Z" fill="#8EB69B"/><path class="leaf" style="transform-origin:0 100%" d="M18 16C18 9 23 6 30 6 29 12 25 16 18 16Z" fill="#DAF1DE"/></svg><span></span>';
  document.body.append(box);
  const stem=box.querySelector('.stem'),leaf=box.querySelectorAll('.leaf'),text=box.querySelector('span'),NEED=78;
  const grow=p=>{stem.style.strokeDashoffset=1-Math.min(1,p/.65);stem.style.opacity=p>.04?1:0;leaf.forEach((l,i)=>l.style.transform=`scale(${Math.max(0,Math.min(1,(p-.5-i*.12)/.36))})`)};
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),tell=t=>{text.textContent=t;box.classList.toggle('say',!!t)};
  const sw=navigator.serviceWorker;let el,x0,y0,on='',pull=0,busy=false,newer=false;
  // a newer version may already have arrived quietly while this page was open
  if(sw){let had=!!sw.controller;sw.addEventListener('controllerchange',()=>{if(had)newer=true;had=true})}
  const show=y=>{pull=y;const p=y/NEED;grow(p);box.style.opacity=Math.min(1,p*2.2);box.style.transform=`translate(-50%,${Math.min(0,-70+p*70)}px)`;el.style.transform=y?`translateY(${y}px)`:''};
  function home(){box.classList.add('go');box.classList.remove('wait');box.style.opacity=0;box.style.transform='translate(-50%,-90px)';if(el){const e=el;e.classList.add('back');e.style.transform='';setTimeout(()=>e.classList.remove('back'),420)}setTimeout(()=>{if(!busy&&!on){tell('');document.body.classList.remove('pulling')}},360)}

  addEventListener('touchstart',e=>{on='';if(busy||e.touches.length>1||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea'))return;
    el=window.pullTarget?.();if(!el||el.scrollTop>0)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;on='maybe'},{passive:true});
  addEventListener('touchmove',e=>{if(!on)return;const x=e.touches[0].clientX-x0,y=e.touches[0].clientY-y0;
    if(on==='maybe'){if(!x&&!y)return;if(e.touches.length>1||y<0||el.scrollTop>0){on='';return}
      if(Math.hypot(x,y)<8){if(y>=Math.abs(x)&&e.cancelable)e.preventDefault();return}
      if(y<Math.abs(x)*1.1){on='';return}on='pull';box.classList.remove('go');el.classList.remove('back');document.body.classList.add('pulling');tell('')}
    if(e.cancelable)e.preventDefault();show(Math.max(0,130*(1-Math.exp(-Math.max(0,y)/190))))},{passive:false});
  const end=ok=>{if(on!=='pull'){on='';return}on='';ok&&pull>=NEED?run():home()};
  addEventListener('touchend',()=>end(true));addEventListener('touchcancel',()=>end(false));

  const again=()=>{window.beforeRefresh?.();try{sessionStorage.setItem('leafly-fresh','1')}catch{}location.reload()};
  async function look(){ // returns what to say, or reloads the page
    if(!sw){again();return}
    if(newer){again();return}
    if(!navigator.onLine)return'No internet. Your app still works';
    const reg=await sw.getRegistration();if(!reg){again();return}
    try{await Promise.race([reg.update(),wait(15000).then(()=>{throw 0})])}catch(e){return e===0?'The internet is slow. Try later':'No internet. Your app still works'}
    const w=reg.installing||reg.waiting;
    if(w){tell('Getting the new version…');
      const state=await new Promise(r=>{const s=()=>{if(['activated','redundant'].includes(w.state))r(w.state)};w.addEventListener('statechange',s);s()});
      if(state==='redundant')return'Not ready yet. Try in a minute'}
    if(w||newer){again();return}
    return'You have the newest'}
  async function run(){busy=true;dispatchEvent(new Event('refreshing'));grow(1);box.classList.add('go','wait');box.style.opacity=1;box.style.transform='translate(-50%,0)';el.classList.add('back');el.style.transform='translateY(64px)';
    const[t]=await Promise.all([look().catch(()=>'It did not work. Try again'),wait(1100)]);if(!t)return;
    box.classList.remove('wait');tell(t);dispatchEvent(new Event('refreshed'));await wait(1500);busy=false;home()}
  window.refreshNow=()=>{el=window.pullTarget?.();if(el&&!busy){document.body.classList.add('pulling');run()}}; // the button in Settings
  grow(0);
  let fresh;try{fresh=sessionStorage.getItem('leafly-fresh');sessionStorage.removeItem('leafly-fresh')}catch{}
  if(fresh){busy=true;grow(1);tell('New version is here');requestAnimationFrame(()=>{box.classList.add('go');box.style.opacity=1;box.style.transform='translate(-50%,0)'});setTimeout(()=>{busy=false;home()},2000)}
})();
