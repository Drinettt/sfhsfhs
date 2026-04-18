import * as THREE from 'three';
import type { GeoFeature, GeoJSON } from '../types';
import { getCountryNameLT } from './lt_countries';
import { ISO_A3_TO_A2 } from './iso_mapping';

const CANVAS_WIDTH = 4096;
const CANVAS_HEIGHT = 2048;

const DESERT_COUNTRIES = new Set([
  'SAU','ARE','OMN','YEM','KWT','QAT','BHR','DZA','LBY','EGY','SDN','MRT','MLI','NER','TCD','SOM','ETH','DJI','ERI',
  'IRN','PAK','AFG','TKM','UZB','KAZ','MNG','NAM','BWA','ZAF',
  'IRQ','SYR','JOR','ISR','PSE','LBN','TUN','MAR',
]);

const TROPICAL_COUNTRIES = new Set([
  'BRA','COD','COG','CMR','GAB','GNQ','CAF','NGA','GHA','CIV','LBR','SLE','GIN','GNB','SEN','GMB','BEN','TGO',
  'IDN','MYS','PNG','PHL','THA','VNM','KHM','LAO','MMR','BRN','TLS','SGP',
  'COL','ECU','VEN','GUY','SUR','BOL','PER',
  'MDG','MZQ','TZA','KEN','UGA','RWA','BDI','ZMB','ZWE','MWI','MOZ','AGO',
  'SLB','VUT','FJI','WSM','TON','KIR','FSM','PLW','MHL','NRU','TUV',
  'CRI','PAN','NIC','HND','GTM','BLZ','SLV','MEX',
  'DOM','HTI','JAM','TTO','CUB','BRB','ATG','DMA','GRD','KNA','LCA','VCT',
  'MDV','SYC','COM','STP','CPV','MUS',
]);

const TEMPERATE_COUNTRIES = new Set([
  'USA','CAN','RUS','CHN','AUS','ARG','CHL','URY','PRY',
  'FRA','DEU','GBR','ITA','ESP','PRT','NLD','BEL','CHE','AUT','POL','CZE','SVK','HUN','ROU','BGR','GRC','HRV','SVN',
  'DNK','SWE','NOR','FIN','EST','LVA','LTU','BLR','UKR','MDA','SRB','BIH','MNE','MKD','ALB','AND',
  'TUR','GEO','ARM','AZE',
  'JPN','KOR','TWN',
  'NZL',
  'LIE','MCO','MLT','CYP','LUX','ISR',
]);

const SNOW_COUNTRIES = new Set(['ISL','GRL','SJM','NOR','SWE','FIN','RUS','CAN']);

const SAVANNA_COUNTRIES = new Set([
  'TZA','KEN','UGA','ZMB','ZWE','BWA','NAM','MOZ','MWI','AGO','ZAF','ESW','LSO',
  'ETH','SOM','SDN','SSD','CAF','TCD','NER','MLI','BFA','GHA','NGA','BEN','TGO','CIV',
  'AUS','VEN','COL','BOL','BRA',
]);

export function getFeatureId(feature: GeoFeature): string {
  const iso = feature.properties.ISO_A3;
  if (iso && iso !== '-99') return iso;
  const isoEH = (feature.properties as Record<string, unknown>)['ISO_A3_EH'] as string | undefined;
  if (isoEH && isoEH !== '-99') return isoEH;
  return feature.properties.NAME ?? 'UNKNOWN';
}

function getFeatureArea(feature: GeoFeature): number {
  const { geometry } = feature;
  let maxArea = 0;
  const calcRingArea = (ring: number[][]): number => {
    let area = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      area += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
    }
    return Math.abs(area / 2);
  };
  if (geometry.type === 'Polygon') {
    maxArea = calcRingArea(geometry.coordinates[0]);
  } else if (geometry.type === 'MultiPolygon') {
    for (const poly of geometry.coordinates) {
      const a = calcRingArea(poly[0]);
      if (a > maxArea) maxArea = a;
    }
  }
  return maxArea;
}

