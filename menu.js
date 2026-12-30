// The main menu on the pages outside home.html (plant, tower, tray): one copy, always in the same place (27 Dec).
(()=>{
// The iPhone app from the Home Screen: take the full height, as home.html does, or the menu sits higher.
if(navigator.standalone||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches)document.documentElement.classList.add('app');
const css=document.createElement('style');css.textContent=`
#menu{position:fixed;left:50%;transform:translateX(-50%);bottom:max(16px,calc(env(safe-area-inset-bottom) + 2px));width:min(calc(100vw - 28px),372px);height:54px;display:flex;gap:5px;}
.pill:before{content:"";position:absolute;inset:0;border-radius:27px;background:linear-gradient(165deg,rgba(255,255,255,.08),rgba(10,9,8,.22) 55%,rgba(255,255,255,.04));-webkit-backdrop-filter:blur(8px) saturate(1.3);backdrop-filter:blur(8px) saturate(1.3);box-shadow:inset 0 0 0 1px rgba(240,216,170,.42),inset 0 0 9px rgba(246,221,170,.26),inset 0 -5px 10px -5px rgba(250,232,196,.34),0 10px 26px -10px rgba(8,7,6,.6)}
#menu a{flex:0 0 54px;min-width:0;height:54px;display:flex;align-items:center;justify-content:flex-start;color:#f4eee2;transition:flex .42s cubic-bezier(.3,1.15,.5,1)}
#menu a b{position:relative;flex:none;width:42px;height:42px;margin-left:6px;border-radius:50%;display:grid;place-items:center;transition:background .3s}
#menu a span{position:relative;flex:1;min-width:0;overflow:hidden;opacity:0;font:11px/1.25 Tight,system-ui,sans-serif;font-weight:300;letter-spacing:.09em;text-transform:uppercase;text-align:center;white-space:pre;padding-right:10px;-webkit-text-stroke:.25px currentColor;transition:opacity .25s}
#menu a[aria-current]{flex:1 1 0;color:#fff}
#menu a[aria-current] b{background:linear-gradient(150deg,rgba(255,255,255,.34),rgba(255,255,255,.2))}
#menu a[aria-current] span{opacity:1;transition-delay:.12s}
:root{--note:84px}.pill{position:relative}#menu svg{filter:drop-shadow(0 1px 2px rgba(18,17,19,.75))}#menu svg{width:24px;height:24px}#menu{z-index:4;max-width:372px}#menu a{text-decoration:none}`;document.head.append(css);
const PAGES=[['Home','M-9-.5 0-8.500 9-.5M-6.500-2.500V8.500H-2V3H2V8.500H6.500V-2.500'],['Plants','M-8 9C-6 3-2-1 3-3M-5.500 4.500C-9-2-5-7 0-7.500 4-8 7-8 9-9 9.500-2 8 5 2 6-1 6.500-4 6-5.500 4.500'],['Seed Trays','M-10-1H10L8 7H-8ZM-3.500-1V7M3.500-1V7M-6.500-1V-4M-6.500-4C-8.500-4-9.500-5-9.500-7-7.500-7-6.500-6-6.500-4ZM0-1V-6M0-5C0-7.500 1.500-8.500 4-8.500 4-6.500 2.500-5 0-5ZM6.500-1V-4M6.500-4C6.500-6 7.500-7 9.500-7 9.500-5 8.500-4 6.500-4Z'],['Hydro Tower','M-8 1H8L6 9H-6ZM0 1V-4M0-3C-4-3-6-5-6-8-2-8 0-6 0-3ZM0-4C0-7 2-9 6-9.500 6-6 4-4 0-4Z'],['Nutrition','M0-4C-2-6-8-6-8 0-8 5-4.500 9-2.500 9-1.500 9-1 8 0 8 1 8 1.500 9 2.500 9 4.500 9 8 5 8 0 8-6 2-6 0-4ZM0-4C0-6 .500-8 2.500-9.500']];
const now={'plant.html':1,'tray.html':2,'tower.html':3}[location.pathname.split('/').pop().replace(/(\.html)?$/,'.html')];
const nav=document.createElement('nav');nav.id='menu';nav.setAttribute('aria-label','Pages');
nav.innerHTML=PAGES.map((p,i)=>`<a class="pill" href="${i===1?'seeds.html':'home.html'+['','','#trays','#towers','#nutrition'][i]}" aria-label="${i===1?'Seeds':p[0]}"${i===now?' aria-current="page"':''}><b><svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${p[1]}"/></svg></b><span>${(i===1?'Seeds':p[0]).replace(' ','\n')}</span></a>`).slice(1).join(''); // no Home page any more (30 Dec)
document.body.append(nav);
})();
