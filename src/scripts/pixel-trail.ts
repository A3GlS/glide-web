/**
 * 8-bit pixel trail. Trail dynamics (brush stamps, gap interpolation, speed force, click burst,
 * Bayer "dither" decay) are adapted from React Bits <PixelTrail /> (https://reactbits.dev,
 * MIT + Commons Clause). Instead of painting its own colour, every lit grid cell is a
 * backdrop-filter window: it blurs the page beneath it to one flat colour and posterizes it
 * to a low-toned 6x6x6 (216-colour, web-safe 8-bit) palette. Equal levels per channel keep
 * greys grey on this monochrome site; uneven 3-3-2 levels tinted them yellow and purple.
 *
 * All lit cells share one backdrop "lens" clipped to their squares (plus one for burst cells):
 * a backdrop-filter costs a render pass per element, and a lens per cell (up to ~100) dropped
 * pointer-move frames from 144 to ~92 fps on a 144 Hz display; two lenses hold ~140 fps.
 */

export interface PixelTrailOptions {
  /** Pixel size in CSS px. */
  cellSize?: number;
  /** Brush radius as a fraction of the viewport's longer side. */
  trailSize?: number;
  /** How long each stamp lives, in ms. */
  maxAge?: number;
  /** In-between stamps per brush radius on fast moves. */
  interpolate?: number;
  /** Clicking splashes a ring of trail out from the cursor. */
  clickBurst?: boolean;
}

type Point = { x: number; y: number; age: number; force: number; vx: number; vy: number; burst?: boolean };

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const FILTER_ID = 'glide-8bit';

// n evenly spaced output levels squeezed into 12–88%: blacks lift and whites dim, the "low tone".
const levels = (n: number) =>
  Array.from({ length: n }, (_, i) => (0.12 + (0.76 * i) / (n - 1)).toFixed(3)).join(' ');

