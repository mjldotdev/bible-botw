import fs from 'node:fs';
import path from 'node:path';
import * as topojson from 'topojson-client';

const countriesWorld = JSON.parse(fs.readFileSync(path.resolve('node_modules/world-atlas/countries-50m.json'), 'utf8'));
const landWorld = JSON.parse(fs.readFileSync(path.resolve('node_modules/world-atlas/land-50m.json'), 'utf8'));

const countries = topojson.feature(countriesWorld, countriesWorld.objects.countries);
const land = topojson.feature(landWorld, landWorld.objects.land);

const MIN_LON = 4;
const MAX_LON = 60;
const MIN_LAT = 20;
const MAX_LAT = 47;

const EXCLUDE_NAMES = new Set(['Russia', 'France', 'Kazakhstan', 'Algeria', 'Chad', 'Niger', 'Sudan', 'Uzbekistan', 'Turkmenistan', 'Oman']);

function ringIntersectsBox(ring) {
  for (const [lon, lat] of ring) {
    if (lon >= MIN_LON && lon <= MAX_LON && lat >= MIN_LAT && lat <= MAX_LAT) {
      return true;
    }
  }
  return false;
}

function roundCoords(ring) {
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const lon = Math.round(ring[i][0] * 1000) / 1000;
    const lat = Math.round(ring[i][1] * 1000) / 1000;
    if (out.length === 0 || out[out.length - 1][0] !== lon || out[out.length - 1][1] !== lat) {
      out.push([lon, lat]);
    }
  }
  return out;
}

// 1. Pure borderless coastlines for the Ancient Biblical Map (zero modern political borders!)
const landPolygons = [];
const landFeatures = land.type === 'FeatureCollection' ? land.features : [land];
for (const feature of landFeatures) {
  const geom = feature.geometry;
  if (!geom) continue;
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  for (const poly of polys) {
    if (poly.length && ringIntersectsBox(poly[0])) {
      landPolygons.push(poly.map(roundCoords));
    }
  }
}

// 2. Modern political countries for the Modern Map Overlay
const filteredCountries = [];
for (const feature of countries.features) {
  const name = feature.properties?.name ?? 'Unknown';
  const geom = feature.geometry;
  if (!geom) continue;
  const polygons = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  const keptPolys = [];
  for (const poly of polygons) {
    if (poly.length && ringIntersectsBox(poly[0])) {
      keptPolys.push(poly.map(roundCoords));
    }
  }
  if (keptPolys.length > 0) {
    let sumLon = 0;
    let sumLat = 0;
    let count = 0;
    for (const poly of keptPolys) {
      for (const [lon, lat] of poly[0]) {
        if (lon >= 8 && lon <= 56 && lat >= 23 && lat <= 44) {
          sumLon += lon;
          sumLat += lat;
          count++;
        }
      }
    }
    const labelPoint = count > 0 ? [Math.round((sumLon / count) * 100) / 100, Math.round((sumLat / count) * 100) / 100] : null;
    filteredCountries.push({
      id: String(feature.id ?? name.toLowerCase().replace(/\s+/g, '-')),
      name,
      showModernLabel: !EXCLUDE_NAMES.has(name),
      labelPoint,
      polygons: keptPolys,
    });
  }
}

const outPath = path.resolve('src/data/biblicalWorldGeo.json');
fs.writeFileSync(outPath, JSON.stringify({ land: landPolygons, countries: filteredCountries }));
console.log(`Generated ${outPath}: ${landPolygons.length} borderless land polygons + ${filteredCountries.length} modern countries (${Math.round(fs.statSync(outPath).size / 1024)} KB)`);
