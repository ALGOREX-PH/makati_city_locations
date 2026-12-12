# Makati City Locations

This npm package contains barangay details and street names within Makati City, Metro Manila, Philippines.

## What's Updated (2024 Census & Post-EMBO Boundaries)

- **23 Official Barangays:** Reflects the transfer of the 10 EMBO barangays (`Cembo`, `Comembo`, `East Rembo`, `Pembo`, `Pitogo`, `Post Proper Northside`, `Post Proper Southside`, `Rizal`, `South Cembo`, `West Rembo`) to Taguig City following the Supreme Court's final ruling (G.R. No. 235316).
- **2024 Philippine Census Data:** Updated population, area (km²), population density (/km²), and annual population change (2020–2024) from the Philippine Statistics Authority (PSA) July 1, 2024 Census.
- **UTF-8 & Street Cleanup:** Fixed encoding (`Dasmariñas`) and refreshed `makati_streets.json` with 675 deduplicated streets within Makati City's current boundary from OpenStreetMap (removing scraping artifacts and Taguig/EMBO streets).

## Data Sources

- https://www.citypopulation.de/en/philippines/makati/ (PSA 2024-07-01 Census)
- https://makati.com.ph/000001a/000001a/makati+cbd/makati/makati+links/makati+city+zip+code.html (Makati City ZIP Codes)
- https://www.openstreetmap.org/relation/103716 (Makati City boundary & streets, © OpenStreetMap contributors)

## Installation

```bash
npm install makati_city_locations
```

## Usage

CommonJS:

```js
const {
  Makati_City_Barangays,
  Makati_City_streets,
} = require('makati_city_locations');

console.log(Makati_City_Barangays.length); // 23
console.log(Makati_City_streets.length);   // 675
```

ES Modules / TypeScript:

```ts
import {
  Makati_City_Barangays,
  Makati_City_streets,
} from 'makati_city_locations';
```

### Data Shape

Each entry in `Makati_City_Barangays`:

```json
{
  "Barangay": "Bangkal",
  "population": "18,013",
  "zip_code": 1233,
  "Area": 0.8945,
  "Population_Density": 20137,
  "Annual_Population_Change": 0.59
}
```

Each entry in `Makati_City_streets`:

```json
{
  "makati_city_street_names": "Ayala Avenue"
}
```

## Links

- https://www.npmjs.com/package/makati_city_locations
- https://github.com/ALGOREX-PH/makati_city_locations
