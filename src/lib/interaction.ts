import * as THREE from 'three';

export interface InteractionConfig {
  onHover?: (worldPoint: THREE.Vector3 | null) => void;
  onClick?: (worldPoint: THREE.Vector3 | null) => void;
  minZoom?: number;
  maxZoom?: number;
}

export class GlobeInteraction {
  private canvas: HTMLCanvasElement;
  private camera: THREE.PerspectiveCamera;
  private globe: THREE.Mesh;
  private globeGroup: THREE.Group;

  private isDragging = false;
  private lastMouseX = 0;
  private lastMouseY = 0;
  private velocityX = 0;
  private velocityY = 0;
  private dampingFactor = 0.88;
  private rotationSpeed = 0.0018;
  private isAnimatingInertia = false;
  private dragMoved = false;

  private targetDistance: number;
  private currentDistance: number;
  private minDistance: number;
  private maxDistance: number;

  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2();
  private config: InteractionConfig;

  private boundMouseDown: (e: MouseEvent) => void;
  private boundMouseMove: (e: MouseEvent) => void;
  private boundMouseUp: (e: MouseEvent) => void;
  private boundWheel: (e: WheelEvent) => void;
  private boundTouchStart: (e: TouchEvent) => void;
  private boundTouchMove: (e: TouchEvent) => void;
  private boundTouchEnd: (e: TouchEvent) => void;
  private lastTouchDistance = 0;

  constructor(
    canvas: HTMLCanvasElement,
    camera: THREE.PerspectiveCamera,
    globe: THREE.Mesh,
    globeGroup: THREE.Group,
    config: InteractionConfig = {}
  ) {
    this.canvas = canvas;
    this.camera = camera;
    this.globe = globe;
    this.globeGroup = globeGroup;
    this.config = config;

    const dist = camera.position.length();
    this.currentDistance = dist;
    this.targetDistance = dist;
    this.minDistance = config.minZoom ?? 1.5;
    this.maxDistance = config.maxZoom ?? 4.5;

    this.boundMouseDown = this.onMouseDown.bind(this);
    this.boundMouseMove = this.onMouseMove.bind(this);
    this.boundMouseUp = this.onMouseUp.bind(this);
    this.boundWheel = this.onWheel.bind(this);
    this.boundTouchStart = this.onTouchStart.bind(this);
    this.boundTouchMove = this.onTouchMove.bind(this);
    this.boundTouchEnd = this.onTouchEnd.bind(this);

    canvas.addEventListener('mousedown', this.boundMouseDown);
    canvas.addEventListener('mousemove', this.boundMouseMove);
    window.addEventListener('mouseup', this.boundMouseUp);
    canvas.addEventListener('wheel', this.boundWheel, { passive: true });
    canvas.addEventListener('touchstart', this.boundTouchStart, { passive: true });
    canvas.addEventListener('touchmove', this.boundTouchMove, { passive: false });
    canvas.addEventListener('touchend', this.boundTouchEnd, { passive: true });
  }

  private getIntersection(clientX: number, clientY: number): THREE.Vector3 | null {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObject(this.globe);
    return intersects.length > 0 ? intersects[0].point.clone() : null;
  }

  private onMouseDown(e: MouseEvent) {
    this.isDragging = true;
    this.dragMoved = false;
    this.lastMouseX = e.clientX;
    this.lastMouseY = e.clientY;
    this.velocityX = 0;
    this.velocityY = 0;
    this.isAnimatingInertia = false;
    this.canvas.style.cursor = 'grabbing';
  }

