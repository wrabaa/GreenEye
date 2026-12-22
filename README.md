# Green Eye Project

Hydroponic nutrient calculator by Wassim Rabaa. A two-part (A/B) individual-salt formula based on Hoagland, tuned for four feed columns: Seedling, Leafy, Herbs / Veg and Fruiting.

## Files
- `index.html`: the app (Home, Nutrients, Monitor, Library tabs; splash on open)
- `sw.js`: offline cache. **Bump `VERSION` whenever any file changes**, so phones pick up the update.
- `manifest.json`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`: install-to-home-screen files
- `fonts/`: self-hosted fonts (SIL OFL, see `fonts/OFL.txt`), so the app works with no internet
- `img/`, `splash.jpg`, `logo.png`: compressed photos and backgrounds (all cached for offline)
- `Hydroponic_MASTER_Feed_Chart.xlsx`: the master recipe. Its rates are the same ones used in the app.

## How the app decides the feed
- **Crop Stage** (Nutrients tab) picks the feed column.
- **Germination date**: before day 14 the app uses the Seedling column. After that it switches back to the crop you picked. Plant age never changes the crop type, so a 6-week lettuce stays on Leafy.
- Fruiting crops (tomato, pepper, cucumber): use Herbs / Veg until the first flowers, then Fruiting.

## Log grading
- **EC** is graded against the crop's band at the moment you save the reading.
- **pH** is graded against 5.8–6.2.
- Grades: green inside the band, amber within ±0.3 of it, red beyond that. The worse of the EC and pH grades sets the row colour.

## Project notes

Plans, brief and seed shops: [docs/](docs/README.md)
