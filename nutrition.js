// The Nutrition page: pick the bucket and the stage, weigh the list. Grams = grams per litre x litres.
(()=>{
const view=views[PAGES.findIndex(p=>p[0]==='Nutrition')];view.classList.add('scroll');view.querySelector('p').remove();
const css=document.createElement('style');css.textContent=`
#nu{text-align:left;padding:12px 0 160px;color:var(--g6);font:300 16px/1.4 Tight,system-ui,sans-serif}
#nu h2{margin:22px 4px 8px;font-weight:300;font-size:21px}
#nu .card{padding:4px 14px}
#nu button,#nu input{font:inherit;color:inherit;border:0}
.seg{display:flex;gap:8px;margin-top:8px}
.seg button,.seg input{flex:1;min-width:0;min-height:48px;border-radius:24px;background:rgba(218,241,222,.09);text-align:center;padding:0 4px}
#nu .seg [aria-pressed=true],#nu .seg input.on{background:var(--g6);color:#051F20}
#nu input{-webkit-user-select:text;user-select:text;outline:0;font-size:16px}
#nu .seg input::placeholder{color:#8EB69B}
#nu .w{display:grid;grid-template-columns:26px 1fr auto;gap:10px;align-items:center;width:100%;min-height:64px;padding:8px 0;background:none;text-align:left}
#nu .w+.w,.nr+.nr{border-top:1px solid rgba(218,241,222,.12)}
#nu .w>span{justify-self:stretch;text-align:left;margin:0;padding:0}
.w i{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #8EB69B}
.w[aria-pressed=true] i{background:#8EB69B}.w[aria-pressed=true]>span,.w[aria-pressed=true] b{opacity:.45}
.w small,.nr small{display:block;font-size:13px;color:#A9C9B2}
.w b{font-weight:300;font-size:25px;white-space:nowrap}.w b em{font-style:normal;font-size:14px;color:#8EB69B;margin-left:3px}
.nr{padding:10px 0}.nr u{text-decoration:none;color:#E9B44C}
.goal{display:flex;gap:8px;margin-top:10px}.goal div{flex:1;text-align:center;padding:10px;border-radius:24px;background:rgba(218,241,222,.09)}
.goal small{display:block;font-size:12px;color:#A9C9B2}.goal b{font-weight:300;font-size:22px}
#nu table{width:100%;border-collapse:collapse;font-size:14px}#nu td,#nu th{font-weight:300;text-align:right;padding:5px 0;border-top:1px solid rgba(218,241,222,.1)}#nu td:first-child,#nu th:first-child{text-align:left}
#nu .nr small[dir=rtl]{text-align:left;font-size:15px}#nu .seg a{flex:1;min-height:48px;display:grid;place-items:center;border-radius:24px;background:var(--g6);color:#051F20;text-decoration:none}
#nu .src{margin:18px 4px 0;font-size:13px;color:#A9C9B2;line-height:1.7}#nu .src a{color:var(--g6)}`;
document.head.append(css);
const MICRO=[['Boric acid','Boron (B)',23],['Manganese sulfate, 1 water','Manganese (Mn)',16],['Zinc sulfate, 7 water','Zinc (Zn)',4.5],['Copper sulfate, 5 water','Copper (Cu)',2],['Sodium molybdate, 2 water','Molybdenum (Mo)',1.3]];
let s={l:20,st:1,done:[]};try{s={...s,...JSON.parse(localStorage.getItem('leafly-mix'))}}catch{}
const keep=()=>{try{localStorage.setItem('leafly-mix',JSON.stringify(s))}catch{}};
// scales read 0.1 g; iron is tiny and needs 0.01 g
const fmt=(x,d)=>String(+x.toFixed(d));
const row=(a,b)=>`<div class="nr"><u>${a}</u> ${b}</div>`;
view.insertAdjacentHTML('beforeend','<div id="nu"></div>');const box=view.lastElementChild;
box.innerHTML=`<h2>Tank volume</h2><div class="seg" id="nuL">${[20,30].map(l=>`<button data-l="${l}">${l} L</button>`).join('')}<input id="nuO" type="number" inputmode="decimal" min="1" max="1000" placeholder="Other L" aria-label="Other size in litres"></div>
<h2>Growth stage</h2><div class="seg" id="nuS">${STAGES.map((n,i)=>`<button data-st="${i}">${n}</button>`).join('')}</div><div id="nuMix"></div>
<h2>Mixing procedure</h2><div class="card">${[['1','Fill the bucket with most of the water.'],['2','Dissolve each salt alone, in its own cup of water.'],['3','Pour them in one by one, in the order of the list. Stir each time.'],['4','Never put two salts together dry or in one cup.'],['5','Top up to the full litres. Check EC, then pH.']].map(([a,b])=>row(a,b)).join('')}</div>
<h2>Shopping list</h2><p class="src">Show this to the shop. The macronutrient amounts make about 100 tanks of 20 L at the Veg stage (fewer at Fruit).</p><div id="nuBuy"></div>
<h2>Important</h2><div class="card">${[['Water.','These grams are for very clean water (RO). Tap or well water already holds minerals: measure its EC first.'],['Scale.','Iron needs a scale that reads 0.01 g.'],['Bags.','Compare the label with the shopping list. Another grade changes the grams.'],['Safety.','Gloves. Spoons used for nothing else. Jars closed, named, away from food.']].map(([a,b])=>row(a,b)).join('')}</div>
<h2>Monitoring and deficiencies</h2><div class="card">${[['Water went down?','Read EC first. EC high: add water only. EC low: add some feed.'],['Yellow between veins,','old leaves: often magnesium.'],['Yellow between veins,','new leaves: often iron. Look at pH.'],['Brown edges on new leaves','or black fruit bottom: often calcium.'],['Pale and small,','whole plant: often nitrogen.']].map(([a,b])=>row(a,b)).join('')}</div>
<h2>Micronutrient solution</h2><div class="card">${MICRO.map(([a,b,g])=>`<div class="nr">${a}: ${g} g<small>${b}</small></div>`).join('')}<div class="nr"><small>Dissolve in water and fill to 1 litre. Keep in a dark, closed, named bottle. It is for many buckets. Boric acid: gloves, no dust.</small></div></div>
<p class="src">Recipe: your own calculator. Leaf signs: <a href="https://extension.psu.edu/hydroponics-systems-and-principles-of-plant-nutrition-essential-nutrients-function-deficiency-and-excess" target="_blank" rel="noopener">Penn State Extension</a>.</p>`;
// What to say in the shop: [name, Arabic, the numbers on the bag, how much, if they only have something else]
const BUY=[['Macronutrients',[
 ['Calcium nitrate, greenhouse grade','نيترات الكالسيوم','15.5-0-0, with 19% Ca (26% CaO). CAS 15245-12-2','2 kg','Not "tetrahydrate" 11.9-0-0: other grams.'],
 ['Potassium nitrate, water soluble','نيترات البوتاسيوم','13-0-46 (13-0-44 is fine). KNO3, CAS 7757-79-1','500 g',''],
 ['Magnesium sulfate heptahydrate (Epsom)','سلفات المغنيسيوم','16% MgO (about 10% Mg). MgSO4·7H2O, CAS 10034-99-8','1 kg','Not "anhydrous": other grams.'],
 ['Potassium sulfate, water soluble','سلفات البوتاسيوم','0-0-50 (up to 0-0-53). K2SO4, CAS 7778-80-5','500 g',''],
 ['MKP, monopotassium phosphate','فوسفات أحادي البوتاسيوم','0-52-34. KH2PO4, CAS 7778-77-0','500 g','']]],
 ['Micronutrients',[
 ['Iron chelate Fe-EDTA','حديد مخلبي EDTA','13% Fe. CAS 15708-41-5','100 g','Another %: the grams change.'],
 ['Boric acid','حمض البوريك','17% B. H3BO3, CAS 10043-35-3','100 g','Not borax.'],
 ['Manganese sulfate monohydrate','سلفات المنغنيز','about 32% Mn. MnSO4·H2O, CAS 10034-96-5','100 g','Tetrahydrate (24.6% Mn): use 21 g, not 16.'],
 ['Zinc sulfate heptahydrate','سلفات الزنك','about 22% Zn. ZnSO4·7H2O, CAS 7446-20-0','100 g','Monohydrate (35.5% Zn): use 2.9 g, not 4.5.'],
 ['Copper sulfate pentahydrate','سلفات النحاس','25% Cu. CuSO4·5H2O, CAS 7758-99-8','100 g',''],
 ['Sodium molybdate dihydrate','موليبدات الصوديوم','39% Mo. Na2MoO4·2H2O, CAS 10102-40-6','the smallest','']]]];
const list='Hello, I need these for hydroponics, water soluble:\n'+BUY.map(([t,a])=>a.map(([n,ar,g,q])=>`- ${n} / ${ar}: ${g}. ${q==='the smallest'?'Smallest pack':q}`).join('\n')).join('\n')+'\nIf you have another grade or form, please show me the label. Thank you.';
box.querySelector('#nuBuy').innerHTML=BUY.map(([t,a])=>`<h2>${t}</h2><div class="card">${a.map(([n,ar,g,q,no])=>`<div class="nr">${n} <u style="white-space:nowrap">· ${q}</u><small dir="rtl" lang="ar">${ar}</small><small>${g}</small>${no?`<small>${no}</small>`:''}</div>`).join('')}</div>`).join('')
 +`<div class="seg"><a href="https://wa.me/?text=${encodeURIComponent(list)}" target="_blank" rel="noopener">Send the list</a><button id="nuCopy">Copy the list</button></div>`;
box.querySelector('#nuCopy').addEventListener('click',e=>{const b=e.currentTarget;Promise.resolve(navigator.clipboard?.writeText(list)??Promise.reject()).then(()=>b.textContent='Copied ✓',()=>b.textContent='Could not copy')});
const other=box.querySelector('#nuO');if(s.l!==20&&s.l!==30)other.value=s.l;
function draw(){
  for(const b of box.querySelectorAll('[data-l]'))b.setAttribute('aria-pressed',+b.dataset.l===s.l);
  other.classList.toggle('on',s.l!==20&&s.l!==30);
  for(const b of box.querySelectorAll('[data-st]'))b.setAttribute('aria-pressed',+b.dataset.st===s.st);
  box.querySelector('#nuMix').innerHTML=`<div class="goal"><div><small>Target EC</small><b>${EC[s.st]}</b></div><div><small>Target pH</small><b>5.8–6.2</b></div></div>
  <h2>Formula for ${fmt(s.l,1)} L</h2><div class="card">${SALTS.map(([n,w,g,u],i)=>`<button class="w" data-i="${i}" aria-pressed="${s.done.includes(i)}"><i></i><span>${n}<small>${w}</small></span><b>${fmt(g[s.st]*s.l,i===6?2:1)}<em>${u||'g'}</em></b></button>`).join('')}</div><div class="seg"><button id="nuDone">Done</button></div>`}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id==='nuDone'){s.done=[]}else if(d.l){s.l=+d.l;other.value='';s.done=[]}else if(d.st){s.st=+d.st;s.done=[]}else if(d.i){const i=+d.i;s.done=s.done.includes(i)?s.done.filter(x=>x!==i):[...s.done,i]}else return;
  keep();draw()});
other.addEventListener('input',()=>{const v=parseFloat(other.value);if(v>0&&v<=1000){s.l=v;s.done=[];keep();draw()}});
view.addEventListener('scroll',top_,{passive:true});
draw();
})();
