// Valley Scroll Journey — four photographic plates of one alpine valley (dawn, noon, dusk, night)
// joined into one continuous move. Each scroll step pushes the camera into the current plate
// (zoom + radial motion blur), rolls a mist wipe across the frame and settles on the next plate,
// while code-made mist, star twinkle, grain and pointer parallax keep every plate alive.
import * as THREE from 'three';
import { CAPTURE, REDUCED, clamp, lerp, ease, pointer, run, readConfig, webglOK } from './base.js';

const C = readConfig();
const $ = id => document.getElementById(id);
const CH = C.chapters, N = CH.length;
document.documentElement.style.setProperty('--accent', C.accent);

// ---------- DOM ----------
$('brand').textContent = C.brand;
$('links').innerHTML = C.nav.map(n => `<a href="#">${n}</a>`).join('');
$('book').textContent = C.cta_nav;
$('cta1').textContent = C.cta_primary;
$('cta2').textContent = C.cta_secondary;
$('hintText').textContent = C.hint;
$('items').innerHTML = CH.map((c, i) => `<button data-i="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${c.name}</span></button>`).join('');
const items = [...$('items').children];
let shownText = -1;
function setText(i) {
  if (i === shownText) return; shownText = i;
  const c = CH[i];
  $('chn').textContent = `${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  $('chl').textContent = `${c.name} · ${c.time}`;
  $('title').innerHTML = c.title.map(l => `<span class="ln"><span>${l}</span></span>`).join('');
  $('body').textContent = c.body;
  $('temp').textContent = c.temp;
  $('clock').textContent = c.time;
}
setText(0);

$('stage').style.backgroundImage = `url(${CH[0].image.wide})`;
if (!webglOK()) { document.documentElement.classList.add('nogl'); $('veil').style.opacity = 0; window.__ready = true; throw new Error('no webgl'); }

// ---------- renderer ----------
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: CAPTURE });
renderer.setPixelRatio(CAPTURE ? 1 : Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // plates are shown as authored, no colour conversion
renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

// ---------- plates ----------
function loadTex(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const t = new THREE.Texture(img);
      t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
      t.anisotropy = 4; t.needsUpdate = true; t.userData.aspect = img.width / img.height; res(t);
    };
    img.onerror = rej; img.src = src;
  });
}
const col = h => new THREE.Color(h);
const LOOK = CH.map(c => ({
  focus: c.image.focus ?? .6, focusPhone: c.image.focus_phone ?? .5,
  mist: c.mist ?? .3, mistCol: col(c.mist_color ?? '#c9d2dc'), stars: c.stars ?? 0, elev: c.elev ?? 0,
}));

const mat = new THREE.ShaderMaterial({
  uniforms: {
    tA: { value: null }, tB: { value: null }, iaA: { value: 1.78 }, iaB: { value: 1.78 },
    fA: { value: .6 }, fB: { value: .6 }, zA: { value: 1 }, zB: { value: 1 }, bA: { value: 0 }, bB: { value: 0 },
    k: { value: 0 }, sa: { value: 1.78 }, res: { value: new THREE.Vector2(1440, 810) }, time: { value: 0 },
    pan: { value: new THREE.Vector2() }, mist: { value: .3 }, mistCol: { value: new THREE.Color() },
    stars: { value: 0 }, flash: { value: 0 }, grain: { value: C.grain ?? .035 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: /* glsl */`
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D tA, tB; uniform float iaA, iaB, fA, fB, zA, zB, bA, bB, k, sa, time, mist, stars, flash, grain;
    uniform vec2 res, pan; uniform vec3 mistCol;
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 1.7; a *= .5; } return s; }
    // cover-fit window of the plate, centred on its focus column, zoomed and panned
    vec2 win(float ia, float focus, float zoom, out vec2 ctr, out vec2 size){
      vec2 s = sa > ia ? vec2(1., ia / sa) : vec2(sa / ia, 1.);
      s /= zoom; size = s;
      ctr = clamp(vec2(focus, .5) + pan * s, s * .5, 1. - s * .5);
      return ctr + (vUv - .5) * s;
    }
    vec3 plate(sampler2D t, float ia, float focus, float zoom, float blur){
      vec2 c, s; vec2 uv = win(ia, focus, zoom, c, s);
      vec3 acc = vec3(0.);
      for (int i = 0; i < 8; i++){ float f = 1. - blur * float(i) / 7.; acc += texture2D(t, c + (uv - c) * f).rgb; }
      vec3 base = acc / 8.;
      // star twinkle: small points brighter than their neighbours flicker, each on its own clock
      if (stars > .001){
        vec2 d = s / res * 1.6;
        float l0 = dot(texture2D(t, uv).rgb, vec3(.333));
        float ln = (dot(texture2D(t, uv + vec2(d.x, 0.)).rgb, vec3(.333)) + dot(texture2D(t, uv - vec2(d.x, 0.)).rgb, vec3(.333))
                  + dot(texture2D(t, uv + vec2(0., d.y)).rgb, vec3(.333)) + dot(texture2D(t, uv - vec2(0., d.y)).rgb, vec3(.333))) * .25;
        float star = smoothstep(.05, .18, l0 - ln) * smoothstep(.35, .6, uv.y);
        float tw = .5 + .5 * sin(time * (2.2 + 3. * h21(floor(uv * 900.))) + h21(floor(uv * 900.) + 7.) * 40.);
        base += base * star * stars * (tw - .35) * 1.6;
      }
      return base;
    }
    void main(){
      vec3 a = plate(tA, iaA, fA, zA, bA);
      vec3 col = a;
      float edge = 0.;
      if (k > .0001){
        vec3 b = plate(tB, iaB, fB, zB, bB);
        // mist wipe: rolls up from the valley floor through soft noise
        float n = fbm(vUv * vec2(3.2, 2.4) + vec2(time * .05, 0.)) * .58 + vUv.y * .42;
        float th = k * 1.36 - .18;
        float m = smoothstep(n - .16, n + .16, th);
        col = mix(a, b, m);
        edge = (1. - abs(m * 2. - 1.)) * sin(3.14159 * k);
      }
      // drifting valley mist, heavier low in the frame
      float mn = fbm(vec2(vUv.x * 2.3 + time * .018, vUv.y * 5.2 - time * .006));
      float band = smoothstep(.72, .05, vUv.y);
      float mm = clamp(mist * band * smoothstep(.35, .85, mn) * .55 + edge * .55 + flash * .25, 0., .85);
      col = mix(col, mistCol, mm);
      // grain + gentle vignette
      col += (h21(gl_FragCoord.xy + fract(time * 24.) * 97.) - .5) * grain;
      vec2 q = vUv - .5; col *= 1. - dot(q, q) * .35;
      gl_FragColor = vec4(col, 1.);
    }`,
  depthTest: false, depthWrite: false,
});
scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

// ---------- chapter state (snap scrolling) ----------
const DUR = REDUCED ? .01 : C.transition_seconds;
const st = { from: 0, to: 0, t0: -99 };
let now = 0;
function progressAt(t) { const k = clamp((t - st.t0) / DUR); return lerp(st.from, st.to, ease.inOutQuart(k)); }
function goTo(i) {
  i = clamp(i, 0, N - 1); if (i === st.to) return;
  if (now - st.t0 < DUR * .55) return; // let the current move breathe
  st.from = progressAt(now); st.to = i; st.t0 = now;
}
const SCRIPT = C.capture_script; // [[time, chapter], ...]
if (!CAPTURE) {
  let acc = 0, lastWheel = 0;
  addEventListener('wheel', e => { const tnow = performance.now(); if (tnow - lastWheel > 260) acc = 0; lastWheel = tnow; acc += e.deltaY; if (Math.abs(acc) > 40) { goTo(st.to + Math.sign(acc)); acc = 0; } }, { passive: true });
  addEventListener('keydown', e => { if (['ArrowDown', 'PageDown', ' ', 'ArrowRight'].includes(e.key)) goTo(st.to + 1); if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) goTo(st.to - 1); });
  let ty = null; addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => { if (ty === null) return; const d = ty - e.changedTouches[0].clientY; if (Math.abs(d) > 40) goTo(st.to + Math.sign(d)); ty = null; });
  items.forEach(b => b.addEventListener('click', () => goTo(+b.dataset.i)));
}

// ---------- plates per screen shape ----------
let WIDE = [], PHONE = [], portrait = false;
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false);
  mat.uniforms.sa.value = w / h; mat.uniforms.res.value.set(w, h);
  portrait = w / h < .8;
}
addEventListener('resize', resize); resize();

// ---------- frame ----------
const titleLines = () => [...document.querySelectorAll('#title .ln span')];
let si = 0;
function update(t, dt) {
  now = t;
  if (CAPTURE) {
    while (si < SCRIPT.length && t >= SCRIPT[si][0]) { st.from = progressAt(t); st.to = SCRIPT[si][1]; st.t0 = t; si++; }
    pointer.x = Math.sin(t * .7) * .35; pointer.y = Math.sin(t * .5 + 1) * .2;
  }
  const kp = 1 - Math.exp(-dt * 3); pointer.sx += (pointer.x - pointer.sx) * kp; pointer.sy += (pointer.y - pointer.sy) * kp;
}
update.reset = () => { st.from = 0; st.to = 0; st.t0 = -99; si = 0; pointer.sx = pointer.sy = 0; };

function render(t) {
  const p = progressAt(t);
  const f = clamp(p, 0, N - 1), i = Math.min(N - 2, Math.floor(f)), kk = f - i;
  const set = portrait ? PHONE : WIDE, A = LOOK[i], B = LOOK[i + 1], U = mat.uniforms;
  // a plate that is resting shows its whole chapter; mid-move, A is the plate we leave
  const leaving = kk > .0001;
  U.tA.value = set[i]; U.tB.value = set[i + 1];
  U.iaA.value = set[i].userData.aspect; U.iaB.value = set[i + 1].userData.aspect;
  U.fA.value = portrait ? A.focusPhone : A.focus; U.fB.value = portrait ? B.focusPhone : B.focus;
  const introMove = st.t0 < 0;
  const breathe = REDUCED ? 1.03 : 1.03 + .012 * Math.sin(t * .23 + i);
  const introZ = introMove && !REDUCED ? .1 * (1 - ease.outCubic(clamp(t / 2.4))) : 0;
  const push = REDUCED ? 0 : 1;
  U.zA.value = breathe * (1 + introZ) * (1 + .3 * push * ease.inCubic(kk));
  U.bA.value = .06 * push * ease.inCubic(kk);
  U.zB.value = breathe * (1 + .2 * push * (1 - ease.outCubic(kk)));
  U.bB.value = .05 * push * (1 - ease.outCubic(kk));
  U.k.value = leaving ? kk : 0;
  U.time.value = t;
  U.pan.value.set(REDUCED ? 0 : pointer.sx * .05, REDUCED ? 0 : pointer.sy * .03);
  U.mist.value = lerp(A.mist, B.mist, kk);
  U.mistCol.value.copy(A.mistCol).lerp(B.mistCol, kk);
  U.stars.value = REDUCED ? 0 : lerp(A.stars, B.stars, ease.inOutCubic(kk));
  U.flash.value = 0;

  // text: outgoing lines lift away, new chapter rises in
  const k = clamp((t - st.t0) / Math.max(DUR, .001));
  const outEnd = .38, inStart = .42;
  let target = st.to;
  if (k < inStart && st.t0 > 0) target = Math.round(st.from);
  setText(target);
  const ls = titleLines(), body = $('body'), kick = $('kicker');
  const intro = st.t0 < 0;
  ls.forEach((el, i) => {
    let y = 0, o = 1;
    if (intro) { const q = ease.outCubic(clamp((t - .35 - i * .12) / .9)); y = (1 - q) * 110; o = q; }
    else if (k < outEnd) { const q = ease.inCubic(clamp((k - i * .05) / (outEnd - .1))); y = -q * 110; o = 1 - q; }
    else if (k < 1) { const q = ease.outCubic(clamp((k - inStart - i * .07) / .45)); y = (1 - q) * 110; o = q; }
    if (REDUCED) y = 0;
    el.style.transform = `translate3d(0,${y.toFixed(2)}%,0)`; el.style.opacity = o.toFixed(3);
  });
  let bo = 1, by = 0;
  if (intro) { const q = ease.outCubic(clamp((t - .8) / .8)); bo = q; by = (1 - q) * 16; }
  else if (k < outEnd) { bo = 1 - clamp(k / .25); }
  else if (k < 1) { const q = ease.outCubic(clamp((k - .55) / .4)); bo = q; by = (1 - q) * 14; }
  body.style.opacity = bo; body.style.transform = `translate3d(0,${REDUCED ? 0 : by}px,0)`; kick.style.opacity = bo;
  document.querySelector('.ctas').style.opacity = intro ? clamp((t - 1) / .7) : 1;

  // chrome: index rail, readout, veil, hint
  items.forEach((b, j) => b.classList.toggle('on', Math.round(p) === j));
  const ih = $('items').getBoundingClientRect().height;
  $('fill').style.height = `${(p / (N - 1)) * ih}px`; $('rail').style.height = `${ih}px`;
  $('elev').textContent = `${(Math.round(lerp(A.elev, B.elev, ease.inOutCubic(kk)) / 10) * 10).toLocaleString('en-US')} m`;
  $('veil').style.opacity = REDUCED ? 0 : 1 - ease.outCubic(clamp(t / 1.1));
  const hint = $('hint'); hint.style.opacity = (1 - clamp(p * 3)) * clamp((t - 1.2) / .6);
  hint.lastChild.style.transform = `scaleY(${.35 + .65 * ((t * .8) % 1)})`;
  renderer.render(scene, camera);
}

Promise.all([...CH.map(c => loadTex(c.image.wide)), ...CH.map(c => loadTex(c.image.phone || c.image.wide))]).then(ts => {
  WIDE = ts.slice(0, N); PHONE = ts.slice(N);
  run(update, render);
  window.__ready = true;
});
