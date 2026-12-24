# Next plan: the new gardening app

> Newer (24 Dec 2026): [MASTER_APP_CONCEPT.md](MASTER_APP_CONCEPT.md) leads where the two disagree.

Saved 22 Dec 2026. **Status: PARKED. Starts after RISEN V1 is done (Siza's decision).** The current Green Eye app stays live as it is.

## Decided by Siza

- A very detailed, visual, comprehensive general gardening app: Learn, Grow, Manage.
- Hydroponics gets its own section. The rest is general.
- Name, design and everything else may change. Plan it first, then build one page at a time as usual.
- The brief can be trimmed or added to.
- The two seed shops in SUPPLIERS.md are for buying seeds, not education sources.

## Proposed by Claude, not yet agreed

**Menu, 5 tabs**

| Tab | Inside |
| --- | --- |
| Home | Today's jobs from everything growing |
| Learn | All plants, lessons on soil, water, seeds, pests, compost |
| Grow | Seed bank, nursery, sowing calendar |
| Garden | Pots, beds, balcony, harvest log |
| Hydro | Towers, Mix, EC/pH monitor, water temperature, hydro lessons, sensors later |

- One page per plant. Soil and pots first, hydro numbers in their own block linked to the towers.
- Seeds and nursery are shared; the seedling's destination is chosen later.

**Carry over:** sourced data for 15 plants, plant photos if they suit, nutrient mixing maths, English + Arabic, offline use, "no source, no number".

**Leave out for now:** professional growers, accounts and server, AI diagnosis, medicinal claims.

**Add to the brief:** seed bank, germination tests, seed saving, filling crops (potatoes, beans, squash), Lebanon sowing calendar (coast and mountains), ESP32 sensors later.

**The 24 domains in 3 waves**

1. Botany, vegetables, herbs, soil, media, containers, hydroponics, water, nutrition, propagation, climate, calendars
2. Fruits, pests, diseases, garden planning, harvest, compost
3. Flowers, indoor plants, trees, landscaping, greenhouses, sustainable growing

**Code:** a new repo under wrabaa, created empty by Siza once the name is chosen, then attached to the chat.

**Time estimate:** about one month from the start for a solid version with 15 plants. The full brief keeps growing after that.

## Name: still open

- Claude's pick: **Bustan** (بستان). A quick search found no gardening app with exactly this name; close ones are Bostani (Saudi plant shop app) and Al Bustani (groceries).
- Siza suggested Bloom. Claude advises against it: many plant apps already use it, and it says flowers, not food.
- Other ideas: Bizra (بذرة, close names in use), Mawsam (موسم), Jana (جنى), Ghars (غرس); the last three not checked.
- No trademark check done on any name.

## When we restart, in order

1. [ ] Choose the name
2. [ ] Three design looks for the same home screen; Siza picks or mixes
3. [ ] Page map: every page on one sheet, approved by Siza
4. [ ] Build page by page. First the menu, then the full lettuce page as the mold for all plants, then seed bank and nursery

## Needed from Siza

- [ ] The rest of the brief: it stops in section 8 at "Plant taxonomy and relationships"
- [ ] Is the app only for him, free for everyone, or to sell? (Selling means checking every source and photo license from day one.)
- [ ] The photos and measurements in MASTER_PLAN.md