function ensureFilter() {
  if (document.getElementById(FILTER_ID)) return;
  const holder = document.createElement('div');
  holder.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <filter id="${FILTER_ID}" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
      <feGaussianBlur stdDeviation="6" edgeMode="duplicate" />
      <feComponentTransfer>
        <feFuncR type="discrete" tableValues="${levels(6)}" />
        <feFuncG type="discrete" tableValues="${levels(6)}" />
        <feFuncB type="discrete" tableValues="${levels(6)}" />
      </feComponentTransfer>
    </filter>
  </svg>`;
  document.body.append(holder.firstElementChild!);
}

export function mountPixelTrail(container: HTMLElement, options: PixelTrailOptions = {}) {
  const { cellSize = 14, trailSize = 0.028, maxAge = 380, interpolate = 5, clickBurst = false } = options;

  // Only Chromium renders SVG filters inside backdrop-filter; other browsers keep the CSS blur + tone fallback.
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  if (brands?.some((b) => b.brand === 'Chromium')) {
    ensureFilter();
    container.classList.add('pixel-trail--8bit');
  }
  let points: Point[] = [];
  let force = 0;
  let raf = 0;
  let last = 0;
  let lastMove = 0;
  const side = () => Math.max(window.innerWidth, window.innerHeight);

  const lens = container.appendChild(document.createElement('i'));
  const burstLens = container.appendChild(document.createElement('i'));
  burstLens.className = 'is-burst';
  lens.hidden = burstLens.hidden = true;
  const pixel = cellSize - 1; // 1px seam between pixels

  // Size the lens to the lit cells' bounding box (on the cell grid) and clip it to their squares.
  const paint = (el: HTMLElement, cells: number[]) => {
    if (!cells.length) {
      el.hidden = true;
      return;
    }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < cells.length; i += 2) {
      x0 = Math.min(x0, cells[i]);
      x1 = Math.max(x1, cells[i]);
      y0 = Math.min(y0, cells[i + 1]);
      y1 = Math.max(y1, cells[i + 1]);
    }
    let d = '';
    for (let i = 0; i < cells.length; i += 2) {
      d += `M${(cells[i] - x0) * cellSize} ${(cells[i + 1] - y0) * cellSize}h${pixel}v${pixel}h-${pixel}z`;
    }
    el.hidden = false;
    el.style.transform = `translate(${x0 * cellSize}px, ${y0 * cellSize}px)`;
    el.style.width = `${(x1 - x0) * cellSize + pixel}px`;
    el.style.height = `${(y1 - y0) * cellSize + pixel}px`;
    el.style.clipPath = `path('${d}')`;
  };

  const addTouch = (x: number, y: number, bridge: boolean) => {
    const prev = points[points.length - 1];
    if (prev && bridge) {
      const s = side();
      const dx = prev.x - x;
      const dy = prev.y - y;
      const dd = dx * dx + dy * dy;
      force = Math.max(0.3, Math.min((dd / (s * s)) * 10000, 1));
      // Linear spacing; upstream compared squared distance to a squared step and over-filled fast moves.
      const lines = Math.ceil(Math.sqrt(dd) / ((trailSize * s * 0.5) / interpolate));
      for (let i = 1; i < lines; i++) {
        points.push({ x: prev.x - (dx / lines) * i, y: prev.y - (dy / lines) * i, age: 0, force, vx: 0, vy: 0 });
      }
    }
    points.push({ x, y, age: 0, force, vx: 0, vy: 0 });
  };

  const frame = (now: number) => {
    raf = 0;
    const delta = last ? (now - last) / 1000 : 1 / 60;
    last = now;
    const drag = Math.exp(-3 * delta);
    for (const p of points) {
      p.age += delta * 1000;
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * delta;
      p.y += p.vy * delta;
    }
    points = points.filter((p) => p.age <= maxAge);
    if (!points.length) force = 0;

    // Screen-composite every brush stamp into per-cell coverage, as upstream does on its 2D trail canvas.
    const radius = trailSize * side();
    const cols = Math.ceil(window.innerWidth / cellSize) + 1;
    const keep = new Map<number, number>();
    const hot = new Set<number>(); // cells touched by a click burst
    for (const p of points) {
      const ramp = p.age < maxAge * 0.3 ? p.age / (maxAge * 0.3) : 1 - (p.age - maxAge * 0.3) / (maxAge * 0.7);
      const r = radius * ramp * p.force;
      if (r <= 0) continue;
      const inner = r * 0.25;
      // Trail stamps overlap, so each is faint; a burst blob stands alone and needs a solid core.
      const peak = p.burst ? 0.5 : 0.2;
      const x1 = Math.floor((p.x + r) / cellSize);
      const y1 = Math.floor((p.y + r) / cellSize);
      for (let cy = Math.max(0, Math.floor((p.y - r) / cellSize)); cy <= y1; cy++) {
        for (let cx = Math.max(0, Math.floor((p.x - r) / cellSize)); cx <= x1; cx++) {
          const d = Math.hypot((cx + 0.5) * cellSize - p.x, (cy + 0.5) * cellSize - p.y);
          if (d >= r) continue;
          const a = d <= inner ? peak : (peak * (r - d)) / (r - inner);
          const key = cy * cols + cx;
          keep.set(key, (keep.get(key) ?? 1) * (1 - a));
          if (p.burst) hot.add(key);
        }
      }
    }

    const plain: number[] = [];
    const burst: number[] = [];
    for (const [key, remaining] of keep) {
      const cx = key % cols;
      const cy = (key - cx) / cols;
      // Upstream "dither" decay: weak cells drop out in Bayer 4x4 order.
      if ((1 - remaining) * 2.2 <= (BAYER[(cy & 3) * 4 + (cx & 3)] + 0.5) / 16) continue;
      (hot.has(key) ? burst : plain).push(cx, cy);
    }
    paint(lens, plain);
    paint(burstLens, burst);

    if (points.length) raf = requestAnimationFrame(frame);
    else last = 0;
  };

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      const now = performance.now();
      addTouch(event.clientX, event.clientY, now - lastMove < 100); // never bridge a pause or a window re-entry
      lastMove = now;
      wake();
    },
    { passive: true }
  );

  if (clickBurst) {
    window.addEventListener(
      'pointerdown',
      (event) => {
        if (event.pointerType !== 'mouse') return;
        const s = side();
        for (let k = 0; k < 14; k++) {
          const angle = (k / 14) * Math.PI * 2 + Math.random() * 0.3;
          // Smaller, faster blobs than upstream so the splash reads as a ring of pixels, not one blob,
          // scaled to brush size (upstream tuned it for trailSize 0.1 in a small container).
          const speed = (0.7 + Math.random() * 0.5) * (trailSize / 0.1) * s;
          points.push({ x: event.clientX, y: event.clientY, age: 0, force: 0.45, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, burst: true });
        }
        wake();
      },
      { passive: true }
    );
  }
}
