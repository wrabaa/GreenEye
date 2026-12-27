// His recipe, shared by the Nutrition page (nutrition.js) and each tower (tower.html).
const STAGES=['Seedling','Leaves','Veg','Fruit'],EC=['0.6–0.8','1.2–1.6','1.8–2.2','2.2–2.8'];
// his recipe, grams per litre of water (micro mix in mL)
const SALTS=[
 ['Magnesium sulfate','Epsom salt · Magnesium (Mg), Sulfur (S)',[.23,.46,.51,.51]],
 ['Potassium sulfate','Potassium (K), Sulfur (S)',[.09,.18,.22,.24]],
 ['Monopotassium phosphate','MKP · Phosphorus (P), Potassium (K)',[.09,.18,.22,.22]],
 ['Micronutrient solution','Boron, Mn, Zn, Cu, Mo · prepared below',[.05,.10,.10,.10],'mL'],
 ['Potassium nitrate','Nitrogen (N), Potassium (K)',[.06,.12,.23,.41]],
 ['Calcium nitrate','15.5-0-0 · Nitrogen (N), Calcium (Ca). Add slowly',[.40,.80,1.00,1.12]],
 ['Iron chelate 13%','Fe-EDTA · Iron (Fe)',[.012,.025,.028,.030]]];
// about what EC each feed gives in very clean water (calculated from the grams)
const GIVES=[.79,1.59,2,2.32];
// shared by tower.html and tray.html: a plant's short name and small picture. byId must be filled in (by that page) before these are called.
const name=id=>(byId[id]?.en||id).split(' (')[0];
const img=id=>byId[id]?.i?`<img src="images/plants/small/${id}.webp" alt="">`:'<span></span>';
