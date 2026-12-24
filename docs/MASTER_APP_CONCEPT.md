# Green Eye: Master App Concept

Given by Siza on 24 Dec 2026, to add to the app or fine tune it. **This is the newest description of the app.** Where an older note disagrees (NEXT_PLAN, PROJECT_MASTER_BRIEF), this one leads. Nothing here is built yet.

## Part 1: Siza's concept (his text)

### Vision

Green Eye is a comprehensive gardening reference and personal growing-management app.
It is not a gardening course or tutorial. It is a practical companion answering:
What, when, where, why and how, including all the small details.

### 1. Gardening Methods

A complete reference covering:

- Traditional soil gardening
- Hydroponics
- Growing towers and vertical systems
- Containers and raised beds
- Indoor and outdoor gardening

Each method includes equipment, materials, procedures, measurements, maintenance and troubleshooting.

### 2. Plant Encyclopedia

Two existing PDF seed catalogues from a local seed supplier will provide the initial plant inventory.
Every listed plant gets its own detailed profile, including:

- Plant images and identification
- Common and scientific names
- Planting season and location
- Sunlight requirements and temperature
- Soil type, growing medium and pH
- Hydroponic and tower suitability
- Planting depth and spacing
- Germination time
- Water requirements
- Nutrient requirements and feeding schedule
- EC and pH targets where applicable
- Growth stages and expected duration
- Pruning, pollination and harvesting
- Pests, diseases and troubleshooting

Users can select any plant and access its complete growing reference.

### 3. My Towers: Personal Growing Dashboard

A dedicated section to manage the user's own growing towers.
Users can create multiple towers and record:

- Tower name and configuration
- Plant and growing position
- Planting date
- Growing medium
- Reservoir capacity
- Water and nutrient information
- pH readings
- EC readings
- Nutrient brand, type and quantities
- Water additions and changes
- Growth observations
- Photos and progress
- Harvest dates and quantities

### 4. Encyclopedia and Tower Integration

When a user selects a plant from the encyclopedia and adds it to a tower, Green Eye automatically brings in the plant's recommended growing requirements.
The user can compare actual readings with recommended targets.
Each planting should have its own record and timeline, from seed to harvest.

### 5. Visual Identity and Animation

The app should feel alive, natural, calm and premium.
A small seed gradually develops roots, sprouts and leaves. Subtle plant growth animations can become part of the app's identity and user experience.

### Core Principle

Green Eye is both:

1. A comprehensive gardening knowledge reference.
2. A practical personal system for managing real growing activities.

It should be expandable, detailed and useful to beginners and experienced gardeners alike.

**Important:** The two seed catalogues are the starting source for the plant database. Their contents must be extracted and represented accurately, with additional growing information researched and clearly distinguished from supplier information.

## Part 2: Claude's notes (proposed, not agreed)

**What changes from the older notes**

- "Learn" with lessons becomes a reference: Methods and Plants. No course.
- The name in this text is Green Eye. The other name ideas stay on file until Siza says it is final.

**Fits what was already decided**

- Every value keeps its source and link, else "No source yet". Supplier facts and researched facts get different labels.
- The catalogues say which seeds can be bought. They hold no pH or EC in their text. Those come from universities and similar sources.
- Food plants first, flowers last. Siza makes his own pictures.

**To solve when building**

1. **One tank, many plants.** A tower has one tank, so mixed plants share one EC and pH. The app should show the range that suits all of them and warn when two plants clash.
2. **Sources that disagree.** A plant can have more than one target. Show them all, do not average.
3. **Photos and logs live on the phone.** They need roomy storage and a backup file, or a lost phone loses the whole history.
4. **Animation.** The seed can grow with the real planting: seed on sowing day, then sprout, leaves and harvest as Siza logs each stage. It should stay light and respect the phone's "reduce motion" setting.

**Proposed order, one page at a time**

1. [ ] Page map and the new design (Siza sends the design)
2. [ ] Plants list and the lettuce page as the mold
3. [ ] My Towers, with plants added from the list
4. [ ] Planting record: timeline from seed to harvest, readings against targets
5. [ ] Methods reference
6. [ ] The growing seed animation

## Where the old app is

The app was reset on 24 Dec 2026 (cache v44): only the opening picture and icon are live. The earlier pages, the sourced data (`data/`), the 15 plant photos and the page photos are safe in git history, in commit `68135e1` (just before the reset). To bring something back:

`git checkout 68135e1 -- data img/plants`
