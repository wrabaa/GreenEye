// The moving background and the Menu button (30 Dec). The menu itself is the app's own, shown when Menu is pressed.
(()=>{
const film=document.createElement('video');film.id='gbg';film.muted=true;film.loop=true;film.playsInline=true;film.autoplay=true;
film.setAttribute('playsinline','');film.setAttribute('muted','');film.setAttribute('aria-hidden','true');film.poster='look/bg.jpg';film.src='look/bg.mp4';
const shade=document.createElement('div');shade.id='gshade';document.body.prepend(film,shade);
const run=()=>{if(localStorage.getItem('leafly-still')!=='1')film.play().catch(()=>{});else{film.autoplay=false;film.pause()}};run();addEventListener('touchend',run,{passive:true});
if(!document.getElementById('menu'))return;
const dim=document.createElement('div');dim.id='gdim';document.body.append(dim);
const b=document.createElement('button');b.id='gmenu';b.textContent='Menu';document.body.append(b);
const html=document.documentElement;
b.addEventListener('click',e=>{e.stopPropagation();html.classList.toggle('menu-open')});
addEventListener('click',()=>html.classList.remove('menu-open'));
})();
