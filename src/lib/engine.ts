import * as THREE from 'three';
import { createAtmosphere, createInnerGlow } from './atmosphere';
import { createStarField } from './stars';
import {
  CountryTextureManager,
  countryAtPoint,
  loadGeoJSON,
  getCountryDisplayName,
  getFeatureId,
  type FamilyColorMap,
} from './countries';
import { GlobeInteraction } from './interaction';
import type { GeoJSON } from '../types';
import type { Family } from './supabase';

export interface GlobeEngineCallbacks {
  onCountryHover?: (name: string | null) => void;
  onCountryClick?: (id: string | null, name: string | null) => void;
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
}

export class GlobeEngine {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private globeGroup: THREE.Group;
  private earthMesh: THREE.Mesh;
  private interaction: GlobeInteraction;
  private textureManager: CountryTextureManager;
  private animationId = 0;
  private geojson: GeoJSON | null = null;
  private callbacks: GlobeEngineCallbacks;

  constructor(canvas: HTMLCanvasElement, callbacks: GlobeEngineCallbacks = {}) {
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000510);

    const { width, height } = canvas.getBoundingClientRect();
    const w = width || window.innerWidth;
    const h = height || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    this.camera.position.set(0, 0, 2.8);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.6;

    this.textureManager = new CountryTextureManager();

    this.globeGroup = new THREE.Group();
    this.scene.add(this.globeGroup);

    this.earthMesh = this.createEarth();
    this.globeGroup.add(this.earthMesh);

    const atmosphere = createAtmosphere(1);
    const innerGlow = createInnerGlow(1);
    this.globeGroup.add(atmosphere);
    this.globeGroup.add(innerGlow);

    this.setupLighting();

    const stars = createStarField();
    this.scene.add(stars);

    this.interaction = new GlobeInteraction(
      canvas,
      this.camera,
      this.earthMesh,
      this.globeGroup,
      {
        minZoom: 1.4,
        maxZoom: 4.5,
        onHover: this.handleHover.bind(this),
        onClick: this.handleClick.bind(this),
      }
    );

    this.loadCountries();
    this.animate();
  }

  private createEarth(): THREE.Mesh {
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    const material = new THREE.MeshPhongMaterial({
      map: this.textureManager.getTexture(),
      specular: new THREE.Color(0x224466),
      shininess: 18,
    });
    return new THREE.Mesh(geometry, material);
  }

  private setupLighting() {
    const ambientLight = new THREE.AmbientLight(0x4466aa, 1.2);
    this.scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff5e0, 3.2);
    sunLight.position.set(5, 3, 5);
    this.scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x88aadd, 0.8);
    fillLight.position.set(-5, -2, -3);
    this.scene.add(fillLight);
  }

  private async loadCountries() {
    this.callbacks.onLoadStart?.();
    try {
      const geojson = await loadGeoJSON();
      this.geojson = geojson;
      this.textureManager.setGeoJSON(geojson);
    } catch (err) {
      console.error('Failed to load country data:', err);
    } finally {
      this.callbacks.onLoadEnd?.();
    }
  }

  setFamilies(families: Family[]) {
    const map: FamilyColorMap = {};
    for (const family of families) {
      for (const countryId of family.visited_countries) {
        if (!map[countryId]) map[countryId] = [];
        if (!map[countryId].includes(family.color)) {
          map[countryId].push(family.color);
        }
      }
    }
    this.textureManager.setFamilyColors(map);
  }

  setShowFlags(show: boolean) {
    this.textureManager.setShowFlags(show);
  }

  private worldPointToLatLon(worldPoint: THREE.Vector3): { lon: number; lat: number } {
    this.globeGroup.updateWorldMatrix(true, false);
    const localPoint = this.globeGroup.worldToLocal(worldPoint.clone());
    const n = localPoint.normalize();

    const lat = THREE.MathUtils.radToDeg(Math.asin(Math.max(-1, Math.min(1, n.y))));

    let theta = Math.atan2(n.z, -n.x);
    if (theta < 0) theta += Math.PI * 2;
    const lon = (theta / (Math.PI * 2)) * 360 - 180;

    return { lon, lat };
  }

  private handleHover(worldPoint: THREE.Vector3 | null) {
    if (!worldPoint || !this.geojson) {
      this.textureManager.setHovered(null);
      this.callbacks.onCountryHover?.(null);
      return;
    }

    const { lon, lat } = this.worldPointToLatLon(worldPoint);
    const feature = countryAtPoint(lon, lat, this.geojson.features);
    const id = feature ? (feature.properties.ISO_A3 || feature.properties.NAME) : null;
    const name = feature ? getCountryDisplayName(feature) : null;

    this.textureManager.setHovered(id);
    this.callbacks.onCountryHover?.(name);
  }

  private handleClick(worldPoint: THREE.Vector3 | null) {
    if (!worldPoint || !this.geojson) {
      this.callbacks.onCountryClick?.(null, null);
      return;
    }

    const { lon, lat } = this.worldPointToLatLon(worldPoint);
    const feature = countryAtPoint(lon, lat, this.geojson.features);
    const id = feature ? (feature.properties.ISO_A3 || feature.properties.NAME) : null;
    const name = feature ? getCountryDisplayName(feature) : null;

    this.callbacks.onCountryClick?.(id, name);
  }

  private animate() {
    this.animationId = requestAnimationFrame(() => this.animate());
    this.interaction.update();
    this.renderer.render(this.scene, this.camera);
  }

  setSize(width: number, height: number) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  dispose() {
    cancelAnimationFrame(this.animationId);
    this.interaction.dispose();
    this.textureManager.dispose();
    this.renderer.dispose();
    this.scene.clear();
  }
}
