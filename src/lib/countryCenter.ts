import type { GeoFeature } from '../types';

export function getFeatureCenter(feature: GeoFeature): { lon: number; lat: number } | null {
  const { geometry } = feature;
  let points: number[][] = [];

  if (geometry.type === 'Polygon') {
    points = geometry.coordinates[0];
  } else if (geometry.type === 'MultiPolygon') {
    let maxLen = 0;
    let best: number[][] = [];
    for (const poly of geometry.coordinates) {
      if (poly[0].length > maxLen) {
        maxLen = poly[0].length;
        best = poly[0];
      }
    }
    points = best;
  }

  if (!points.length) return null;

  let sumLon = 0, sumLat = 0;
  for (const p of points) {
    sumLon += p[0];
    sumLat += p[1];
  }
  return { lon: sumLon / points.length, lat: sumLat / points.length };
}
