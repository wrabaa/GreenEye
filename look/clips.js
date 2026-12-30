// Which clip goes on which page (30 Dec). Each page shuffles among the clips that fit it. A new one each time the app opens.
const CLIP_POOL={home:['home','earthworm','harvest'],trays:['seed-tray','search','earthworm','home'],
  towers:['my-towers','plants','harvest','methods'],nutrition:['nutrient','ph','methods']};
function pickClip(page){
  let now={},last={};
  try{now=JSON.parse(sessionStorage.getItem('leafly-pick'))||{}}catch{}
  if(now[page])return now[page];
  try{last=JSON.parse(localStorage.getItem('leafly-lastpick'))||{}}catch{}
  const used=Object.values(now),pool=CLIP_POOL[page];
  let c=pool.filter(n=>n!==last[page]&&!used.includes(n));if(!c.length)c=pool;
  const clip=c[Math.floor(Math.random()*c.length)];
  try{sessionStorage.setItem('leafly-pick',JSON.stringify({...now,[page]:clip}));localStorage.setItem('leafly-lastpick',JSON.stringify({...last,[page]:clip}))}catch{}
  return clip;
}
