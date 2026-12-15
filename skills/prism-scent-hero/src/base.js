// Shared runtime for motion heroes: deterministic clock, pointer, easing, springs.
// Live mode: requestAnimationFrame + real input. Capture mode (?capture=1): window.__seek(t)
// steps the simulation in fixed 1/120 s substeps so every frame is reproducible.
export const params = new URLSearchParams(location.search);
export const CAPTURE = params.has('capture');
if (CAPTURE) document.documentElement.classList.add('capture');
export const REDUCED = !CAPTURE && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = {
  inOutCubic: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outCubic: t => 1 - Math.pow(1 - t, 3),
  inCubic: t => t * t * t,
  outExpo: t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOutQuart: t => (t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2),
  outBack: (t, s = 1.4) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
};

// critically-damped-ish spring toward target
export class Spring {
  constructor(v = 0, k = 120, c = 18) { this.x = v; this.v = 0; this.k = k; this.c = c; this.target = v; }
  step(dt) { const a = this.k * (this.target - this.x) - this.c * this.v; this.v += a * dt; this.x += this.v * dt; return this.x; }
}

// Pointer in normalised coords (-1..1), smoothed. In capture mode the app drives it with a script.
export const pointer = { x: 0, y: 0, sx: 0, sy: 0, px: innerWidth / 2, py: innerHeight / 2, active: false };
if (!CAPTURE) {
  addEventListener('pointermove', e => {
    pointer.px = e.clientX; pointer.py = e.clientY; pointer.active = true;
    pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = -(e.clientY / innerHeight * 2 - 1);
  });
  document.addEventListener('pointerleave', () => { pointer.active = false; pointer.x = 0; pointer.y = 0; });
}

// run(update): update(t, dt) is called with fixed substeps.
export function run(update, render) {
  let simT = 0;
  const STEP = 1 / 120;
  function advanceTo(t) {
    if (t < simT - 1e-6) { simT = 0; update.reset && update.reset(); }
    while (simT + STEP <= t + 1e-9) { simT += STEP; update(simT, STEP); }
    render(simT);
  }
  if (CAPTURE) {
    window.__seek = t => advanceTo(t);
    advanceTo(0);
  } else {
    let last = performance.now(), t = 0;
    const loop = now => {
      const dt = clamp((now - last) / 1000, 0, .05); last = now; t += dt;
      advanceTo(t);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.__seek = advanceTo;
  }
}

export function onFontsReady(cb) {
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(cb, 60));
}

export function readConfig() {
  const el = document.getElementById('config');
  return JSON.parse(el.textContent);
}

export function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
