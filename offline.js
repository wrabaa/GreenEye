// Every page loads this file: it saves the app on the phone and says when it is ready.
(()=>{
  if(!('serviceWorker' in navigator))return;
  const first=!navigator.serviceWorker.controller;
  const say=(t,ms)=>{
    let p=document.getElementById('offline-note');
    if(!p){p=document.createElement('p');p.id='offline-note';p.setAttribute('role','status');
      p.style.cssText='position:fixed;z-index:99;left:50%;bottom:calc(env(safe-area-inset-bottom) + var(--note,22px));transform:translateX(-50%);margin:0;padding:9px 18px;border-radius:99px;background:rgba(11,43,38,.88);color:#DAF1DE;font:400 15px/1.2 -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .5s';
      document.body.append(p)}
    p.textContent=t;p.style.opacity=1;clearTimeout(say.t);if(ms)say.t=setTimeout(()=>p.style.opacity=0,ms);
  };
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{
    const w=reg.installing;
    if(first&&w){say('Saving to your phone…');
      w.addEventListener('statechange',()=>{if(w.state==='activated')say('Ready offline',3500);if(w.state==='redundant')say('Not saved yet. Open again with internet',5000)})}
    if(navigator.onLine)reg.update().catch(()=>{});
  }).catch(()=>{if(first&&navigator.onLine)say('Not saved yet. Open again with internet',5000)});
})();