function getFeatureCentroid(feature: GeoFeature): { lon: number; lat: number } {
  const { geometry } = feature;
  let points: number[][] = [];
  if (geometry.type === 'Polygon') {
    points = geometry.coordinates[0];
  } else if (geometry.type === 'MultiPolygon') {
    let max = 0;
    for (const poly of geometry.coordinates) {
      if (poly[0].length > max) { max = poly[0].length; points = poly[0]; }
    }
  }
  if (!points.length) return { lon: 0, lat: 0 };
  let sumLon = 0, sumLat = 0;
  for (const p of points) { sumLon += p[0]; sumLat += p[1]; }
  return { lon: sumLon / points.length, lat: sumLat / points.length };
}

const FLAG_CACHE = new Map<string, HTMLImageElement | null>();

const MIN_FLAG_W = 28;
const MAX_FLAG_W = 160;

function getFlagImage(isoA3: string, onLoad: () => void): HTMLImageElement | null {
  if (FLAG_CACHE.has(isoA3)) return FLAG_CACHE.get(isoA3) ?? null;
  const a2 = ISO_A3_TO_A2[isoA3];
  if (!a2) { FLAG_CACHE.set(isoA3, null); return null; }
  FLAG_CACHE.set(isoA3, null);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => { FLAG_CACHE.set(isoA3, img); onLoad(); };
  img.onerror = () => { FLAG_CACHE.set(isoA3, null); };
  img.src = `https://flagcdn.com/w80/${a2.toLowerCase()}.png`;
  return null;
}

