// Seed trays: what is shared by the cards (home.html), the first page and one tray (tray.html). His records stay on this phone only.
const R={
  KEY:'leafly-trays',
  blank:n=>({id:'r'+Date.now().toString(36)+n,name:'Tray '+n,cells:'',medium:'',seeds:[],done:{},power:{}}),
  // if what is saved can't be read, keep it (never overwrite it) and say so once, instead of quietly starting empty
  load(){const raw=localStorage.getItem(R.KEY);let a=null;try{a=JSON.parse(raw)}catch{}
    if(!Array.isArray(a)){
      if(raw!=null){try{localStorage.setItem(R.KEY+'-broken',raw)}catch{}
        try{if(!sessionStorage.getItem('leafly-broken-told')){sessionStorage.setItem('leafly-broken-told','1');alert('Your saved trays could not be read. Nothing was deleted: the old data is kept safe. Please ask for help before changing anything.')}}catch{}}
      a=[R.blank(1),R.blank(2)];
      if(raw==null){
        try{const old=JSON.parse(localStorage.getItem('leafly-tray'));if(Array.isArray(old))a[0].seeds=old.map(s=>({id:s.id,n:'',date:s.date,up:''}))}catch{} // what he sowed on the first page before trays existed
        R.save(a)}}
    return a},
  save(a){try{localStorage.setItem(R.KEY,JSON.stringify(a));return true}catch{return false}},
  // follow-up jobs: key, name, every how many days
  JOBS:[['moist','Check the mix is moist',1],['feed','Feed, weak',7]],
  // the feeding job only starts once something has true leaves
  jobs(t){if(!t.seeds.length)return[];return R.JOBS.filter(j=>j[0]!=='feed'||t.seeds.some(s=>s.leaves)).map(([k,name,every])=>T.job(t,[k,name,every,'umn']))},
  // days until it should be up, from the plant's own page
  sprout(page,s){const f=page&&page.facts.find(f=>f[0]==='Sprouts');if(!f||!/\d/.test(f[1]))return null;const n=f[1].match(/\d+/g).map(Number);return[T.add(s.date,n[0]),T.add(s.date,n[n.length-1])]},
  state(page,s){if(s.up)return{say:(s.leaves?'True leaves since '+T.nice(s.leaves):'Up since '+T.nice(s.up)),look:false};const d=R.sprout(page,s);if(!d)return{say:'Sown '+T.nice(s.date)+' · sprout days: no source yet',look:false};
    return T.until(d[0])<=0?{say:'Should be up. Look at it',look:true}:{say:'Sprouts about '+T.nice(d[0])+(d[0]!==d[1]?' to '+T.nice(d[1]):''),look:false}}
};
