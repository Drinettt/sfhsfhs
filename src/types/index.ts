export interface GeoCoord {
  lon: number;
  lat: number;
}

export interface GeoFeatureProperties {
  NAME: string;
  ISO_A3: string;
  ISO_A2: string;
  [key: string]: unknown;
}

export interface GeoPolygon {
  type: 'Polygon';
  coordinates: number[][][];
}

export interface GeoMultiPolygon {
  type: 'MultiPolygon';
  coordinates: number[][][][];
}

export interface GeoFeature {
  type: 'Feature';
  properties: GeoFeatureProperties;
  geometry: GeoPolygon | GeoMultiPolygon;
}

export interface GeoJSON {
  type: 'FeatureCollection';
  features: GeoFeature[];
}

export interface GlobeOptions {
  radius: number;
  segments: number;
}

export interface InteractionState {
  isDragging: boolean;
  previousMouse: { x: number; y: number };
  velocityX: number;
  velocityY: number;
}
