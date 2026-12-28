/**
 * Keyboard + mouse input. Pointer lock is used for mouse-look and mouse attacks;
 * keyboard controls (including J / K) always work, which keeps the game playable
 * in embedded previews where pointer lock may be unavailable.
 */
export class Input {
  readonly keys = new Set<string>();
  private pressed = new Set<string>();
  mouseDX = 0;
  mouseDY = 0;
  wheel = 0;
  pointerLocked = false;
  pointerSupported = 'requestPointerLock' in HTMLElement.prototype;
  lightClick = false;
  heavyDown = false;
  heavyUp = false;
  heavyDownEdge = false;
  active = true;
  onPointerLockLost: (() => void) | null = null;
  private hadLock = false;
  private canvas: HTMLCanvasElement;
  private touchLook: { id: number; x: number; y: number } | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', this.onBlur);
    document.addEventListener('pointerlockchange', this.onLockChange);
    document.addEventListener('pointerlockerror', () => { this.pointerLocked = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('mousemove', this.onMouseMove);
    canvas.addEventListener('wheel', this.onWheel, { passive: false });
    // Touch look on the canvas (right-side drag). Touch UI buttons live in DOM above the canvas.
    canvas.addEventListener('pointerdown', this.onTouchDown, { passive: true });
    window.addEventListener('pointermove', this.onTouchMove, { passive: true });
    window.addEventListener('pointerup', this.onTouchUp, { passive: true });
  }

  private onKeyDown = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (this.active && ['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (this.active && ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyJ', 'KeyK', 'KeyE', 'KeyQ', 'KeyF', 'KeyR'].includes(e.code)) e.preventDefault();
    if (!e.repeat) this.pressed.add(e.code);
    this.keys.add(e.code);
  };
  private onKeyUp = (e: KeyboardEvent) => this.keys.delete(e.code);
  private onBlur = () => {
    this.keys.clear();
    this.heavyDown = false;
  };
  private onLockChange = () => {
    const locked = document.pointerLockElement === this.canvas;
    const was = this.pointerLocked;
    this.pointerLocked = locked;
    if (locked) this.hadLock = true;
    if (was && !locked && this.hadLock) {
      this.hadLock = false;
      this.onPointerLockLost?.();
    }
    if (!locked) this.mouseDX = this.mouseDY = 0;
  };
  private onMouseDown = (e: MouseEvent) => {
    if (!this.active) return;
    if (!this.pointerLocked) return;
    if (e.button === 0) this.lightClick = true;
    if (e.button === 2) {
      if (!this.heavyDown) this.heavyDownEdge = true;
      this.heavyDown = true;
    }
  };
  private onMouseUp = (e: MouseEvent) => {
    if (e.button === 2 && this.heavyDown) {
      this.heavyDown = false;
      this.heavyUp = true;
    }
  };
  private onMouseMove = (e: MouseEvent) => {
    if (document.pointerLockElement === this.canvas) {
      this.mouseDX += e.movementX || 0;
      this.mouseDY += e.movementY || 0;
    }
  };
  private onWheel = (e: WheelEvent) => {
    if (!this.active) return;
    e.preventDefault();
    this.wheel += Math.sign(e.deltaY);
  };
  private onTouchDown = (e: PointerEvent) => {
    if (e.pointerType !== 'touch' || !this.active) return;
    if (e.clientX < window.innerWidth * 0.42) return;
    if (this.touchLook === null) this.touchLook = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  private onTouchMove = (e: PointerEvent) => {
    if (!this.touchLook || e.pointerId !== this.touchLook.id) return;
    this.mouseDX += (e.clientX - this.touchLook.x) * 1.6;
    this.mouseDY += (e.clientY - this.touchLook.y) * 1.6;
    this.touchLook.x = e.clientX;
    this.touchLook.y = e.clientY;
  };
  private onTouchUp = (e: PointerEvent) => {
    if (this.touchLook && e.pointerId === this.touchLook.id) this.touchLook = null;
  };

  requestLock() {
    if (document.pointerLockElement === this.canvas) return;
    try {
      const r = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (r && typeof r.catch === 'function') r.catch(() => undefined);
    } catch {
      /* Pointer lock is an enhancement; keyboard controls remain available. */
    }
  }
  exitLock() {
    if (document.pointerLockElement === this.canvas) document.exitPointerLock?.();
  }

  down(code: string) { return this.keys.has(code); }
  wasPressed(code: string) { return this.pressed.has(code); }
  consume(code: string) {
    if (this.pressed.has(code)) { this.pressed.delete(code); return true; }
    return false;
  }
  consumeLight() { const v = this.lightClick; this.lightClick = false; return v; }
  consumeHeavyDown() {
    if (this.heavyDownEdge) { this.heavyDownEdge = false; return true; }
    return false;
  }
  consumeHeavyUp() { const v = this.heavyUp; this.heavyUp = false; return v; }
  clearMouse() {
    this.mouseDX = 0; this.mouseDY = 0; this.wheel = 0;
    this.lightClick = false; this.heavyUp = false; this.heavyDownEdge = false;
  }
  endFrame() {
    this.pressed.clear();
    this.mouseDX = 0; this.mouseDY = 0; this.wheel = 0;
    this.lightClick = false; this.heavyUp = false;
  }
  reset() {
    this.keys.clear();
    this.pressed.clear();
    this.heavyDown = false;
    this.heavyDownEdge = false;
    this.heavyUp = false;
    this.lightClick = false;
    this.clearMouse();
  }
  setVirtual(code: string, on: boolean, edge = false) {
    if (on) { this.keys.add(code); if (edge) this.pressed.add(code); }
    else this.keys.delete(code);
  }
  triggerVirtual(code: string) { this.pressed.add(code); }
  dispose() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
  }
}
