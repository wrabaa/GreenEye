# Green Eye: Master Plan

Written 7 Dec 2026, updated 22 Dec 2026. New direction for the app itself: see [NEXT_PLAN.md](NEXT_PLAN.md).

## Big picture

Green Eye grows from a tower app into a grow-anything app: every seed Siza owns, every tray, tower, pot or bed, and every reading, all in one place.

- **One rule never bends.** Every number in the app has a named source and a link. No source means "No source yet". Siza's own measurements are typed by Siza, never guessed.
- **How we use this plan.** Top to bottom, one phase at a time. Tick finished tasks and add a line to the status log.

## Photos and measurements (not done yet)

Clear photos in daylight, one subject per photo, label close enough to read.

**Seeds (most important)**

- [ ] One photo of all packets laid out on a table
- [ ] Each packet, front (name, picture)
- [ ] Each packet, back (variety, sowing info, days to harvest, packed or expiry date, lot number)
- [ ] Loose seeds or jars with no packet: one photo each, plus what you think they are

**Lamps**

- [ ] Each lamp: whole lamp, switched on
- [ ] Each lamp: the label (model, watts, voltage)
- [ ] The driver box or plug label, if it has one
- [ ] How it hangs or stands, and its distance from the tray

**Nursery**

- [ ] Seed tray from above, and one hole close-up
- [ ] Any lid or dome
- [ ] Any medium: sponges, rockwool cubes, peat pellets, bags of soil (front and back)

**Towers (one is enough if all are the same)**

- [ ] Whole tower
- [ ] One pocket close-up, with a net cup if available
- [ ] Tank with the lid off
- [ ] Pump label
- [ ] Timer or controller
- [ ] Tower lights and their label

**Nutrients and meters**

- [ ] Every nutrient bottle or bag: front and back label
- [ ] pH up / pH down bottles
- [ ] EC meter and pH meter: model label, and whether they still turn on
- [ ] Electronics from last year: every sensor, ESP32 board, Raspberry Pi, camera, smart plug or switch (label visible)
- [ ] Screenshot of the Apple Home app showing what is still set up

**Places to grow**

- [ ] Each possible spot: room, window, balcony, roof, garden, with its direction if known
- [ ] Any pots, troughs or beds already owned

**Measure (type the numbers, don't guess)**

- [ ] Pockets per tower: count them
- [ ] Tank litres: fill with a bucket of known size and count
- [ ] Tap-water EC: only if the EC meter works

## Goal and setup (Siza's answers, 7 Dec)

The goal is self-reliance: grow enough food to stop buying from outside. Everything grown is eaten at home; no selling for at least 3 years.

| Topic | Answer |
| --- | --- |
| Indoors | Towers |
| Outdoors (balcony) | Pots and soil beds; about 5 x 6 m (30 m²) |
| First plants | No preference; whatever moves fastest toward self-reliance |
| Experience | Last year: 50 lettuces, all came out well in towers, soil and pots. First season, details forgotten, so the app teaches from zero. |
| Time per day | As much as it takes |
| Meters owned | 2 pH monitors (EC reading not confirmed yet) |
| Can buy | RO filter, affordable gear, seeds from nearby shops |
| Seeds | Many packets, never used; use these first, shop only for gaps |

**What this changes in the plan**

- **Calories, not only greens.** Self-reliance needs filling crops too (potatoes, beans, squash) in the balcony pots and beds.
- **Save your own seeds.** F1 (hybrid) packets don't grow true from saved seed. Open-pollinated seeds can be saved every year. The seed bank marks each packet.
- **Two calendars.** Towers indoors can grow all year. The balcony follows the local seasons.
- **Lettuce first.** It worked before, sprouts fast (about 3 days at 20 °C, Oregon State), and rebuilds skills.
- **RO filter: not yet.** Measure tap-water EC first; that number decides.

## The database: what the app records

Six linked lists. A seed packet links to its plant. A batch links a seed to a place. Readings link to a place.

| List | What it holds | Who fills it |
| --- | --- | --- |
| Plants | Each plant type: Arabic name, group, EC, pH, sprouting days, light, water temperature, where it can grow, each value with its source | Claude, from sources only |
| Seed bank | Each packet: plant, variety, brand, photo, packed or expiry date, days to harvest from the packet, how many left | Siza's photos, Claude types, Siza checks |
| Places | Towers, pots, beds, trays: name, type, litres, pockets or size, light, indoor or outdoor | Siza measures |
| Gear | Lamps, pumps, meters, nutrients: model, watts, label photo | Siza's photos |
| Batches | One sowing: seed, how many, date sown, where, sprouted, moved, harvested, notes and photos | Siza, from the app |
| Readings | Per place and date: EC, pH, water temperature, notes | Siza, from the app |

Plants with no sourced data still go into the seed bank. Their fields show "No source yet".

## Phases

**Phase 0: Done (live)**

- [x] Home, Plants (15 plants, sourced EC and pH), Towers (3 towers, shared water target)

**Phase 1: Seed bank**

- [ ] Siza sends the photos
- [ ] Claude lists every packet in a table for Siza to check
- [ ] Sourced data for any new plants, and which can grow in a tower, a pot or soil
- [ ] Seed bank page in the app: packet photo, variety, date, how many left
- [ ] Pick the first plants to sow
- [ ] Mark each packet F1 or open-pollinated
- [ ] List which seeds are filling crops and which are greens
- [ ] Germination test on every packet: 10 seeds on a damp paper towel in a closed bag, count how many sprout
- [ ] Seed shops for the gaps: see [SUPPLIERS.md](SUPPLIERS.md)

**Phase 2: Nursery, first sowing**

- [ ] Choose the tray medium (options explained with sources)
- [ ] Lamp hours per day from the lamp label and the sourced light targets
- [ ] Nursery page: tray, what was sown, date, expected sprouting day, ready-to-move day
- [ ] Sow the first tray and log it

**Phase 3: Places**

- [ ] Enter tower litres and pockets (Siza's numbers)
- [ ] Add pots, beds and other places as their own type
- [ ] Decide which plants go in which tower, keeping EC clashes apart
- [ ] Balcony sowing calendar from sourced data

**Phase 4: Mix**

- [ ] Read the nutrient labels from the photos
- [ ] Calculator per tower: litres, tap-water EC, dose; keep the old engine's maths

**Phase 5: Monitor**

- [ ] Daily log per tower: EC, pH, water temperature, with charts

**Phase 6: Home dashboard**

- [ ] Today's jobs from real data: what to check, what sprouts, what to move or harvest

**Phase 7: Learn**

- [ ] Lessons, troubleshooting, shopping list, reminders, backup and restore

**Phase 8: Final check**

- [ ] Arabic for every note
- [ ] Every number checked against its source

**Phase 9: Automation (after growing works by hand)**

- [ ] List the electronics already owned
- [ ] Lights on and off by schedule (Apple Home, rebuild)
- [ ] Sensors on ESP32: water temperature first, then EC and pH, into Monitor
- [ ] Raspberry Pi as the home hub; cameras for a daily photo of each tower and tray
- [ ] Alerts when a reading goes out of range

## Status log

| Date | Done | Next |
| --- | --- | --- |
| 7 Dec 2026 | Home, Plants and Towers live. Master plan written. | Photos and measurements |
| 22 Dec 2026 | New direction: a general gardening app with a Hydro section, maybe a new name and design. Parked until RISEN V1 is done. | NEXT_PLAN.md |