  private onMouseMove(e: MouseEvent) {
    if (this.isDragging) {
      const dx = e.clientX - this.lastMouseX;
      const dy = e.clientY - this.lastMouseY;

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        this.dragMoved = true;
      }

      this.velocityX = dx * this.rotationSpeed;
      this.velocityY = dy * this.rotationSpeed;

      this.globeGroup.rotation.y += this.velocityX;
      this.globeGroup.rotation.x += this.velocityY;
      this.globeGroup.rotation.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, this.globeGroup.rotation.x)
      );

      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
    } else {
      const point = this.getIntersection(e.clientX, e.clientY);
      this.config.onHover?.(point);
      this.canvas.style.cursor = point ? 'pointer' : 'grab';
    }
  }

  private onMouseUp(e: MouseEvent) {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.isAnimatingInertia = true;
    this.canvas.style.cursor = 'grab';

    if (!this.dragMoved) {
      const point = this.getIntersection(e.clientX, e.clientY);
      this.config.onClick?.(point);
    }
  }

  private onWheel(e: WheelEvent) {
    const delta = e.deltaY * 0.002;
    this.targetDistance = Math.max(
      this.minDistance,
      Math.min(this.maxDistance, this.targetDistance + delta)
    );
  }

  private onTouchStart(e: TouchEvent) {
    if (e.touches.length === 1) {
      this.isDragging = true;
      this.dragMoved = false;
      this.lastMouseX = e.touches[0].clientX;
      this.lastMouseY = e.touches[0].clientY;
      this.velocityX = 0;
      this.velocityY = 0;
      this.isAnimatingInertia = false;
    } else if (e.touches.length === 2) {
      this.isDragging = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      this.lastTouchDistance = Math.sqrt(dx * dx + dy * dy);
    }
  }

  private onTouchMove(e: TouchEvent) {
    if (e.touches.length === 1 && this.isDragging) {
      e.preventDefault();
      const dx = e.touches[0].clientX - this.lastMouseX;
      const dy = e.touches[0].clientY - this.lastMouseY;

      this.velocityX = dx * this.rotationSpeed;
      this.velocityY = dy * this.rotationSpeed;

      this.globeGroup.rotation.y += this.velocityX;
      this.globeGroup.rotation.x += this.velocityY;
      this.globeGroup.rotation.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, this.globeGroup.rotation.x)
      );

      this.lastMouseX = e.touches[0].clientX;
      this.lastMouseY = e.touches[0].clientY;
      this.dragMoved = true;
    } else if (e.touches.length === 2) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const delta = (this.lastTouchDistance - dist) * 0.01;
      this.targetDistance = Math.max(
        this.minDistance,
        Math.min(this.maxDistance, this.targetDistance + delta)
      );
      this.lastTouchDistance = dist;
    }
  }

  private onTouchEnd(e: TouchEvent) {
    if (!this.dragMoved && e.changedTouches.length > 0) {
      const touch = e.changedTouches[0];
      const point = this.getIntersection(touch.clientX, touch.clientY);
      this.config.onClick?.(point);
    }
    this.isDragging = false;
    this.isAnimatingInertia = true;
  }

  update() {
    if (this.isAnimatingInertia && !this.isDragging) {
      this.globeGroup.rotation.y += this.velocityX;
      this.globeGroup.rotation.x += this.velocityY;
      this.globeGroup.rotation.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, this.globeGroup.rotation.x)
      );
      this.velocityX *= this.dampingFactor;
      this.velocityY *= this.dampingFactor;

      if (Math.abs(this.velocityX) < 0.00008 && Math.abs(this.velocityY) < 0.00008) {
        this.velocityX = 0;
        this.velocityY = 0;
        this.isAnimatingInertia = false;
      }
    }

    this.currentDistance += (this.targetDistance - this.currentDistance) * 0.08;
    const dir = this.camera.position.clone().normalize();
    this.camera.position.copy(dir.multiplyScalar(this.currentDistance));
    this.camera.lookAt(0, 0, 0);
  }

  dispose() {
    this.canvas.removeEventListener('mousedown', this.boundMouseDown);
    this.canvas.removeEventListener('mousemove', this.boundMouseMove);
    window.removeEventListener('mouseup', this.boundMouseUp);
    this.canvas.removeEventListener('wheel', this.boundWheel);
    this.canvas.removeEventListener('touchstart', this.boundTouchStart);
    this.canvas.removeEventListener('touchmove', this.boundTouchMove);
    this.canvas.removeEventListener('touchend', this.boundTouchEnd);
  }
}
