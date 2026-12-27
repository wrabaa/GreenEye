// The light calculator (27 Dec), for lamps.html. The price of 1 kWh is shared with the towers and trays.
window.Lamps=(()=>{
const css=document.createElement('style');css.textContent=`
.lc{width:100%;max-width:402px;border-radius:28px;padding:12px;box-sizing:border-box;color:#DAF1DE;font:300 16px/1.35 Tight,system-ui,sans-serif}
.lc *{box-sizing:border-box}
.lc .in{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
.lc label{grid-column:span 2;min-width:0;font-size:12px;color:#A9C9B2;text-align:center}.lc label.half{grid-column:span 3}
.lc input{display:block;width:100%;height:44px;margin:3px 0 0;padding:0;border:0;border-radius:16px;background:linear-gradient(rgba(0,4,4,.78),rgba(0,12,12,.5));box-shadow:inset 0 5px 10px rgba(0,0,0,.85),inset 0 1px 3px rgba(0,0,0,.9),inset 0 -1px 1px rgba(218,241,222,.22),0 1px 0 rgba(218,241,222,.2);color:#DAF1DE;font:inherit;font-size:19px;text-align:center;-webkit-appearance:none;appearance:textfield}
.lc input::-webkit-outer-spin-button,.lc input::-webkit-inner-spin-button{-webkit-appearance:none}
.lc .out{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.lc .out div{border-radius:20px;text-align:center;padding:9px 4px}
.lc .out small{display:block;font-size:12px;color:#A9C9B2}.lc .out b{font-weight:300;font-size:25px;font-variant-numeric:tabular-nums}
.lc .lcdone{display:block;width:100%;height:48px;margin-top:10px;border-radius:24px;font:inherit;color:inherit}`;
document.head.append(css);
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const money=x=>x<1?+(x*100).toFixed(1)+' cents':'$'+x.toFixed(2);
const field=(k,label,more,half)=>`<label${half?' class="half"':''}>${label}<input data-k="${k}" type="number" ${more} min="0"></label>`;
const out=(k,label)=>`<div><small>${label}</small><b data-o="${k}"></b></div>`;
function mount(el){
  el.innerHTML='<div class="in">'+field('n','Lamps','inputmode="numeric"')+field('w','Watts each','inputmode="decimal"')+field('h','Hours a day','inputmode="decimal" max="24"')
    +field('p','Price of 1 kWh, $','inputmode="decimal" step="0.01"',true)+field('v','Volts','inputmode="numeric"',true)+'</div>'
    +'<div class="out">'+out('a','Amps')+out('c1','One hour')+out('c2','One day')+out('c3','30 days')+'</div><button class="lcdone">Done</button>';
  const $=k=>el.querySelector(`[data-k="${k}"]`);
  let saved={};try{saved=JSON.parse(get('leafly-lamps'))||{}}catch{}
  const start={n:10,w:30,h:14,v:220},price=parseFloat(get('leafly-kwh'));
  for(const k in start)$(k).value=saved[k]??start[k];
  $('p').value=(price>=0?price:.6).toFixed(2);
  const calc=()=>{const x=k=>{const v=parseFloat($(k).value);return v>=0?v:NaN},n=x('n'),w=x('w'),v=x('v'),p=x('p'),h=x('h')<=24?x('h'):NaN,W=n*w,hour=W/1000*p;
    const show=(k,val,text)=>el.querySelector(`[data-o="${k}"]`).textContent=Number.isFinite(val)?text(val):'–';
    show('a',W/v,a=>a.toFixed(1)+' A');show('c1',hour,money);show('c2',hour*h,money);show('c3',hour*h*30,money)};
  el.oninput=e=>{const k=e.target.dataset.k,val=e.target.value;
    if(k==='p'){if(parseFloat(val)>=0)put('leafly-kwh',parseFloat(val))}else if(k in start){saved[k]=val;put('leafly-lamps',JSON.stringify(saved))}calc()};
  el.onfocusin=e=>{if(e.target.matches('input'))setTimeout(()=>e.target.select(),0)};
  calc()}
return{mount}})();