function drawCountryFlag(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  isoA3: string,
  featureArea: number,
  onLoad: () => void
) {
  const img = getFlagImage(isoA3, onLoad);
  if (!img) return;

  const raw = Math.sqrt(featureArea) * 3.5;
  const targetW = Math.round(Math.max(MIN_FLAG_W, Math.min(MAX_FLAG_W, raw)));
  const targetH = Math.round(targetW * (img.naturalHeight / img.naturalWidth));

  const x = Math.round(cx - targetW / 2);
  const y = Math.round(cy - targetH / 2);

  const r = Math.max(3, Math.round(targetW * 0.08));
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + targetW - r, y);
  ctx.quadraticCurveTo(x + targetW, y, x + targetW, y + r);
  ctx.lineTo(x + targetW, y + targetH - r);
  ctx.quadraticCurveTo(x + targetW, y + targetH, x + targetW - r, y + targetH);
  ctx.lineTo(x + r, y + targetH);
  ctx.quadraticCurveTo(x, y + targetH, x, y + targetH - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(img, x, y, targetW, targetH);
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + targetW - r, y);
  ctx.quadraticCurveTo(x + targetW, y, x + targetW, y + r);
  ctx.lineTo(x + targetW, y + targetH - r);
  ctx.quadraticCurveTo(x + targetW, y + targetH, x + targetW - r, y + targetH);
  ctx.lineTo(x + r, y + targetH);
  ctx.quadraticCurveTo(x, y + targetH, x, y + targetH - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function getTerrainColor(isoA3: string, lat: number): string {
  if (DESERT_COUNTRIES.has(isoA3)) {
    if (lat > 25 || lat < -15) return '#c8a860';
    return '#d4b86a';
  }
  if (SAVANNA_COUNTRIES.has(isoA3) && lat > -35 && lat < 35) {
    return '#8aaa44';
  }
  if (TROPICAL_COUNTRIES.has(isoA3)) {
    return '#3a7a28';
  }
  if (SNOW_COUNTRIES.has(isoA3) && lat > 65) {
    return '#d8e8d0';
  }
  if (TEMPERATE_COUNTRIES.has(isoA3)) {
    if (lat > 55) return '#788a60';
    return '#5a8038';
  }
  return '#5a7a3a';
}

function toGrayscale(color: string): string {
  const [r, g, b] = hexToRgb(color.startsWith('#') ? color : '#5a7a3a');
  const gray = Math.round(r * 0.299 + g * 0.587 + b * 0.114);
  const dimmed = Math.round(gray * 0.55);
  return `rgb(${dimmed},${dimmed},${dimmed})`;
}

function toGrayscaleBorder(color: string): string {
  const [r, g, b] = hexToRgb(color.startsWith('#') ? color : '#5a7a3a');
  const gray = Math.round(r * 0.299 + g * 0.587 + b * 0.114);
  const val = Math.round(gray * 0.75);
  return `rgb(${val},${val},${val})`;
}

function lonLatToCanvas(lon: number, lat: number): [number, number] {
  const x = ((lon + 180) / 360) * CANVAS_WIDTH;
  const y = ((90 - lat) / 180) * CANVAS_HEIGHT;
  return [x, y];
}

function drawPolygonRing(ctx: CanvasRenderingContext2D, ring: number[][]) {
  if (ring.length < 2) return;
  const [startX, startY] = lonLatToCanvas(ring[0][0], ring[0][1]);
  ctx.moveTo(startX, startY);
  for (let i = 1; i < ring.length; i++) {
    const [x, y] = lonLatToCanvas(ring[i][0], ring[i][1]);
    ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawFeature(ctx: CanvasRenderingContext2D, feature: GeoFeature) {
  const { geometry } = feature;
  ctx.beginPath();
  if (geometry.type === 'Polygon') {
    for (const ring of geometry.coordinates) {
      drawPolygonRing(ctx, ring);
    }
  } else if (geometry.type === 'MultiPolygon') {
    for (const polygon of geometry.coordinates) {
      for (const ring of polygon) {
        drawPolygonRing(ctx, ring);
      }
    }
  }
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

function mixColors(colors: string[]): string {
  if (colors.length === 0) return '#5a7a3a';
  if (colors.length === 1) return colors[0];
  const rgbs = colors.map(hexToRgb);
  const avg = rgbs.reduce(
    (acc, [r, g, b]) => [acc[0] + r, acc[1] + g, acc[2] + b] as [number, number, number],
    [0, 0, 0] as [number, number, number]
  );
  const r = Math.round(avg[0] / colors.length);
  const g = Math.round(avg[1] / colors.length);
  const b = Math.round(avg[2] / colors.length);
  return `rgb(${r},${g},${b})`;
}

function darkenColor(color: string, factor = 0.55): string {
  if (color.startsWith('#')) {
    const [r, g, b] = hexToRgb(color);
    return `rgb(${Math.round(r * factor)},${Math.round(g * factor)},${Math.round(b * factor)})`;
  }
  const m = color.match(/rgb\((\d+),(\d+),(\d+)\)/);
  if (m) {
    return `rgb(${Math.round(+m[1] * factor)},${Math.round(+m[2] * factor)},${Math.round(+m[3] * factor)})`;
  }
  return color;
}

function lightenColor(color: string, factor = 1.35): string {
  if (color.startsWith('#')) {
    const [r, g, b] = hexToRgb(color);
    return `rgb(${Math.min(255, Math.round(r * factor))},${Math.min(255, Math.round(g * factor))},${Math.min(255, Math.round(b * factor))})`;
  }
  const m = color.match(/rgb\((\d+),(\d+),(\d+)\)/);
  if (m) {
    return `rgb(${Math.min(255, Math.round(+m[1] * factor))},${Math.min(255, Math.round(+m[2] * factor))},${Math.min(255, Math.round(+m[3] * factor))})`;
  }
  return color;
}

function createOceanGradient(ctx: CanvasRenderingContext2D): CanvasGradient {
  const gradient = ctx.createRadialGradient(
    CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 0,
    CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, CANVAS_WIDTH * 0.6
  );
  gradient.addColorStop(0, '#1e4878');
  gradient.addColorStop(0.5, '#163860');
  gradient.addColorStop(1, '#0d2440');
  return gradient;
}

export interface FamilyColorMap {
  [countryId: string]: string[];
}

export class CountryTextureManager {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private texture: THREE.CanvasTexture;
  private geojson: GeoJSON | null = null;
  private hoveredId: string | null = null;
  private familyColors: FamilyColorMap = {};
  private showFlags: boolean = true;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = CANVAS_WIDTH;
    this.canvas.height = CANVAS_HEIGHT;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D context');
    this.ctx = ctx;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 16;
    this.drawOcean();
  }

  private drawOcean() {
    this.ctx.fillStyle = createOceanGradient(this.ctx);
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    this.ctx.strokeStyle = 'rgba(60, 130, 210, 0.08)';
    this.ctx.lineWidth = 2;
    for (let i = 0; i <= 12; i++) {
      const y = (i / 12) * CANVAS_HEIGHT;
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(CANVAS_WIDTH, y);
      this.ctx.stroke();
    }
  }

  setGeoJSON(geojson: GeoJSON) {
    this.geojson = geojson;
    this.render();
  }

  setHovered(id: string | null) {
    if (id === this.hoveredId) return;
    this.hoveredId = id;
    this.render();
  }

  setFamilyColors(map: FamilyColorMap) {
    this.familyColors = map;
    this.render();
  }

  setVisited(_ids: string[]) {
    this.render();
  }

  setShowFlags(show: boolean) {
    if (this.showFlags === show) return;
    this.showFlags = show;
    this.render();
  }

  getTexture(): THREE.CanvasTexture {
    return this.texture;
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  private render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    this.drawOcean();

    if (!this.geojson) return;

    ctx.save();

    for (const feature of this.geojson.features) {
      const id = getFeatureId(feature);
      const isHovered = id === this.hoveredId;
      const cols = this.familyColors[id] ?? [];
      const isVisited = cols.length > 0;
      const mixed = isVisited ? mixColors(cols) : '';

      const centroid = getFeatureCentroid(feature);
      const terrainColor = getTerrainColor(id, centroid.lat);

      drawFeature(ctx, feature);

      if (isHovered) {
        if (isVisited) {
          ctx.fillStyle = lightenColor(mixed, 1.3);
          ctx.fill();
          ctx.strokeStyle = lightenColor(mixed, 1.6);
          ctx.lineWidth = 8;
        } else {
          ctx.fillStyle = 'rgba(180,210,255,0.25)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(160,200,255,0.7)';
          ctx.lineWidth = 6;
        }
        ctx.stroke();
      } else if (isVisited) {
        ctx.fillStyle = mixed;
        ctx.fill();

        drawFeature(ctx, feature);
        ctx.strokeStyle = darkenColor(mixed, 0.6);
        ctx.lineWidth = 5;
        ctx.stroke();

        drawFeature(ctx, feature);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fill();
      } else {
        ctx.fillStyle = toGrayscale(terrainColor);
        ctx.fill();

        ctx.strokeStyle = toGrayscaleBorder(terrainColor);
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      if (this.showFlags && isVisited) {
        const [cx, cy] = lonLatToCanvas(centroid.lon, centroid.lat);
        const area = getFeatureArea(feature);
        drawCountryFlag(ctx, cx, cy, id, area, () => this.render());
      } else if (this.showFlags && !isVisited) {
        const [cx, cy] = lonLatToCanvas(centroid.lon, centroid.lat);
        const area = getFeatureArea(feature);
        drawCountryFlag(ctx, cx, cy, id, area, () => this.render());
      }
    }

    ctx.restore();
    this.texture.needsUpdate = true;
  }

  dispose() {
    this.texture.dispose();
  }
}

export function pointInPolygon(lon: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function countryAtPoint(
  lon: number,
  lat: number,
  features: GeoFeature[]
): GeoFeature | null {
  for (const feature of features) {
    const { geometry } = feature;
    if (geometry.type === 'Polygon') {
      if (pointInPolygon(lon, lat, geometry.coordinates[0])) {
        return feature;
      }
    } else if (geometry.type === 'MultiPolygon') {
      for (const polygon of geometry.coordinates) {
        if (pointInPolygon(lon, lat, polygon[0])) {
          return feature;
        }
      }
    }
  }
  return null;
}

export function getCountryDisplayName(feature: GeoFeature): string {
  const id = getFeatureId(feature);
  const english = feature.properties.NAME;
  return getCountryNameLT(id, english);
}

export async function loadGeoJSON(): Promise<GeoJSON> {
  const url =
    'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson';
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load GeoJSON: ${res.status}`);
  const data = await res.json() as GeoJSON;

  const patched = data.features.map((f) => {
    const iso = f.properties.ISO_A3;
    if (iso && iso !== '-99') return f;
    const props = f.properties as Record<string, unknown>;
    const isoEH = props['ISO_A3_EH'] as string | undefined;
    if (isoEH && isoEH !== '-99') {
      return {
        ...f,
        properties: { ...f.properties, ISO_A3: isoEH },
      };
    }
    return f;
  });

  return { ...data, features: patched as GeoJSON['features'] };
}
