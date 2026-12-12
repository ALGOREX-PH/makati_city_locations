'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const pkg = require('..');
const { Makati_City_Barangays, Makati_City_streets } = pkg;

const EXPECTED_BARANGAYS = [
  'Bangkal',
  'Bel-Air',
  'Carmona',
  'Dasmariñas',
  'Forbes Park',
  'Guadalupe Nuevo',
  'Guadalupe Viejo',
  'Kasilawan',
  'La Paz',
  'Magallanes',
  'Olympia',
  'Palanan',
  'Pinagkaisahan',
  'Pio Del Pilar',
  'Poblacion',
  'San Antonio',
  'San Isidro',
  'San Lorenzo',
  'Santa Cruz',
  'Singkamas',
  'Tejeros',
  'Urdaneta',
  'Valenzuela',
];

const TRANSFERRED_EMBO_BARANGAYS = [
  'Cembo',
  'Comembo',
  'East Rembo',
  'Pembo',
  'Pitogo',
  'Post Proper Northside',
  'Post Proper Southside',
  'Rizal',
  'South Cembo',
  'West Rembo',
];

test('package exports expected datasets', () => {
  assert.ok(Array.isArray(Makati_City_Barangays));
  assert.ok(Array.isArray(Makati_City_streets));
});

test('supports ESM named imports', async () => {
  const mod = await import('../index.js');
  assert.equal(mod.Makati_City_Barangays.length, 23);
  assert.ok(mod.Makati_City_streets.length > 0);
});

test('contains the 23 official Makati City barangays without EMBO barangays', () => {
  const names = Makati_City_Barangays.map((b) => b.Barangay);
  assert.deepEqual(names, EXPECTED_BARANGAYS);

  for (const embo of TRANSFERRED_EMBO_BARANGAYS) {
    assert.equal(names.includes(embo), false, `Unexpected EMBO barangay: ${embo}`);
  }
});

test('all barangay records have valid schema, UTF-8 encoding, and 2024 census totals', () => {
  let totalPopulation = 0;

  for (const b of Makati_City_Barangays) {
    assert.equal(typeof b.Barangay, 'string');
    assert.equal(b.Barangay.includes('Ã'), false, `Mojibake detected in ${b.Barangay}`);
    assert.match(b.population, /^\d{1,3}(,\d{3})*$/);
    const pop = Number(b.population.replace(/,/g, ''));
    assert.ok(Number.isInteger(pop) && pop > 0);
    totalPopulation += pop;

    assert.ok(Number.isInteger(b.zip_code) && b.zip_code >= 1200 && b.zip_code <= 1235);
    assert.ok(typeof b.Area === 'number' && b.Area > 0);
    assert.ok(Number.isInteger(b.Population_Density) && b.Population_Density > 0);
    assert.ok(typeof b.Annual_Population_Change === 'number' && Number.isFinite(b.Annual_Population_Change));
  }

  assert.equal(totalPopulation, 309770);
});

test('streets dataset is clean, unique, and contains core Makati thoroughfares', () => {
  const names = Makati_City_streets.map((s) => s.makati_city_street_names);
  assert.ok(names.length > 600);
  assert.equal(new Set(names).size, names.length, 'Duplicate street names found');

  for (const name of names) {
    assert.equal(typeof name, 'string');
    assert.equal(name.trim(), name);
    assert.ok(name.length >= 3);
    assert.equal(name.includes('Ã'), false, `Mojibake detected in ${name}`);
    assert.equal(/\((?:Inc|East|west|Camp)/i.test(name), false, `Scraping artifact found: ${name}`);
  }

  for (const expected of [
    'Ayala Avenue',
    'Paseo de Roxas',
    'Makati Avenue',
    'Senator Gil J. Puyat Avenue',
    'EDSA',
    'Kalayaan Avenue',
  ]) {
    assert.ok(names.includes(expected), `Missing major street: ${expected}`);
  }

  for (const taguigEntry of ['32nd Street', '10th Ave', 'Cembo', 'Pembo', 'Fort Bonifacio (Camp)']) {
    assert.equal(names.includes(taguigEntry), false, `Unexpected Taguig entry: ${taguigEntry}`);
  }
});

test('TypeScript declarations align with index.js exports', () => {
  const dts = fs.readFileSync(path.join(__dirname, '..', 'index.d.ts'), 'utf8');
  for (const key of Object.keys(pkg)) {
    assert.ok(dts.includes(key), `Missing declaration for ${key}`);
  }
});
