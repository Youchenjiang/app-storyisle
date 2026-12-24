// Friend Archipelago: a small 3D diorama you can drag, zoom and tap. Six scripted "moments" show the core loop.
// Rules of the world: every bridge is whole from day one and never goes dark; a recent photo swap adds a layer of
// lights and flags that fades gently back to a plain bridge; nobody is marked as neglected; layout is automatic.
import * as THREE from '../vendor/three.module.js';
import * as A from './art.js';
import { sfx, unlockAudio, setMuted, isMuted } from './sfx.js';
import { PHOTOS, selfie } from './photos.js';

const $ = (s) => document.querySelector(s);
const app = $('#app'), canvas = $('#scene'), labelsEl = $('#labels'), fxEl = $('#fx');
const P = A.PAL;
const hex = (c) => '#' + new THREE.Color(c).getHexString();

/* ---------- renderer, camera, light ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x245f72);
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);
const EL = 42 * Math.PI / 180;
const CAM_DIR = new THREE.Vector3(Math.cos(EL) / Math.SQRT2, Math.sin(EL), Math.cos(EL) / Math.SQRT2);
const R = new THREE.Vector3(1, 0, -1).normalize(), U = new THREE.Vector3(-1, 0, -1).normalize(); // screen-right and screen-up on the ground
const toWorld = (sx, sy, y = 0) => new THREE.Vector3().addScaledVector(R, sx).addScaledVector(U, sy).setY(y);
const HOME = { x: 0, y: 1.3, zoom: 24 };
const cam = { ...HOME }; let W = 1, H = 1;

const hemi = new THREE.HemisphereLight(0xe4eef0, 0xecd4a6, 1.7); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffeccf, 2.55); sun.castShadow = true; sun.shadow.autoUpdate = false; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target);
const SUN_DIR = new THREE.Vector3(-7, 12, 9).normalize();
const water = A.makeWater(); scene.add(water);
const shadowCatcher = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0.16 })); shadowCatcher.rotation.x = -Math.PI / 2; shadowCatcher.position.y = 0.02; shadowCatcher.receiveShadow = true; scene.add(shadowCatcher);

function resize() { W = app.clientWidth || window.innerWidth || 1; H = app.clientHeight || window.innerHeight || 1; renderer.setSize(W, H, false); }
new ResizeObserver(() => { resize(); if (typeof drew !== 'undefined' && drew && !manual) draw(); }).observe(app); resize();
function viewH() { return Math.max(cam.zoom, 11.5 / (W / H) * (cam.zoom / 25)); } // keep ~11.5 world units across on narrow phones
function updateCamera() {
  const vh = viewH(), a = W / H; camera.top = vh / 2; camera.bottom = -vh / 2; camera.left = -vh * a / 2; camera.right = vh * a / 2;
  const target = toWorld(cam.x, cam.y); camera.position.copy(target).addScaledVector(CAM_DIR, 90); camera.lookAt(target); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  sun.target.position.copy(target); sun.position.copy(target).addScaledVector(SUN_DIR, 60);
  const half = Math.min(46, Math.max(18, vh * 0.95)); const sc = sun.shadow.camera; sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 160; sc.updateProjectionMatrix();
  water.material.uniforms.center.value.copy(target);
}
const screenOf = (v) => { const p = v.clone().project(camera); return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * H }; };

/* ---------- time of day ---------- */
const TIMES = {
  day: { sun: 0xffeccf, sunI: 2.55, sky: 0xe4eef0, ground: 0xecd4a6, hemiI: 1.7, deep: 0x2c7387, shallow: 0x62b3b2, line: 0xe2f4ee, lineAmt: 0.55, glow: 0 },
  dusk: { sun: 0xffa074, sunI: 2.1, sky: 0xb7a2ee, ground: 0xf5ad88, hemiI: 1.4, deep: 0x384c85, shallow: 0x7c7fbd, line: 0xffd9c8, lineAmt: 0.45, glow: 0.85 },
  night: { sun: 0x9db4ff, sunI: 1.15, sky: 0x5567c4, ground: 0x364487, hemiI: 1.45, deep: 0x13214e, shallow: 0x223d86, line: 0x9fc0ff, lineAmt: 0.3, glow: 1 },
  dawn: { sun: 0xffc08a, sunI: 2.2, sky: 0xffd9c7, ground: 0xf2c79a, hemiI: 1.45, deep: 0x3b7d93, shallow: 0x8cc8bf, line: 0xfff2dc, lineAmt: 0.6, glow: 0.2 },
};
const tod = { glow: 0, name: 'day' };
const cA = new THREE.Color(), cB = new THREE.Color();
function applyTime(a, b, k) {
  const A1 = TIMES[a], B1 = TIMES[b]; const L = (x, y) => x + (y - x) * k; const C = (x, y) => cA.set(x).lerp(cB.set(y), k);
  sun.color.copy(C(A1.sun, B1.sun)); sun.intensity = L(A1.sunI, B1.sunI); hemi.color.copy(C(A1.sky, B1.sky)); hemi.groundColor.copy(C(A1.ground, B1.ground)); hemi.intensity = L(A1.hemiI, B1.hemiI);
  const u = water.material.uniforms; u.deep.value.copy(C(A1.deep, B1.deep)); u.shallow.value.copy(C(A1.shallow, B1.shallow)); u.line.value.copy(C(A1.line, B1.line)); u.lineAmt.value = L(A1.lineAmt, B1.lineAmt);
  scene.background.copy(u.deep.value).multiplyScalar(0.7); tod.glow = L(A1.glow, B1.glow);
}
function setTime(name, dur = 0) { const from = tod.name; tod.name = name; if (!dur) { applyTime(name, name, 1); return Promise.resolve(); } return tween(dur, k => applyTime(from, name, k), ease.inOut); }

/* ---------- tweens ---------- */
const ease = {
  lin: t => t, inOut: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out: t => 1 - Math.pow(1 - t, 3), in: t => t * t,
  back: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  elastic: t => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1,
};
const tweens = new Set(); let epoch = 0;
function tween(dur, fn, e = ease.inOut) { const my = epoch; return new Promise(res => { fn(e(0)); tweens.add({ t: 0, dur: Math.max(0.0001, dur), fn, e, res, my }); }); }
const wait = (s) => tween(s, () => {}, ease.lin);
function stepTweens(dt) { for (const tw of tweens) { if (tw.my !== epoch) { tweens.delete(tw); continue; } tw.t += dt; const k = Math.min(1, tw.t / tw.dur); tw.fn(tw.e(k)); if (k >= 1) { tweens.delete(tw); tw.res(); } } }
let camGen = 0; let actEnd = null;
function flyTo(to, dur = 1.1) { const from = { ...cam }; const t = { ...from, ...to }; const g = ++camGen; return tween(dur, k => { if (g !== camGen) return; cam.x = from.x + (t.x - from.x) * k; cam.y = from.y + (t.y - from.y) * k; cam.zoom = from.zoom + (t.zoom - from.zoom) * k; }, ease.inOut); }
function pop(obj, dur = 0.7, to = 1) { obj.visible = true; return tween(dur, k => { const s = Math.max(0.001, k) * to; obj.scale.set(s, s * (1 + 0.25 * Math.sin(Math.min(1, k) * Math.PI)), s); }, ease.elastic).then(() => obj.scale.setScalar(to)); }

/* ---------- world data ---------- */
const SKIN = [0xf2cfae, 0xe8bb94, 0xd3a077, 0xf6d9bf];
// what each person wears: hair style, top, bottoms and one thing they carry (set by the app, not by the player)
const LOOK = {
  you: { style: 'short', top: 'jacket', accent: 0xf6ecd9, pants: 0x4c5a78 },
  mei: { style: 'long', top: 'tee', bottom: 'skirt', pants: 0x4a4458, acc: 'tote', accent: 0xf6ecd9 },
  jay: { style: 'short', top: 'hoodie', pants: 0x3a3a44, acc: 'headphones' },
  ken: { style: 'short', top: 'shirt', accent: 0xf9f5ec, pants: 0xb7a37f, acc: 'backpack' },
  lin: { style: 'bob', top: 'jacket', accent: 0xf6ecd9, pants: 0x2f3140 },
  bo: { style: 'short', top: 'tee', bottom: 'shorts', pants: 0x2f3140 },
  sam: { style: 'beanie', top: 'jacket', accent: 0x33456a, pants: 0x6b5b4a, acc: 'backpack' },
  yu: { style: 'pony', top: 'hoodie', pants: 0x2f3140 },
  tina: { style: 'bun', top: 'tee', bottom: 'shorts', pants: 0x4c5a78, acc: 'tote', accent: 0x5d86b4 },
  leo: { style: 'cap', top: 'tee', bottom: 'shorts', pants: 0x8a8f98, accent: 0xe4b44c },
  nina: { style: 'bob', top: 'shirt', accent: 0xf9f5ec, bottom: 'skirt', pants: 0x6b4a3a },
  ann: { style: 'long', top: 'tee', pants: 0x4c5a78 },
};
// lit = you swapped photos recently, so the bridge wears its lights for a while. Unlit is simply a plain, whole bridge.
const friendData0 = () => [
  { id: 'mei', name: 'Mei', tag: 'food & trips', act: 'food', sx: -3.3, sy: 7.6, r: 2.35, shirt: P.pink, hair: 0x5b3a29, things: ['tree', 'lighthouse', 'cafe'], queue: ['stall', 'ferris'], lit: true, swaps: 86, treeLv: 3, fruit: P.pink },
  { id: 'jay', name: 'Jay', tag: 'game buddy', act: 'game', sx: 3.4, sy: 8.8, r: 2.2, shirt: P.orange, hair: 0x2b2b3a, things: ['tree', 'cafe'], queue: ['arcade', 'court'], ask: true, lit: false, swaps: 31, treeLv: 2, fruit: P.orange },
  { id: 'ken', name: 'Ken', tag: 'study buddy', act: 'study', sx: -3.8, sy: -6.2, r: 2.25, shirt: P.mint, hair: 0x3a2a22, things: ['tree', 'library', 'stall'], queue: ['cafe', 'torii'], lit: true, swaps: 64, treeLv: 3, fruit: P.yellow },
  { id: 'lin', name: 'Lin', tag: 'concerts & coffee', act: 'music', sx: 3.9, sy: -7.8, r: 2.1, shirt: P.blue, hair: 0x6b5a4a, things: ['tree', 'stage', 'cafe'], queue: ['camp'], lit: false, swaps: 40, treeLv: 2, fruit: P.pink },
  { id: 'bo', name: 'Bo', tag: 'basketball', act: 'sport', sx: -10.4, sy: 1.2, r: 1.9, shirt: P.red, hair: 0x222222, things: ['tree', 'court'], queue: ['stall'], lit: false, swaps: 22, treeLv: 2, fruit: P.orange },
  { id: 'sam', name: 'Sam', tag: 'road trips', act: 'trip', sx: 10.4, sy: 0.4, r: 2.0, shirt: P.yellow, hair: 0x7a4a2a, things: ['tree', 'camp', 'torii'], queue: ['lighthouse'], lit: true, swaps: 58, treeLv: 3, fruit: P.pink },
  { id: 'yu', name: 'Yu', tag: 'band mate', act: 'music', sx: -12, sy: 8.6, r: 1.9, shirt: P.purple, hair: 0x3b2f5a, things: ['tree', 'stage'], queue: ['cafe'], lit: false, swaps: 17, treeLv: 1, fruit: P.yellow },
  { id: 'tina', name: 'Tina', tag: 'travel pal', act: 'trip', sx: 11.6, sy: -7.6, r: 2.0, shirt: 0xf4efe4, hair: 0x8a5a3a, things: ['tree', 'ferris', 'lighthouse'], queue: ['torii'], lit: true, swaps: 49, treeLv: 3, fruit: P.orange },
  { id: 'leo', name: 'Leo', tag: 'new last month', act: 'sport', sx: 12, sy: 9.4, r: 1.75, shirt: P.navy, hair: 0x4a3a2a, things: ['tree'], queue: ['court'], lit: false, swaps: 6, treeLv: 0, fruit: P.pink },
  { id: 'nina', name: 'Nina', tag: 'coffee runs', act: 'coffee', sx: -12, sy: -6.6, r: 1.9, shirt: 0x4f8f8a, hair: 0x2f2f2f, things: ['tree', 'cafe'], queue: ['stall'], lit: false, swaps: 19, treeLv: 2, fruit: P.pink },
];
// Portrait phones get a tall layout (two side columns), chosen once at load, so the whole map fills the screen.
const PORT = W / H < 0.8;
const TALL = { mei: [-6.1, 6.7], jay: [5.9, 4.9], bo: [-6.5, -1.0], tina: [6.0, -3.2], ken: [-6.1, -8.0], sam: [0.5, 11.0], yu: [-4.9, 14.8], lin: [5.6, -10.9], leo: [5.7, 12.6], nina: [-4.6, -14.9] };
const ANN = PORT ? [0.5, -11.2] : [0.4, -14.4];
const friendData = () => { const L = friendData0(); if (PORT) L.forEach(f => { [f.sx, f.sy] = TALL[f.id]; }); return L; };
// whole-map view for the tall layout: fit the width, and fit the height left between the top bar and the bottom buttons
const mapZoom = () => { const a = W / H; if (a >= 0.8) return 36; return Math.min(66, Math.max(18.6 / a, 23.9 / Math.max(0.3, (H - 345) / H))); };
const MAPV = () => { const z = mapZoom(); return { x: -0.35, y: W / H < 0.8 ? -0.8 + 37.5 * z / H / Math.sin(EL) : 1.2, zoom: z }; };
if (PORT) { Object.assign(HOME, MAPV()); Object.assign(cam, HOME); app.classList.add('port'); }
const annData = () => ({ id: 'ann', name: 'Ann', tag: 'new friend', act: 'star', sx: ANN[0], sy: ANN[1], r: 1.9, shirt: P.yellow, hair: 0x4a2f22, things: [], queue: ['stall', 'court'], lit: false, isNew: true, swaps: 0, treeLv: 0, fruit: P.pink });
const SLOTS = [[-0.42, 0.34], [0.42, 0.38], [-0.52, -0.2], [0.54, -0.24], [0.02, 0.62]];
const THING_SCALE = 0.86;
const THING_KIND = { stall: 'food', cafe: 'coffee', arcade: 'game', library: 'study', lighthouse: 'trip', ferris: 'trip', camp: 'trip', torii: 'trip', court: 'sport', stage: 'music', tree: 'star' };

let world = null, friends = [], home = null, tickers = [], glowMats = [], beamMats = [];
const stats = { photos: 412 };

function collectGlow(obj) { obj.traverse(o => { const m = o.material; if (m && m.userData && m.userData.glow && !glowMats.includes(m)) glowMats.push(m); }); }
function seeded(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

function buildIslandBase(f, seedN) {
  const g = new THREE.Group(); g.position.copy(toWorld(f.sx, f.sy)); const terr = A.makeTerrain(f.r, seedN); g.add(terr);
  f.g = g; f.terr = terr; f.props = new THREE.Group(); g.add(f.props); f.slot = 0; f.dev = 1; f.pos = g.position; f.thingObjs = []; world.add(g); return g;
}
function local(f, sx, sy, y) { return new THREE.Vector3().addScaledVector(R, sx * f.r).addScaledVector(U, sy * f.r).setY(y); }
function setDeveloped(f, k) { // 0 = small sand islet, 1 = grown island
  f.dev = k; const u = f.terr.userData; const g = Math.max(0.001, k); u.grass.scale.set(g, Math.max(0.001, k), g); u.grass.visible = k > 0.01; const s = 0.62 + 0.38 * k; u.sand.scale.set(s, 1, s); u.sandRim.scale.set(s, 1, s);
}
function addThing(f, id, { hidden = false, lvl } = {}) {
  const make = A.THINGS[id]; const obj = id === 'tree' ? make(lvl ?? f.treeLv ?? 2, f.fruit) : make(); const ud0 = obj.userData; if (!ud0.tick) { A.bake(obj); }
  const s = SLOTS[f.slot % SLOTS.length]; f.slot++; obj.position.copy(local(f, s[0], s[1], f.terr.userData.yGrass)); obj.scale.setScalar(hidden ? 0.001 : THING_SCALE); obj.userData.id = id; obj.userData.photos = id === 'tree' ? f.swaps : 2 + ((f.swaps + f.slot * 7) % 9);
  f.props.add(obj); collectGlow(obj); if (obj.userData.tick) tickers.push(obj.userData.tick); if (obj.userData.beamMat) beamMats.push(obj.userData.beamMat); addPuffer(obj); if (id === 'tree') f.tree = obj; f.thingObjs.push(obj); return obj;
}
function addPuffer(obj) { const pf = obj.userData.puff; if (!pf) return; let acc = Math.random() * pf.every; tickers.push((t, dt) => { acc += dt; if (acc < pf.every) return; acc = 0; if (!obj.visible || obj.scale.x < 0.5 || !obj.parent) return; const wp = obj.localToWorld(pf.at.clone()); burst(wp, { n: 1, colors: [pf.color], speed: 0.1, up: pf.up || 0.7, life: 1.7, size: 0.09, gravity: -0.1, spread: 0.02, glow: 0 }); }); }
function decorate(f, rnd, n = 6) {
  const dec = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2; const onSand = rnd() < 0.35; const rr = onSand ? 0.95 + rnd() * 0.12 : 0.66 + rnd() * 0.06; const k = rnd();
    const o = onSand ? (k < 0.6 ? A.rock(0.6 + rnd() * 0.6) : A.bush(P.leafDark)) : (k < 0.45 ? A.flowers(rnd() < 0.5 ? P.pink : P.white) : k < 0.8 ? A.bush() : A.rock(0.5));
    o.position.set(Math.cos(a) * f.r * rr, onSand ? f.terr.userData.ySand : f.terr.userData.yGrass, Math.sin(a) * f.r * rr); o.rotation.y = rnd() * 6; dec.add(o);
  }
  f.props.add(dec); A.bake(dec); dec.traverse(o => { o.castShadow = false; }); return dec;
}
function addResident(f, opts) {
  const p = A.resident(opts); const c = local(f, 0.0, -0.5, f.terr.userData.yGrass); p.position.copy(c); p.rotation.y = Math.PI / 4; f.g.add(p);
  const st = { c, target: c.clone(), pause: 1 + Math.random() * 2, jump: 0, still: false, script: false }; p.userData.st = st; f.res = p;
  // a little bubble now and then shows what you two usually do together
  if (f.act) { const b = A.bubble(f.act); b.position.set(0, 0.92, 0); b.scale.setScalar(0.001); p.add(b); f.bub = b; const ph = Math.random() * 9; tickers.push((t) => { const u = (t + ph) % 9; const k = (st.showUntil || 0) > t ? 1 : st.script ? 0 : u < 0.3 ? u / 0.3 : u < 3.2 ? 1 : u < 3.45 ? 1 - (u - 3.2) / 0.25 : 0; b.visible = k > 0.01; b.scale.setScalar(0.48 * (k < 1 ? ease.back(Math.max(0, k)) : 1)); }); }
  tickers.push((t, dt) => {
    if (!p.parent || !p.visible) return; const ud = p.userData; if (st.script) return;
    if (st.jump > 0) { st.jump -= dt; p.position.y = c.y + Math.abs(Math.sin(st.jump * 9)) * 0.32; ud.arms(0.4); return; }
    ud.arms(0.24);
    if (st.still) { p.position.y = c.y; return; }
    if (st.pause > 0) { st.pause -= dt; p.position.y = c.y + Math.sin(t * 3 + ud.phase) * 0.012; p.rotation.y += (Math.PI / 4 - p.rotation.y) * Math.min(1, dt * 5); if (st.pause <= 0) { const a = Math.random() * 6.28, rr = Math.random() * 0.2 * f.r; st.target.set(c.x + Math.cos(a) * rr, c.y, c.z + Math.sin(a) * rr); } return; }
    const dx = st.target.x - p.position.x, dz = st.target.z - p.position.z, d = Math.hypot(dx, dz);
    if (d < 0.05) { st.pause = 1.2 + Math.random() * 2.5; return; }
    const sp = 0.55 * dt; p.position.x += dx / d * Math.min(sp, d); p.position.z += dz / d * Math.min(sp, d); p.position.y = c.y + Math.abs(Math.sin(t * 9 + ud.phase)) * 0.07; p.rotation.y = Math.atan2(dx, dz);
  });
  return p;
}
function cheer(f, s = 1.4) { if (!f || !f.res) return; if (f.res.userData.st.script) { if (f === home && home.at) hop(f.res, s); return; } f.res.userData.st.jump = s; }

function buildHome() {
  const f = { id: 'you', name: 'You', sx: 0, sy: 0, r: 2.6 }; buildIslandBase(f, 0.7); const yG = f.terr.userData.yGrass;
  const hs = A.bake(A.house()); hs.position.copy(local(f, 0.05, 0.42, yG)); f.props.add(hs); collectGlow(hs); f.chimney = hs.position.clone().add(new THREE.Vector3(0.3, 1.42, -0.2)).add(f.pos);
  const tr = A.bake(A.tree(3, P.coral)); tr.position.copy(local(f, -0.5, 0.18, yG)); f.props.add(tr);
  const dDir = new THREE.Vector3().addScaledVector(R, -0.139).addScaledVector(U, -0.99).normalize(); // the mail pier points at the open channel in front of your island
  const dk = A.bake(A.dock(10)); dk.position.copy(dDir).multiplyScalar(f.r * 0.9); dk.rotation.y = Math.atan2(dDir.x, dDir.z); f.props.add(dk); f.dockDir = dDir;
  f.dockEnd = f.pos.clone().addScaledVector(dDir, f.r * 0.9 + 1.75).addScaledVector(R, 0.85); // the mail boat moors beside the end of a long pier
  const mb = A.mailbox(); mb.position.copy(dDir).multiplyScalar(f.r * 0.9 + 1.8).setY(0.19); mb.rotation.y = Math.PI / 4; f.props.add(mb); f.mailbox = mb;
  [[-0.6, -0.3], [0.5, 0.05]].forEach(([x, y]) => { const l = A.bake(A.lampPost()); l.position.copy(local(f, x, y, yG)); f.props.add(l); collectGlow(l); });
  decorate(f, seeded(11), 8);
  f.act = 'heart'; addResident(f, { shirt: P.coral, hair: 0x2f2a3a, skin: SKIN[0], ...LOOK.you });
  const pole = A.cyl(0.025, 0.025, 1.0, 5, P.woodDark); const flag = A.box(0.34, 0.2, 0.02, P.coral, 0.18, 0.78, 0); const fg = new THREE.Group(); fg.add(pole, flag); fg.position.copy(local(f, 0.5, 0.5, yG)); f.props.add(fg);
  tickers.push((t) => { flag.rotation.y = Math.sin(t * 2.2) * 0.25; });
  let acc = 0; tickers.push((t, dt) => { acc += dt; if (acc > 0.7) { acc = 0; burst(f.chimney, { n: 1, colors: [0xffffff], speed: 0.12, up: 0.75, life: 2.3, size: 0.13, gravity: -0.12, spread: 0.02, glow: 0 }); } });
  return f;
}
function buildFriend(d, i) {
  const f = { ...d, queue: [...d.queue] }; buildIslandBase(f, 1.3 + i * 1.91); const yS = f.terr.userData.ySand;
  if (f.isNew) { // a new friend's island is small but not empty: a palm, a little dock and a campfire
    setDeveloped(f, 0); const pm = A.bake(A.palm()); pm.position.set(-0.3, yS, -0.1); f.props.add(pm); f.palm = pm;
    const cf = A.campfire(); cf.position.set(0.5, yS, 0.05); f.props.add(cf); f.campfire = cf; addPuffer(cf); tickers.push((t) => { cf.userData.fire.scale.set(1 + Math.sin(t * 9) * 0.12, 1 + Math.sin(t * 13) * 0.2, 1 + Math.cos(t * 11) * 0.12); });
    const dd = new THREE.Vector3().addScaledVector(R, -0.7).addScaledVector(U, -0.7).normalize(); const dk = A.bake(A.dock()); dk.scale.setScalar(0.8); dk.position.copy(dd).multiplyScalar(f.r * 0.5); dk.rotation.y = Math.atan2(dd.x, dd.z); f.props.add(dk); f.starter = [pm, cf, dk];
  } else { d.things.forEach(id => addThing(f, id)); decorate(f, seeded(i + 3), 5 + (f.swaps > 40 ? 3 : 0)); }
  f.skin = SKIN[i % SKIN.length]; const res = addResident(f, { shirt: f.shirt, hair: f.hair, skin: f.skin, ...(LOOK[f.id] || {}) });
  if (f.isNew) { res.position.set(0.05, yS, 0.55); res.userData.st.c.copy(res.position); res.userData.st.still = true; }
  // the bridge from home: always whole
  const dir = new THREE.Vector3().subVectors(f.pos, home.pos).setY(0).normalize(); f.dir = dir;
  const a = home.pos.clone().addScaledVector(dir, home.r * 0.98), b = f.pos.clone().addScaledVector(dir, -f.r * (f.isNew ? 0.72 : 0.98));
  f.bridgeG = A.makeBridge(a, b); world.add(f.bridgeG); collectGlow(f.bridgeG); const u = f.bridgeG.userData; u.lanterns.forEach(l => { l.sprite = A.glowSprite(P.glow, 1.5); l.sprite.position.copy(l.pos); l.sprite.visible = false; f.bridgeG.add(l.sprite); l.bulb.visible = false; });
  f.bridge = f.isNew ? 0 : 1; f.festK = 0;
  if (!f.isNew) { u.planks.forEach(p => p.visible = true); u.posts.forEach(p => p.visible = true); A.bake(u.gP); A.bake(u.gO); u.baked = true; } else u.gEnd.visible = false;
  setLit(f, f.lit ? 1 : 0);
  if (!f.isNew) { const sg = A.stones(3); sg.children.forEach(m => { const i = m.userData.i; const rr = [0.9, 0.7, 0.5][i]; m.position.copy(dir).multiplyScalar(-f.r * rr).setY((i === 0 ? f.terr.userData.ySand : f.terr.userData.yGrass) + 0.025); }); f.props.add(sg); A.bake(sg); }
  const hs = A.stones(2); hs.children.forEach(m => { const i = m.userData.i; m.position.copy(dir).multiplyScalar(home.r * [0.9, 0.72][i]).setY((i === 0 ? home.terr.userData.ySand : home.terr.userData.yGrass) + 0.025); }); home.props.add(hs); A.bake(hs);
  return f;
}
function setLit(f, v) { f.bridgeG.userData.lanterns.forEach(l => { l.on = v; }); f.lit = v > 0.5; f.festK = v; }

/* ---------- seasons: foliage and grass share materials, so one colour change repaints every island ---------- */
const SEASON = { winter: { leaf: 0xe4f1ee, leafDark: 0xc3dcd8, grass: 0xedf5f0, grassDark: 0xcde1da }, spring: { leaf: 0xeaa9bd, leafDark: 0xd690a8, grass: 0xb0cc86, grassDark: 0x90b470 }, summer: { leaf: P.leaf, leafDark: P.leafDark, grass: P.grass, grassDark: P.grassDark }, autumn: { leaf: 0xdd8f4a, leafDark: 0xc26d38, grass: 0xc2c47a, grassDark: 0xa5a862 } };
const seasonMats = { leaf: A.M(P.leaf), leafDark: A.M(P.leafDark), grass: A.M(P.grass), grassDark: A.M(P.grassDark) }; let seasonNow = 'summer';
function setSeason(name, dur = 0) { const to = SEASON[name]; if (!to) return; seasonNow = name; const keys = Object.keys(seasonMats); const from = keys.map(k => seasonMats[k].color.clone()); const dst = keys.map(k => new THREE.Color(to[k])); if (!dur) { keys.forEach((k, i) => seasonMats[k].color.copy(dst[i])); return; } return tween(dur, kk => { const t = Math.min(1, Math.max(0, kk)); keys.forEach((k, i) => seasonMats[k].color.copy(from[i]).lerp(dst[i], t)); }, ease.inOut); }
function snowfall(rounds = 22, per = 5, spread = 26) { for (let j = 0; j < rounds; j++) wait(j * 0.16).then(() => { for (let i = 0; i < per; i++) { const c = toWorld(cam.x + (Math.random() - 0.5) * spread, cam.y + (Math.random() - 0.5) * spread + 1); burst(c.setY(5 + Math.random() * 3), { n: 1, colors: [0xffffff], speed: 0.15, up: -1.6, life: 3.2, size: 0.07, gravity: 0.1, spread: 0.1, glow: 0.5 }); } }); }
function reset(over = {}) {
  epoch++; actEnd = null; tweens.clear(); setSeason('summer'); parts.splice(0).forEach(p => scene.remove(p.m)); if (stats.hold != null) { stats.photos = stats.hold; stats.hold = null; } app.classList.remove('compact'); app.classList.remove('yearing');
  if (world) { scene.remove(world); world.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  world = new THREE.Group(); scene.add(world); tickers = []; glowMats = []; beamMats = []; friends = []; labelsEl.innerHTML = ''; fxEl.innerHTML = ''; hideAsk();
  home = buildHome();
  const data = friendData().map(d => ({ ...d, ...(over[d.id] || {}) })); friends = data.map((d, i) => buildFriend(d, i));
  addAmbient(); mailBoat = A.mailBoat(); mailBoat.visible = false; world.add(mailBoat);
  syncWaterIsles(); buildLabels(); updateHud(); hideSheet(); $('.me h1').textContent = 'Your islands'; $('.me p').textContent = 'December 2026'; stats.as = null; $('#btn-mail .badge').style.display = '';
}
function addAmbient() {
  // sail boats wandering between the islands, and a few gulls
  (PORT ? [[1.6, 17.6, 1.5, 0], [-0.4, -18.0, 1.5, 2], [-1.6, 5.2, 1.0, 4]] : [[-7, 4, 2.2, 0], [7.5, -3.5, 1.8, 2], [1, 13.5, 2.0, 4]]).forEach(([sx, sy, rad, ph], i) => { const b = A.bake(A.boat(i % 2 ? P.coral : P.yellow)); world.add(b); tickers.push((t) => { const a = t * 0.12 + ph; const c = toWorld(sx, sy); b.position.set(c.x + Math.cos(a) * rad, 0.02 + Math.sin(t * 2 + ph) * 0.03, c.z + Math.sin(a) * rad * 1.3); b.rotation.y = -a + Math.PI; b.rotation.z = Math.sin(t * 1.7 + ph) * 0.06; }); });
  for (let i = 0; i < 3; i++) { const g = A.gull(); world.add(g); const ph = i * 0.55; tickers.push((t) => { const a = t * 0.16 + ph; const c = toWorld(Math.sin(t * 0.03) * 4, 2); g.position.set(c.x + Math.cos(a) * (9 + i), 5.2 + i * 0.4 + Math.sin(t + i) * 0.3, c.z + Math.sin(a) * (7 + i)); g.rotation.y = -a; const fl = Math.sin(t * 7 + i) * 0.55; g.userData.wl.rotation.z = fl; g.userData.wr.rotation.z = -fl; }); }
}
function syncWaterIsles() {
  const arr = water.material.uniforms.isles.value; const all = [home, ...friends]; for (let i = 0; i < 16; i++) { const f = all[i]; if (f && f.g.visible) arr[i].set(f.pos.x, f.pos.z, f.r * (f.id === 'you' ? 1 : (0.62 + 0.38 * f.dev)) * (f.rise ?? 1)); else arr[i].set(0, 0, 0); }
}
let mailBoat = null;

/* ---------- labels ---------- */
function stageOf(f) { return f.swaps === 0 ? 'Your bridge just opened' : `${f.swaps} photos together`; }
function makeLabel(f) { const el = document.createElement('button'); el.className = 'tag'; el.type = 'button'; el.style.setProperty('--dot', hex(f.shirt)); el.innerHTML = `<b>${f.name}</b><span></span>`; el.addEventListener('click', (e) => { e.stopPropagation(); if (!busy) focusFriend(f); }); labelsEl.appendChild(el); f.label = el; refreshLabel(f); }
function buildLabels() { friends.forEach(makeLabel); const h = document.createElement('div'); h.className = 'tag tag-home'; h.innerHTML = '<b>You</b>'; labelsEl.appendChild(h); home.label = h; }
function refreshLabel(f) { if (!f.label) return; f.label.querySelector('span').textContent = f.tag; f.label.classList.toggle('lit', !!f.lit); }
let topSafe = 96;
let farOn = false, cleanOn = false;
function placeLabels() {
  const askEl = $('#pick').classList.contains('open') ? $('#pick') : $('#sure').classList.contains('open') ? $('#sure') : $('#ask'); let askTop = 1e9; if (askEl.classList.contains('open')) askTop = askEl.getBoundingClientRect().top - app.getBoundingClientRect().top - 6;
  { const far = PORT ? cam.zoom > 30 : shortWide() && cam.zoom > 18; if (far !== farOn) { farOn = far; app.classList.toggle('far', far); } }
  [home, ...friends].forEach(f => { if (!f.label) return; const p = f.id === 'you' ? screenOf(f.pos.clone().addScaledVector(U, f.r * 0.42).setY(2.35)) : screenOf(f.pos.clone().addScaledVector(U, -f.r * (0.62 + 0.6 * (0.62 + 0.38 * f.dev)))); if (f.id === 'you') p.y -= 26;
    const ow = f.label.offsetWidth; if (ow) f.lw = ow; const hw = (f.lw || 80) / 2; const dxc = Math.abs(p.x - W / 2); const underBar = PORT && !cleanOn && ((p.y + 24 > H - 136 && dxc < 52 + hw) || (p.y + 24 > H - 100 && dxc < 128 + hw)); const vis = f.g.visible && !f.hideLabel && !(f.id === 'you' && focused) && p.x - hw > 2 && p.x + hw < W - 2 && p.y > topSafe && p.y < H - 8 && !underBar && p.y + 24 < askTop; f.label.style.display = vis ? '' : 'none'; if (vis) f.label.style.transform = `translate(-50%,0) translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; });
}
function updateHud() { $('#n-isles').textContent = 1 + friends.filter(f => f.g.visible).length; $('#n-photos').textContent = stats.as != null ? stats.as : stats.photos; }

/* ---------- particles and floating things ---------- */
const parts = [];
function burst(pos, { n = 12, colors = [0xffffff], speed = 2.2, up = 3, life = 0.8, size = 0.1, gravity = 7, spread = 0.4, glow = 0.25 } = {}) {
  for (let i = 0; i < n; i++) { const col = colors[i % colors.length]; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(size * (0.6 + Math.random() * 0.8), 0), A.M(col, { emissive: col, emissiveIntensity: glow })); const a = Math.random() * 6.28; const sp = speed * (0.4 + Math.random() * 0.8);
    m.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * spread, Math.random() * 0.2, (Math.random() - 0.5) * spread)); scene.add(m); parts.push({ m, v: new THREE.Vector3(Math.cos(a) * sp, up * (0.5 + Math.random() * 0.7), Math.sin(a) * sp), life, t: 0, gravity }); }
}
function stepParts(dt) { for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; p.v.y -= p.gravity * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += dt * 5; p.m.rotation.y += dt * 4; const k = 1 - p.t / p.life; p.m.scale.setScalar(Math.max(0.001, k < 0.4 ? k / 0.4 : 1)); if (p.t >= p.life || p.m.position.y < -0.2) { scene.remove(p.m); p.m.geometry.dispose(); parts.splice(i, 1); } } }
function ripple(pos, to = 3, dur = 1.1) { const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.copy(pos).setY(0.04); world.add(m); tween(dur, k => { m.scale.setScalar(0.3 + k * to); m.material.opacity = 0.9 * (1 - k); }, ease.out).then(() => { world.remove(m); m.geometry.dispose(); }); }
function dust(pos, n = 9) { burst(pos, { n, colors: [0xffffff, 0xf4e0a6], speed: 1.6, up: 1.2, life: 0.55, size: 0.13, gravity: 2 }); }
function sparkle(pos, n = 14) { burst(pos, { n, colors: [P.yellow, P.pink, P.mint, 0xffffff], speed: 2.4, up: 4.2, life: 0.95, size: 0.08, gravity: 8 }); }
function hearts(pos, n = 10) { burst(pos, { n, colors: [0xff6f91, 0xffa3b8, 0xffffff], speed: 1.2, up: 2.6, life: 1.3, size: 0.09, gravity: 1.5 }); }
function floatText(worldPos, text, cls = '') { const el = document.createElement('div'); el.className = 'float ' + cls; el.textContent = text; const p = screenOf(worldPos); el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; fxEl.appendChild(el); wait(1.9).then(() => el.remove()); }
function toast(text) { const el = $('#toast'); el.textContent = text; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); }
function flash() { const el = $('#flash'); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
const PHOTO = Object.fromEntries(Object.entries(PHOTOS).map(([k, v]) => [k, v[0]])); // one drawn photo per kind, for the small stamps
PHOTO.star = PHOTO.trip;
function flyPhoto(f, kind, pic) { // a polaroid flies from the camera button to the island
  const el = document.createElement('div'); el.className = 'polaroid fly'; el.innerHTML = `<div class="pic">${pic || photoOf(kind, stats.photos, f)}</div>`; const b = $('#btn-cam').getBoundingClientRect(), a = app.getBoundingClientRect(); const x0 = b.left - a.left + b.width / 2, y0 = b.top - a.top + b.height / 2;
  el.style.left = '0px'; el.style.top = '0px'; fxEl.appendChild(el); sfx.whoosh();
  return tween(0.85, k => { const p = screenOf(f.pos.clone().setY(1.2)); const x = x0 + (p.x - x0) * k, y = y0 + (p.y - y0) * k - Math.sin(k * Math.PI) * 150; const sc = k < 0.45 ? 0.4 + (k / 0.45) * 0.9 : 1.3 - ((k - 0.45) / 0.55) * 1.05; el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${sc}) rotate(${(-12 + k * 20).toFixed(1)}deg)`; }, ease.inOut).then(() => { el.remove(); burst(f.pos.clone().setY(1.0), { n: 6, colors: [0xffffff, P.yellow], speed: 1.2, up: 2, life: 0.4, size: 0.06, gravity: 5 }); });
}

/* ---------- the core loop: send a photo, something grows, the bridge lights up ---------- */
async function develop(f) { // the small sand islet turns into a green island
  sfx.thump(); ripple(f.pos, 3.4); await tween(0.9, k => { setDeveloped(f, k); syncWaterIsles(); }, ease.back);
  if (f.starter) { const [pm, cf, dk] = f.starter; pm.position.copy(local(f, -0.74, -0.42, f.terr.userData.ySand)); cf.position.copy(local(f, 0.3, -0.62, f.terr.userData.yGrass)); const dd = new THREE.Vector3().addScaledVector(R, -0.7).addScaledVector(U, -0.7).normalize(); dk.position.copy(dd).multiplyScalar(f.r * 0.88); }
  const st = f.res.userData.st; st.c.copy(local(f, 0.0, -0.5, f.terr.userData.yGrass)); st.still = false; f.res.position.copy(st.c); f.isNew = false; if (home.at === f && home.res.userData.st.script) home.res.position.copy(visitorSpot(f));
  const tr = addThing(f, 'tree', { hidden: true, lvl: 0 }); sfx.pop(); await pop(tr, 0.6, THING_SCALE); decorate(f, seeded(5), 4);
}
async function growThing(f, id) { // wind-up first: a gift crate drops in and wobbles, then it bursts into the building
  const obj = addThing(f, id, { hidden: true }); obj.visible = false; const lp = obj.position.clone(); const wp = obj.getWorldPosition(new THREE.Vector3());
  const cr = A.crate(); cr.position.copy(lp); f.props.add(cr); sfx.whoosh();
  await tween(0.42, k => { cr.position.y = lp.y + (1 - k) * 5.5; cr.rotation.y = (1 - k) * 2; }, ease.in); sfx.thump(); dust(wp.clone().setY(wp.y + 0.1), 10);
  await tween(0.22, k => { const q = Math.sin(k * Math.PI); cr.scale.set(1 + q * 0.3, 1 - q * 0.38, 1 + q * 0.3); }, ease.lin);
  for (let i = 0; i < 3; i++) { sfx.tok(i * 2); await tween(0.13, k => { cr.rotation.z = Math.sin(k * Math.PI * 2) * 0.2; cr.scale.setScalar(1 + 0.06 * (i + k)); }, ease.lin); }
  f.props.remove(cr); obj.visible = true; sfx.pop(); dust(wp.clone().setY(wp.y + 0.2), 12); sparkle(wp.clone().setY(wp.y + 1.0), 16); const pr = pop(obj, 0.85, THING_SCALE);
  await wait(0.15); floatText(wp.clone().setY(wp.y + 1.25), '+ ' + (A.THING_NAMES[id] || id), 'big'); cheer(f); if (f.bub) A.setBubble(f.bub, THING_KIND[id] || f.act); await pr; return obj;
}
async function growTree(f) { if (!f.tree) return; if ((f.treeLv || 0) >= 3) { const wp0 = f.tree.getWorldPosition(new THREE.Vector3()); sfx.pop(); sparkle(wp0.clone().setY(wp0.y + 1.2), 14); floatText(wp0.clone().setY(wp0.y + 1.8), 'Tree in full bloom', 'big'); cheer(f); f.tree.userData.photos = (f.tree.userData.photos || 0) + 1; await pop(f.tree, 0.6, THING_SCALE); return; } const lvl = Math.min(3, (f.treeLv || 0) + 1); f.treeLv = lvl; const old = f.tree; const nt = A.bake(A.tree(lvl, f.fruit)); nt.position.copy(old.position); nt.userData = { ...old.userData }; f.props.remove(old); f.props.add(nt); f.tree = nt; f.thingObjs[f.thingObjs.indexOf(old)] = nt; const wp = nt.getWorldPosition(new THREE.Vector3()); sfx.pop(); sparkle(wp.clone().setY(wp.y + 1.2), 10); floatText(wp.clone().setY(wp.y + 1.8), 'Tree grew', 'big'); cheer(f); await pop(nt, 0.6, THING_SCALE); }
async function layBridge(f) { // only for a brand-new friend: the whole bridge is laid at once, plank by plank from both shores
  const u = f.bridgeG.userData; const fresh = [...u.planks].sort((a, b) => a.userData.order - b.userData.order); let i = 0;
  for (const pl of fresh) { pl.visible = true; const y = pl.userData.y; tween(0.32, k => { pl.position.y = y + (1 - k) * 0.9; pl.scale.setScalar(0.6 + 0.4 * k); }, ease.back); sfx.tok(i++); if (i % 2 === 0) await wait(0.07); }
  u.posts.forEach(o => { o.visible = true; }); u.gEnd.visible = true; f.bridge = 1; await wait(0.3);
}
async function lightBridge(f) { // lanterns and flags come on from your shore to theirs
  const ls = [...f.bridgeG.userData.lanterns].sort((a, b) => a.t - b.t); let i = 0;
  for (const l of ls) { tween(0.4, k => { l.on = k; }, ease.back); if (i % 2 === 0) sfx.ding(i / 2); i++; burst(l.pos.clone(), { n: 3, colors: [P.glow, 0xffffff], speed: 0.8, up: 1.6, life: 0.5, size: 0.05, gravity: 4 }); if (i % 2 === 0) await wait(0.17); }
  tween(0.6, k => { f.festK = k; }, ease.back); f.lit = true; refreshLabel(f); updateHud(); sfx.chime(); cheer(f, 1.8); cheer(home, 1.8);
  floatText(f.bridgeG.userData.mid.clone().setY(1.5), 'Bridge lights on', 'big gold'); await wait(0.7);
}
async function refreshLights(f) { const ls = [...f.bridgeG.userData.lanterns].sort((a, b) => a.t - b.t); let i = 0; for (const l of ls) { burst(l.pos.clone(), { n: 2, colors: [P.glow, 0xffffff], speed: 0.8, up: 1.8, life: 0.5, size: 0.05, gravity: 4 }); if (++i % 2 === 0) { sfx.ding(i / 2); await wait(0.07); } } }
async function fadeLights(f, dur = 2.6) { await tween(dur, k => { f.bridgeG.userData.lanterns.forEach(l => { l.on = 1 - k; }); f.festK = 1 - k; }, ease.inOut); f.lit = false; refreshLabel(f); updateHud(); }
let askResolve = null;
function askKind(f, auto) { // the phone could not tell what the photo shows: one tap fixes it
  const el = $('#ask'); el.querySelector('.ask-photo').innerHTML = pickedPic || PHOTO.game; el.classList.add('open'); el.querySelectorAll('button').forEach(b => b.classList.remove('pressed'));
  return new Promise(res => { askResolve = (id) => { askResolve = null; sfx.tap(); el.classList.remove('open'); res(id); };
    if (auto) wait(auto).then(() => { if (!askResolve) return; const b = el.querySelector('button[data-k="arcade"]'); b.classList.add('pressed'); return wait(0.45); }).then(() => { if (askResolve) askResolve('arcade'); }); });
}
function hideAsk() { $('#ask').classList.remove('open'); askResolve = null; }
// You pick which photo goes to this friend. The card names the friend and shows how the phone sorted each photo.
const KIND_LABEL = { food: 'A meal', game: 'Game night', study: 'Studying', sport: 'Sport', music: 'Music', coffee: 'Coffee', trip: 'A trip' };
const KIND_THINGS = { food: ['stall'], game: ['arcade'], study: ['library'], sport: ['court'], music: ['stage'], coffee: ['cafe'], trip: ['lighthouse', 'camp', 'torii', 'ferris'] };
const KIND_SAYS = { food: 'a meal', game: 'game night', study: 'studying', sport: 'sport', music: 'music', coffee: 'coffee', trip: 'a trip' };
// photoOf: the i-th stand-in photo of a kind. The second one of every kind is a selfie of you and that friend.
const faceBody = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
function photoOf(kind, i = 0, f = null) {
  const base = PHOTOS[kind] || PHOTOS.food; const k = PHOTOS[kind] ? kind : 'food'; let list = base;
  if (f && f.id) list = [base[0], selfie({ arm: hex(SKIN[0]), body: faceBody(faceSVG({ hair: 0x2f2a3a, shirt: P.coral, skin: SKIN[0], ...LOOK.you })) }, { arm: hex(f.skin || SKIN[0]), body: faceBody(faceOf(f)) }, k), ...base.slice(1)];
  return list[((i % list.length) + list.length) % list.length];
}
let pickResolve = null, pickedPic = null;
function pickPhoto(f) { // laid out like the phone's own photo library: photos only, no tags
  const el = $('#pick'); el.querySelectorAll('.pick-who').forEach(n => { n.textContent = f.name; }); pickedPic = null;
  const first = KIND_LABEL[f.act] ? f.act : 'trip'; const rest = ['food', 'trip', 'game', 'coffee', 'study', 'sport', 'music'].filter(k => k !== first);
  const roll = [[first, 0], [rest[0], 0], [first, 1], [rest[1], 0], [rest[2], 0], [first, 2], [rest[3], 0], [rest[0], 2]];
  el.querySelector('.pick-row').innerHTML = roll.map(([k, i]) => `<button data-k="${k}" aria-label="${KIND_LABEL[k]}"><span class="pic">${photoOf(k, i, f)}</span></button>`).join('');
  el.classList.add('open');
  return new Promise(res => { pickResolve = (k) => { pickResolve = null; el.classList.remove('open'); res(k); }; });
}
// Right after you pick, the phone says what it thinks the photo shows and you confirm or change it. Nothing is sent before that.
let sureResolve = null;
function sureKind(f, guess, unsure) {
  const el = $('#sure'), row = el.querySelector('.sure-row'), txt = el.querySelector('.ask-top p'); el.querySelector('.ask-photo').innerHTML = pickedPic || PHOTO[guess];
  const choose = (lead) => { txt.innerHTML = `<b>${lead}</b><br>Tap what it shows.`; row.innerHTML = Object.keys(KIND_LABEL).filter(k => unsure || k !== guess).map(k => `<button data-k="${k}">${KIND_LABEL[k]}</button>`).join(''); };
  if (unsure) choose('Your phone is not sure what this is.');
  else { txt.innerHTML = `<b>Your phone thinks this is ${KIND_SAYS[guess]}.</b><br>Is that right?`; row.innerHTML = '<button class="yes" data-a="yes">Yes</button><button data-a="no">No, change it</button>'; }
  el.classList.add('open');
  return new Promise(res => { sureResolve = (b) => {
    if (b && b.dataset.a === 'no') { sfx.tap(); choose('What is in this photo?'); return; }
    sureResolve = null; if (b) { sfx.tap(); b.classList.add('pressed'); } el.classList.remove('open'); res(b ? (b.dataset.k || guess) : null); }; });
}
function hideSure() { $('#sure').classList.remove('open'); if (sureResolve) sureResolve(null); }
function hidePick() { $('#pick').classList.remove('open'); if (pickResolve) { const r = pickResolve; pickResolve = null; r(null); } }
async function bumpThing(f, obj) { // the island already has the building for this kind of photo: the photo joins it
  obj.userData.photos = (obj.userData.photos || 0) + 1; const wp = obj.getWorldPosition(new THREE.Vector3()); sfx.pop(); sparkle(wp.clone().setY(wp.y + 1.0), 10);
  floatText(wp.clone().setY(wp.y + 1.5), '+1 photo · ' + (A.THING_NAMES[obj.userData.id] || 'island'), 'big'); cheer(f); if (f.bub) A.setBubble(f.bub, THING_KIND[obj.userData.id] || f.act); await pop(obj, 0.6, THING_SCALE);
}
async function sendPhoto(f, { kind, autoAsk, onPick, picked, pic } = {}) {
  sfx.shutter(); flash(); stats.photos++; updateHud(); await flyPhoto(f, kind || f.act, pic);
  if (f.isNew) await develop(f);
  if (picked) { // the photo you chose decides what grows
    const have = (id) => f.thingObjs.find(o => o.userData.id === id); let id = null;
    if (f.ask && kind === 'game') { if (f.bub) A.setBubble(f.bub, 'star'); id = await askKind(f, autoAsk); f.ask = false; if (onPick) onPick(); }
    else { const opts = KIND_THINGS[kind] || []; id = opts.find(x => !have(x)) || opts[0] || null; }
    const qi = f.queue.indexOf(id); if (qi >= 0) f.queue.splice(qi, 1);
    const old = id && have(id);
    if (old) await bumpThing(f, old); else if (id && f.slot < SLOTS.length) await growThing(f, id); else await growTree(f);
  } else {
  let next = f.queue.shift();
  if (next && f.ask && next === 'arcade') { if (f.bub) { A.setBubble(f.bub, 'star'); } const pick = await askKind(f, autoAsk); next = pick; f.ask = false; if (onPick) onPick(); }
  if (next) await growThing(f, next); else await growTree(f);
  }
  f.swaps++;
  if (!f.lit) await lightBridge(f); else await refreshLights(f);
  refreshLabel(f); updateHud(); toast(`${f.name} gets this photo tomorrow morning`);
}
async function walk(res, pts, speed = 1.7, stop = () => false) { // scripted walk in world space
  const st = res.userData.st; st.script = true; world.attach(res); let from = res.position.clone();
  for (const to of pts) { if (stop()) return false; const d = from.distanceTo(to); const a = from.clone(); res.rotation.y = Math.atan2(to.x - a.x, to.z - a.z); await tween(d / speed, k => { if (stop()) return; res.position.lerpVectors(a, to, k); res.position.y += Math.abs(Math.sin(k * d * 5)) * 0.08; }, ease.lin); from = to.clone(); }
  return !stop();
}
// in free play your own resident runs across the bridge to stand with the friend you tapped
let visitId = 0;
function visitorSpot(f) { return f.g.localToWorld(f.res.userData.st.c.clone()).addScaledVector(R, 0.6); }
function poofHome() { stopAct(); const res = home.res, st = res.userData.st; if (!st.script) return; dust(res.position.clone(), 6); home.g.attach(res); res.position.copy(st.c); res.rotation.y = Math.PI / 4; st.script = false; st.pause = 0.6; home.at = null; res.userData.arms(0.24); }
async function visit(f, secs) {
  const id = ++visitId; const stop = () => id !== visitId; if (home.at === f) return; poofHome(); home.at = f;
  const u = f.bridgeG.userData; if (f.bridge < 1) return; const pt = (t) => u.a.clone().lerp(u.b, t).setY(u.yAt(t) + 0.05); const dest = visitorSpot(f);
  const ok = await walk(home.res, [pt(0.02), pt(0.98), dest], Math.max(2.6, u.len / 2.2), stop); if (!ok) return;
  home.res.rotation.y = Math.PI / 4; hop(home.res, 0.7); cheer(f, 0.7);
  if (home.bub && f.bub) { A.setBubble(home.bub, f.bub.userData.kind); home.res.userData.st.showUntil = f.res.userData.st.showUntil = T + 1.5; }
  await wait(1.5); if (stop() || home.at !== f) return; await actOut(f, secs);
}
/* ---------- acting it out: on a visit, the two of you do what you usually do together ---------- */
function stopAct() { if (actEnd) { const e = actEnd; actEnd = null; e(); } }
function actOut(f, secs = 5.2) {
  stopAct(); const a = home.res, b = f.res; if (!a || !b || !f.dev) return Promise.resolve(); const kind = f.act || 'star'; const ua = a.userData, ub = b.userData, sb = ub.st; const t0 = T, my = epoch; const props = []; let alive = true, nextFx = 0.35, done = () => {};
  sb.script = true; b.position.copy(sb.c); const ra = Math.PI / 4 - 0.85, rb = Math.PI / 4 + 0.85; a.rotation.set(0, ra, 0); b.rotation.set(0, rb, 0); const ya = a.position.y, yb = sb.c.y;
  const showB = kind === 'sport' ? 0 : T + secs; if (a.userData.st) a.userData.st.showUntil = showB; sb.showUntil = showB; if (home.bub && f.bub) { A.setBubble(home.bub, kind); A.setBubble(f.bub, kind); }
  const hold = (res, m) => { m.traverse(o => { o.castShadow = false; o.receiveShadow = false; }); res.add(m); props.push(m); return m; };
  const wp = (r) => r.getWorldPosition(new THREE.Vector3()); const s = Math.sin; const V = (x, y, z) => new THREE.Vector3(x, y, z);
  if (kind === 'food') [a, b].forEach(r => hold(r, A.cyl(0.09, 0.06, 0.06, 8, 0xfff4e0, 0, 0.41, 0.2)));
  if (kind === 'coffee') [a, b].forEach(r => hold(r, A.cyl(0.04, 0.033, 0.09, 8, 0xffffff, 0, 0.4, 0.2)));
  if (kind === 'game') [a, b].forEach(r => hold(r, A.box(0.16, 0.045, 0.08, 0x3a3f55, 0, 0.4, 0.2)));
  if (kind === 'study') [a, b].forEach(r => hold(r, A.box(0.2, 0.025, 0.14, 0xfff4e0, 0, 0.38, 0.19)));
  if (kind === 'trip') { const camG = new THREE.Group(); const lens = A.cyl(0.05, 0.05, 0.07, 10, 0xd9dde0, 0, 0, 0); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.06, 0.07); const glass = A.cyl(0.034, 0.034, 0.012, 10, 0x1f2333, 0, 0, 0); glass.rotation.x = Math.PI / 2; glass.position.set(0, 0.06, 0.111); camG.add(A.box(0.2, 0.12, 0.075, 0x2f3346, 0, 0, 0), lens, glass, A.box(0.06, 0.03, 0.05, 0x2f3346, -0.04, 0.12, 0), A.box(0.035, 0.02, 0.03, P.coral, 0.065, 0.12, 0), A.box(0.2, 0.025, 0.077, 0xd9dde0, 0, 0.085, 0)); camG.position.set(0, 0.5, 0.19); hold(a, camG); }
  let ballM = null; if (kind === 'sport') { ballM = A.ball(0.16, 0xf08a3c, 0, 0, 0, 1); ballM.castShadow = false; world.add(ballM); props.push(ballM); }
  const arms = (u, l, r = l) => u.arms(l, r);
  const tick = (t, dt) => { if (!alive) return; const e = T - t0; const fx = (every) => { if (e > nextFx) { nextFx = e + every; return true; } return false; };
    if (kind === 'food' || kind === 'coffee') { const amp = kind === 'food' ? 0.34 : 0.2; a.rotation.x = Math.max(0, s(e * 5)) * amp; b.rotation.x = Math.max(0, s(e * 5 + 2)) * amp; arms(ua, 0.3); arms(ub, 0.3); if (fx(0.7)) [a, b].forEach(r => burst(wp(r).add(V(0, 0.8, 0)), { n: 2, colors: [0xffffff], speed: 0.25, up: 1.0, life: 0.8, size: 0.06, gravity: -0.4, spread: 0.15, glow: 0.1 })); }
    else if (kind === 'sport') { const ph = (e / 0.95) % 2, k = ph < 1 ? ph : 2 - ph; const pa = wp(a), pb = wp(b); ballM.position.lerpVectors(pa, pb, k); ballM.position.y = Math.max(pa.y, pb.y) + 0.62 + s(Math.PI * (ph % 1)) * 0.7; ballM.rotation.x += dt * 9; a.position.y = ya + (k < 0.16 ? 0.16 : 0); b.position.y = yb + (k > 0.84 ? 0.16 : 0); arms(ua, k < 0.3 ? 0.42 : 0.24); arms(ub, k > 0.7 ? 0.42 : 0.24); }
    else if (kind === 'game') { [[a, ua, 0], [b, ub, 1.3]].forEach(([r, u, p]) => { r.rotation.z = s(e * 17 + p) * 0.07; arms(u, 0.26 + Math.max(0, s(e * 15 + p)) * 0.12, 0.26 + Math.max(0, -s(e * 15 + p)) * 0.12); }); if (fx(0.45)) { const mid = wp(a).lerp(wp(b), 0.5); burst(mid.setY(mid.y + 0.95), { n: 4, colors: [P.pink, P.yellow, 0x7fe3ff], speed: 1.1, up: 2.4, life: 0.6, size: 0.07, gravity: 6, spread: 0.3 }); } }
    else if (kind === 'music') { a.rotation.y = ra + s(e * 6) * 0.55; b.rotation.y = rb - s(e * 6) * 0.55; a.position.y = ya + Math.abs(s(e * 6)) * 0.15; b.position.y = yb + Math.abs(s(e * 6 + 0.6)) * 0.15; arms(ua, 0.3 + Math.max(0, s(e * 6)) * 0.14, 0.3 + Math.max(0, -s(e * 6)) * 0.14); arms(ub, 0.3 + Math.max(0, -s(e * 6)) * 0.14, 0.3 + Math.max(0, s(e * 6)) * 0.14); if (fx(0.5)) { const mid = wp(a).lerp(wp(b), 0.5); burst(mid.setY(mid.y + 1.0), { n: 3, colors: [0xb48cff, P.pink, 0xffffff], speed: 0.9, up: 2.2, life: 0.9, size: 0.07, gravity: 2.5, spread: 0.5 }); } }
    else if (kind === 'study') { a.rotation.x = 0.26 + s(e * 1.4) * 0.04; b.rotation.x = 0.26 + s(e * 1.4 + 1.5) * 0.04; arms(ua, 0.28); arms(ub, 0.28); if (fx(1.5)) { const who = Math.floor(e / 1.5) % 2 ? a : b; burst(wp(who).add(V(0, 1.15, 0)), { n: 5, colors: [P.yellow, 0xffffff], speed: 0.8, up: 1.6, life: 0.6, size: 0.06, gravity: 4, spread: 0.1, glow: 0.6 }); who.position.y += 0.0; } }
    else if (kind === 'trip') { arms(ua, 0.335); const ph = e % 1.3; b.position.y = yb + (ph > 0.9 ? Math.abs(s((ph - 0.9) / 0.4 * Math.PI)) * 0.22 : 0); arms(ub, ph > 0.8 ? 0.42 : 0.24); b.rotation.y = Math.PI / 4 + 0.3; if (fx(1.3)) { sfx.shutter(); burst(wp(a).add(V(0, 0.55, 0)), { n: 7, colors: [0xffffff], speed: 1.8, up: 0.8, life: 0.28, size: 0.07, gravity: 0, spread: 0.1, glow: 1 }); } }
    else { a.rotation.z = s(e * 2) * 0.09; b.rotation.z = s(e * 2 + 1) * 0.09; if (fx(0.9)) { const mid = wp(a).lerp(wp(b), 0.5); burst(mid.setY(mid.y + 1.6), { n: 3, colors: [P.yellow, 0xffffff], speed: 0.5, up: 1.2, life: 1.0, size: 0.05, gravity: 0.6, spread: 0.9, glow: 0.8 }); } }
    if (e > secs) { const mid = wp(a).lerp(wp(b), 0.5); hearts(mid.setY(mid.y + 1.0), 8); finish(); cheer(f, 0.9); hop(a, 0.9); }
  };
  const finish = () => { if (!alive) return; alive = false; props.forEach(m => { if (m.parent) m.parent.remove(m); m.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }); if (my === epoch) { a.rotation.set(0, Math.PI / 4, 0); b.rotation.set(0, Math.PI / 4, 0); a.position.y = ya; b.position.y = yb; arms(ua, 0.24); arms(ub, 0.24); sb.script = false; sb.pause = 1.2; } if (actEnd === finish) actEnd = null; if (my === epoch) done(); };
  tickers.push(tick); actEnd = finish; return new Promise(r => { done = r; });
}
function hop(res, dur = 1.2) { const y0 = res.position.y; const ud = res.userData; return tween(dur, k => { res.position.y = y0 + Math.abs(Math.sin(k * Math.PI * Math.round(dur * 3))) * 0.3; ud.arms(k < 1 ? 0.4 : 0.24); }, ease.lin); }
async function meetOnBridge(f) { // you and your friend walk out and meet in the middle
  const u = f.bridgeG.userData; const pt = (t) => u.a.clone().lerp(u.b, t).setY(u.yAt(t) + 0.05); const gap = 0.36 / u.len;
  await Promise.all([walk(home.res, [pt(0.02), pt(0.5 - gap)]), walk(f.res, [pt(0.98), pt(0.5 + gap)])]);
  home.res.rotation.y = f.res.rotation.y = Math.PI / 4; sfx.chime(); hearts(pt(0.5).setY(1.3), 12);
  await tween(1.5, k => { const j = Math.abs(Math.sin(k * Math.PI * 4)) * 0.28; home.res.position.y = pt(0.5 - gap).y + j; f.res.position.y = pt(0.5 + gap).y + j; [home.res, f.res].forEach(r => { r.userData.arms(0.4); }); }, ease.lin);
}

/* ---------- friend sheet ---------- */
// A small portrait that matches the person on the island: same hair style, skin, top colour and headwear.
function faceSVG({ hair = 0x333333, shirt = P.coral, skin = SKIN[0], style = 'short', acc = null, accent = P.cream, cap = null } = {}) {
  const H = hex(hair), S = hex(shirt), K = hex(skin), C = hex(cap || accent); let back = '', top = '', extra = '';
  const fringeShort = `<path d="M12.4 17.6c2.5-.3 6-1.8 8.2-4.6 1.5 2.3 4.3 3.9 7 4.4-.6-4.3-3.6-7-7.6-7s-7.2 2.9-7.6 7.2z" fill="${H}"/>`;
  const fringePart = `<path d="M12.2 19c.2-5.2 3.5-8.9 7.8-8.9s7.6 3.7 7.8 8.9c-1.9-2.6-4.3-4.6-6.6-5.6-2.6 2.3-5.8 4.4-9 5.6z" fill="${H}"/>`;
  const cropBack = `<circle cx="20" cy="16.2" r="9.6" fill="${H}"/>`;
  if (style === 'long') { back = `<path d="M9.6 17.2a10.4 10.4 0 0 1 20.8 0V33a2 2 0 0 1-2 2H11.6a2 2 0 0 1-2-2z" fill="${H}"/>`; top = fringePart; }
  else if (style === 'bob') { back = `<path d="M9.4 17.4a10.6 10.6 0 0 1 21.2 0v6.8a3 3 0 0 1-3 3H12.4a3 3 0 0 1-3-3z" fill="${H}"/>`; top = fringePart; }
  else if (style === 'bun') { back = `<circle cx="20" cy="5.8" r="4.3" fill="${H}"/>` + cropBack; top = fringePart; }
  else if (style === 'pony') { back = `<path d="M27.5 12.5c5.5 1 6.5 8.5 4.2 15.5-2.2-1.5-3.8-5.500-4.7-10z" fill="${H}"/>` + cropBack; top = fringePart; }
  else if (style === 'cap') { back = `<circle cx="20" cy="17" r="9" fill="${H}"/>`; top = `<path d="M10.6 15.8a9.4 9.4 0 0 1 18.8 0z" fill="${C}"/><rect x="19" y="14.3" width="14.5" height="2.6" rx="1.3" fill="${C}"/>`; }
  else if (style === 'beanie') { back = `<circle cx="20" cy="17" r="9" fill="${H}"/>`; top = `<path d="M10.3 15.6a9.7 10.7 0 0 1 19.4 0z" fill="${C}"/><rect x="9.8" y="13.6" width="20.4" height="3.4" rx="1.7" fill="${C}" opacity=".82"/><circle cx="20" cy="4.6" r="2" fill="${C}"/>`; }
  else { back = cropBack; top = fringeShort; }
  if (acc === 'headphones') extra = `<path d="M10.8 19a9.2 9.6 0 0 1 18.4 0" fill="none" stroke="#34314a" stroke-width="1.7"/><rect x="9" y="17.4" width="3.4" height="5.6" rx="1.6" fill="#34314a"/><rect x="27.6" y="17.4" width="3.4" height="5.6" rx="1.6" fill="#34314a"/>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="41" rx="15" ry="11" fill="${S}"/>${back}<rect x="17" y="25" width="6" height="7" rx="2" fill="${K}" style="filter:brightness(.93)"/><circle cx="20" cy="19" r="7.7" fill="${K}"/>${top}<circle cx="17" cy="20.2" r="1.05" fill="#34314a"/><circle cx="23" cy="20.2" r="1.05" fill="#34314a"/>${extra}</svg>`;
}
const faceOf = (f) => faceSVG({ hair: f.hair, shirt: f.shirt, skin: f.skin, ...(LOOK[f.id] || {}) });
{ const me = $('.me .face'); if (me) me.innerHTML = faceSVG({ hair: 0x2f2a3a, shirt: P.coral, skin: SKIN[0], ...LOOK.you }); }
let focused = null;
function showSheet(f) {
  focused = f; const s = $('#sheet'); s.querySelector('.s-name').textContent = f.name; s.querySelector('.s-tag').textContent = f.tag; s.querySelector('.s-face').innerHTML = faceOf(f); s.querySelector('.s-face').style.setProperty('--hair', hex(f.hair)); s.querySelector('.s-face').style.setProperty('--shirt', hex(f.shirt));
  s.querySelector('.s-things').innerHTML = f.thingObjs.length ? f.thingObjs.map((o, i) => `<button data-i="${i}">${A.THING_NAMES[o.userData.id]}</button>`).join('') : '<span>A palm, a dock and a campfire so far</span>';
  s.querySelector('.s-stage').textContent = stageOf(f);
  s.querySelector('.s-next').textContent = `Only you and ${f.name} can see this island.`;
  s.classList.add('open'); app.classList.add('sheet-open');
}
function hideSheet() { focused = null; $('#sheet').classList.remove('open'); app.classList.remove('sheet-open'); }
const shortWide = () => W > H && H <= 520; // a phone held sideways
const focusView = (f) => shortWide() ? { x: f.sx - 3.6, y: f.sy - 0.4, zoom: 13.5 } : { x: f.sx, y: f.sy - 3.4, zoom: 14 };
async function focusFriend(f) { if (typeof hintOn !== 'undefined' && hintOn) { hintOn = false; caption(''); } sfx.tap(); showSheet(f); visit(f); await flyTo(focusView(f), 0.8); }
async function goHome() { hideSheet(); visitId++; poofHome(); await flyTo(HOME, 0.9); }
function showPhotos(f, obj) { // which photos built this building
  fxEl.querySelectorAll('.built').forEach(e => e.remove()); sfx.page(); const wp = obj.getWorldPosition(new THREE.Vector3()); const p = screenOf(wp.clone().setY(wp.y + 1.7)); const kind = THING_KIND[obj.userData.id] || f.act; const n = Math.min(3, obj.userData.photos);
  const el = document.createElement('div'); el.className = 'built'; el.style.left = Math.max(120, Math.min(W - 120, p.x)) + 'px'; el.style.top = Math.max(300, p.y) + 'px';
  el.innerHTML = `<div class="fan">${Array.from({ length: n }, (_, i) => `<div class="polaroid" style="--rot:${(i - (n - 1) / 2) * 9}deg;--i:${i}"><div class="pic">${photoOf(kind, i, f)}</div></div>`).join('')}</div><p><b>${A.THING_NAMES[obj.userData.id]}</b> built by ${obj.userData.photos} photos with ${f.name}</p>`;
  fxEl.appendChild(el); pop(obj, 0.5, THING_SCALE); wait(5).then(() => { el.classList.add('out'); return wait(0.5); }).then(() => el.remove());
}

/* ---------- moments ---------- */
let busy = false;
function caption(html) { const el = $('#caption'); if (!html) { el.classList.remove('show'); topSafe = 96; return; } el.innerHTML = html; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); topSafe = Math.max(96, el.offsetTop + el.offsetHeight + 6); }
function setChip(name) { document.querySelectorAll('#moments button').forEach(b => { b.classList.toggle('on', b.dataset.m === name); if (b.dataset.m === name) { const nav = b.parentElement; nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } }); }
const byId = (id) => friends.find(f => f.id === id);
const MOMENTS = {
  async 'friend-view'() { // privacy in one picture: you see the whole map, a friend sees only the island you two share
    reset(); setTime('day'); const mei = byId('mei'); const a = W / H; const tall = a < 0.8; if (PORT) Object.assign(cam, MAPV(), { zoom: mapZoom() * 0.86 }); else { cam.x = 0; cam.y = 1.2; cam.zoom = (tall ? Math.min(74, 31.5 / a) : 27) * 0.86; } app.classList.add('compact');
    caption('<b>Only you</b> see this whole map.'); await flyTo(PORT ? MAPV() : { x: 0, y: 1.2, zoom: tall ? Math.min(74, 31.5 / a) : 27 }, 2.4); await wait(0.5);
    caption('Mei sees just <b>the island you two share.</b>'); $('.me h1').textContent = 'What Mei sees'; $('.me p').textContent = 'on her phone'; stats.as = mei.swaps; updateHud(); const others = friends.filter(f => f !== mei).sort((p, q) => Math.hypot(q.sx, q.sy) - Math.hypot(p.sx, p.sy));
    others.forEach((f, i) => wait(i * 0.07).then(() => { f.hideLabel = true; if (i % 3 === 0) sfx.splash(); ripple(f.pos, 2.6, 0.8); return tween(0.55, k => { const y = -2.3 * Math.min(1, k); f.g.position.y = y; f.bridgeG.position.y = y; f.rise = Math.max(0.001, 1 - k); syncWaterIsles(); }, ease.in); }).then(() => { f.g.visible = false; f.bridgeG.visible = false; syncWaterIsles(); updateHud(); }));
    await wait(0.9); app.classList.remove('compact'); await flyTo({ x: mei.sx * 0.5, y: mei.sy * 0.5 - (tall ? 0.3 : 0.4), zoom: PORT ? (tall ? 28 : 17) : tall ? 19 : 15 }, 1.8); cheer(home, 1.4); cheer(mei, 1.4); const mid = mei.bridgeG.userData.mid.clone(); hearts(mid.setY(1.4), 10); sfx.chime(); await wait(2.0);
  },
  async 'new-friend'() {
    reset(); setTime('day'); const ann = buildFriend(annData(), friends.length); friends.push(ann); makeLabel(ann); ann.g.visible = false; ann.hideLabel = true; ann.rise = 0.001; syncWaterIsles(); updateHud();
    caption('<b>Ann added you.</b> A new island is on its way.'); await flyTo({ x: 0.2, y: ANN[1] + 3.0, zoom: 17 }, 1.4); await wait(0.3);
    for (let i = 0; i < 3; i++) { ripple(ann.pos, 1.6 + i * 0.5, 0.9); sfx.tok(i); await wait(0.22); }
    ann.g.visible = true; ann.g.position.y = -1.6; sfx.splash(); ripple(ann.pos, 4.2, 1.4); burst(ann.pos.clone().setY(0.2), { n: 22, colors: [0xffffff, 0xbdefff, 0x8fdcf0], speed: 3, up: 5, life: 1.0, size: 0.1, gravity: 9, spread: 1.6 });
    const lay = layBridge(ann); flyTo({ x: 0.2, y: ANN[1] + 6.4, zoom: 22 }, 2.2);
    await tween(1.0, k => { ann.g.position.y = -1.6 + 1.6 * k; ann.rise = Math.max(0.001, Math.min(1, k)); syncWaterIsles(); }, ease.back);
    ann.rise = 1; syncWaterIsles(); ann.hideLabel = false; ann.label.classList.add('drop'); sfx.pop(); cheer(ann, 1.6); updateHud(); floatText(ann.pos.clone().setY(2.2), '+1 island', 'big'); await lay; await wait(0.6);
    caption('A small island. <b>The bridge is there from day one.</b>'); cheer(home, 1.4); cheer(ann, 1.4); await wait(2.4);
  },
  async build() {
    reset(); setTime('day'); const mei = byId('mei'); caption('You send Mei a photo of <b>dinner</b>.'); await flyTo(PORT ? { x: mei.sx + 0.2, y: mei.sy + 1.2, zoom: 11 } : { x: mei.sx + 0.9, y: mei.sy - 2.8, zoom: 15 }, 1.3); await wait(0.4);
    await sendPhoto(mei, { kind: 'food' }); caption('Meals grow a <b>noodle stall</b>. Sport grows a court.'); await wait(1.6); caption('Then you walk over and <b>eat there together.</b>'); await visit(mei, 3.6); await wait(0.9);
  },
  async bridge() {
    reset({ mei: { lit: false }, sam: { lit: false }, tina: { lit: false }, ken: { lit: false }, lin: { lit: false }, bo: { lit: false }, jay: { lit: false } }); setTime('day'); const lin = byId('lin'); caption('Now <b>send Lin a photo.</b>'); await flyTo(PORT ? { x: lin.sx * 0.62, y: lin.sy * 0.5 - 1.0, zoom: 17.5 } : { x: 1.9, y: -4.9, zoom: 16.5 }, 1.3); setTime('dusk', 2.0); await wait(1.3);
    sfx.shutter(); flash(); stats.photos++; updateHud(); await flyPhoto(lin, 'music'); lin.swaps++; caption('Your bridge to Lin <b>lights up.</b>'); await lightBridge(lin); await meetOnBridge(lin); await wait(0.9);
    caption('The lights fade. <b>The bridge always stays.</b>'); setTime('day', 2.6); await fadeLights(lin, 2.8); await wait(0.4);
  },
  async label() {
    reset(); setTime('day'); const jay = byId('jay'); caption('Your phone sorts each photo. <b>If unsure, it asks.</b>'); await flyTo(PORT ? { x: jay.sx - 1.2, y: jay.sy - 2.0, zoom: 17 } : shortWide() ? { x: jay.sx - 4.2, y: jay.sy - 0.6, zoom: 14 } : { x: jay.sx - 0.6, y: jay.sy - 2.0, zoom: 15 }, 1.3); await wait(0.4);
    await sendPhoto(jay, { kind: 'game', autoAsk: 2.2, onPick: () => caption('<b>One tap</b> and game night grows an arcade.') }); await wait(0.8);
  },
  async mail() {
    reset(); setTime('night'); caption('Photos arrive <b>the next morning</b>, like film.'); cam.x = 0; cam.y = -3.6; cam.zoom = 15.5; await wait(1.0); setTime('dawn', 3.2);
    const end = home.dockEnd.clone(); const start = end.clone().addScaledVector(U, -13.5); mailBoat.visible = true; mailBoat.position.copy(start); const dir = new THREE.Vector3().subVectors(end, start).normalize(); mailBoat.rotation.y = Math.atan2(dir.x, dir.z) - Math.PI / 2;
    sfx.horn(); let last = 0; await tween(4.2, k => { mailBoat.position.copy(start).lerp(end, k); mailBoat.position.y = Math.sin(k * 30) * 0.03; mailBoat.rotation.z = Math.sin(k * 24) * 0.05; if (k - last > 0.05 && k < 0.95) { last = k; ripple(mailBoat.position.clone().addScaledVector(dir, -0.5), 0.9, 0.9); } }, ease.out);
    caption('Good morning. <b>The mail boat is here.</b>'); sfx.bell();
    const env = A.box(0.3, 0.2, 0.03, 0xfff7e6); const seal = A.box(0.08, 0.08, 0.035, P.coral, 0, 0.06, 0); const eg = new THREE.Group(); eg.add(env, seal); world.add(eg); const from = mailBoat.position.clone().setY(0.9); const to = home.mailbox.getWorldPosition(new THREE.Vector3()).setY(1.35);
    for (let i = 0; i < 3; i++) { sfx.pop(); await tween(0.55, k => { eg.position.copy(from).lerp(to, k); eg.position.y += Math.sin(k * Math.PI) * 1.6; eg.rotation.y = k * 6; eg.scale.setScalar(1.4 - 0.5 * k); }, ease.inOut); sparkle(to.clone(), 6); }
    world.remove(eg); home.mailbox.userData.flag.rotation.x = -1.2; cheer(home, 1.6); await wait(0.9); openMail();
  },
  async year() { // the whole year in about ten seconds: islands rise, buildings pop, bridges light up and settle
    reset(); setTime('day'); const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; const M = 0.85;
    const arrive = { mei: 1.0, ken: 1.5, sam: 2.1, tina: 2.9, lin: 3.6, jay: 4.5, bo: 5.5, nina: 7.0, yu: 8.1, leo: 10.2 }; const finalLit = {};
    friends.forEach(f => { finalLit[f.id] = f.lit; f.g.visible = false; f.hideLabel = true; f.bridgeG.visible = false; setLit(f, 0); f.lit = false; f.thingObjs.forEach(o => { o.visible = false; }); });
    syncWaterIsles(); updateHud(); const dateEl = $('.me p'); dateEl.textContent = 'January 2026'; setSeason('winter');
    wait(1.0 + 1.6 * M).then(() => setSeason('spring', 1.3)); wait(1.0 + 4.7 * M).then(() => setSeason('summer', 1.3)); wait(1.0 + 7.9 * M).then(() => setSeason('autumn', 1.3)); wait(1.0 + 10.6 * M).then(() => { setSeason('winter', 1.3); snowfall(22); });
    const a = W / H; const tall = a < 0.8; cam.x = 0; cam.y = 1.3; cam.zoom = 24; caption('January. <b>One island: yours.</b>'); const z = tall ? Math.min(74, 31.5 / a) : Math.max(27, 30 / a * 0.9); app.classList.add('compact'); app.classList.add('yearing'); const big = $('#month'); big.innerHTML = '<b>January</b><span>0 photos</span>'; flyTo(PORT ? MAPV() : { x: 0, y: tall ? 1.6 : 1.2, zoom: z }, 2.4); const total = stats.photos; stats.hold = total; stats.photos = 0; updateHud(); wait(1.0 + 1.0 * M).then(() => tween(11 * M, k => { stats.photos = Math.round(total * Math.min(1, k)); updateHud(); big.lastChild.textContent = stats.photos + ' photos'; }, ease.lin));
    await wait(1.0);
    for (let m = 0; m < 12; m++) wait(m * M).then(() => { dateEl.textContent = MONTHS[m] + ' 2026'; big.firstChild.textContent = MONTHS[m]; if (m === 1) caption('Each friend arrives as <b>a small island.</b>'); if (m === 5) caption('Every photo <b>builds something.</b>'); if (m === 9) caption('Seasons turn. <b>The bridges stay.</b>'); });
    friends.forEach(f => { const t0 = (arrive[f.id] ?? 6) * M; const u = f.bridgeG.userData;
      wait(t0).then(() => { f.g.visible = true; f.g.position.y = -1.6; f.rise = 0.001; sfx.splash(); ripple(f.pos, 3.2, 0.9); tween(0.5, k => { f.g.position.y = -1.6 + 1.6 * k; f.rise = Math.max(0.001, Math.min(1, k)); syncWaterIsles(); }, ease.back).then(() => { f.rise = 1; syncWaterIsles(); f.hideLabel = false; updateHud(); });
        f.bridgeG.visible = true; f.bridgeG.position.y = -1.6; tween(0.3, k => { f.bridgeG.position.y = -1.6 + 1.6 * Math.min(1, k); }, ease.out).then(() => { f.bridgeG.position.y = 0; }); });
      f.thingObjs.forEach((o, i) => { const tt = t0 + 0.5 + i * M * 1.15 + (i === 0 ? 0 : 0.3); wait(Math.min(tt, 11.2 * M)).then(() => { o.visible = true; o.scale.setScalar(0.001); sfx.pop(); const wp = o.getWorldPosition(new THREE.Vector3()); sparkle(wp.setY(wp.y + 0.8), 5); pop(o, 0.5, THING_SCALE); if (i > 0) { tween(0.3, k => { u.lanterns.forEach(l => { l.on = Math.max(l.on, k); }); f.festK = Math.max(f.festK, k); }, ease.out); f.lit = true; refreshLabel(f); updateHud(); const stamp = (f.litStamp = (f.litStamp || 0) + 1); wait(M * 1.8).then(() => { if (f.litStamp === stamp && !finalLit[f.id]) fadeLights(f, 0.8); }); } }); });
    });
    await wait(12 * M + 0.4); stats.photos = total; stats.hold = null; big.innerHTML = '<b>December</b><span>' + total + ' photos</span>'; friends.forEach(f => { if (finalLit[f.id] && !f.lit) lightBridge(f); }); dateEl.textContent = 'December 2026'; caption('December. <b>Your year, built from photos.</b>'); sfx.chime(); cheer(home, 1.6); friends.forEach(f => cheer(f, 1.6)); await wait(2.2);
  },
  async seasons() { // the Island Pass perk from the pitch: the islands follow the seasons
    reset(); setTime('day'); const a = W / H; const tall = a < 0.8; const big = $('#month'); app.classList.add('yearing'); app.classList.add('compact'); big.innerHTML = '<b>Summer</b><span>Island Pass</span>'; caption('Island Pass: <b>your islands follow the seasons.</b>');
    await flyTo(PORT ? MAPV() : { x: 0, y: tall ? -1.6 : 1.0, zoom: tall ? 31 : 24 }, 1.4); await wait(0.6);
    for (const [name, label] of [['autumn', 'Autumn'], ['winter', 'Winter'], ['spring', 'Spring'], ['summer', 'Summer']]) { sfx.chime(); if (name === 'winter') snowfall(10, 4, 18); const tw = setSeason(name, 1.1); await wait(0.45); big.firstChild.textContent = label; await tw; cheer(home, 0.8); await wait(1.3); }
    await wait(0.6);
  },
  async book() {
    reset(); setTime('day'); app.classList.add('compact'); caption('December. <b>This is your year.</b>'); const a = W / H; const tall = a < 0.8; const z = tall ? Math.min(72, 30.5 / a) : Math.max(27, 30 / a * 0.9); await flyTo(PORT ? MAPV() : { x: 0, y: tall ? -0.5 - z * 0.085 / Math.sin(EL) : -1.5, zoom: z }, 2.2); await wait(0.5); await openBook();
  },
};
const ORDER = ['friend-view', 'new-friend', 'build', 'bridge', 'label', 'mail', 'year', 'book']; let lastIdx = -1;
function markNext(on = true) { const nx = on && !auto && lastIdx < ORDER.length - 1 ? ORDER[lastIdx + 1] : null; document.querySelectorAll('#moments button').forEach(b => { const is = b.dataset.m === nx; b.classList.toggle('next', is); if (is && lastIdx >= 0) { const nav = b.parentElement; nav.scrollTo({ left: b.offsetLeft - 46, behavior: 'smooth' }); } }); }
async function play(name) {
  if (busy || !MOMENTS[name]) return; busy = true; closeOverlays(); hideSheet(); setChip(name); markNext(false); lastIdx = ORDER.indexOf(name); app.classList.add('playing'); const my = epoch + 1;
  try { await MOMENTS[name](); } catch (e) { console.error(e); }
  if (epoch === my) { busy = false; app.classList.remove('playing'); markNext(); }
}
// keyboard and slide-clicker control for a demo on a laptop: 1-7 pick a moment, Space / Right / PageDown play the next one, Esc is free play, P plays all
addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key; let name = null;
  if (k >= '1' && k <= '8') name = ORDER[+k - 1]; else if (k === '9') name = 'seasons'; else if (k === ' ' || k === 'ArrowRight' || k === 'PageDown' || k === 'Enter') name = ORDER[(lastIdx + 1) % ORDER.length]; else if (k === 'ArrowLeft' || k === 'PageUp') name = ORDER[Math.max(0, lastIdx - 1)];
  else if (k === 'Escape' || k === '0') { e.preventDefault(); auto = false; lastIdx = -1; markNext(false); free(); return; } else if (k === 'p' || k === 'P') { e.preventDefault(); unlockAudio(); markNext(false); playAll(); return; } else if (k === 'c' || k === 'C') { e.preventDefault(); unlockAudio(); markNext(false); playAll(CUT); return; }
  if (!name) return; e.preventDefault(); unlockAudio(); const nextKey = !(k >= '1' && k <= '9') && k !== 'ArrowLeft' && k !== 'PageUp'; if (nextKey && !busy && $('#book').classList.contains('bound')) { turnPage(); return; } play(name); });
let auto = false;
async function playAll(list = ORDER, intro = false) { // hands-free run of the moments, for a backup demo or a recording
  if (busy) return; auto = true; markNext(false);
  if (intro) { console.log('MOMENT home'); busy = true; closeOverlays(); hideSheet(); setChip(''); app.classList.add('playing'); reset(); setTime('day'); const a = W / H; cam.x = 0; cam.y = 1.3; cam.zoom = 24 * 0.8; app.classList.add('compact'); caption('Only you see this map. <b>Each friend sees just the island you share.</b>'); await flyTo(PORT ? MAPV() : { x: 0, y: 1.2, zoom: a < 0.8 ? Math.min(74, 31.5 / a) : 27 }, 4.2); await wait(1.2); }
  for (const name of list) {
    console.log('MOMENT ' + name); busy = true; closeOverlays(); hideSheet(); setChip(name); app.classList.add('playing'); try { await MOMENTS[name](); } catch (e) { console.error(e); break; }
    if (name === 'mail') { await wait(1.5); pickMail(0); await wait(1.0); const b = $('#mail .mail-reply button[data-q="2"]'); if (b) b.classList.add('pressed'); await wait(0.4); sendQuick(2); await wait(1.3); $('#mail').classList.remove('open'); await mailLands(); }
    if (name === 'book') { await wait(7.0); if (list.length > 6) { turnPage(); await wait(4.2); } }
    await wait(list.length > 6 ? 1.5 : 0.9);
  }
  console.log('MOMENT end'); auto = false; free();
}
const CUT = ['friend-view', 'new-friend', 'label', 'mail', 'book']; // the order the pitch script talks through

function free() { auto = false; busy = false; lastIdx = -1; markNext(false); app.classList.remove('playing'); setChip(''); caption(''); closeOverlays(); reset(); setTime('day'); flyTo(HOME, 0.01); }

/* ---------- morning mail overlay ---------- */
const MAILS = [['food', 'Mei', 'noodles', -7], ['sport', 'Leo', 'basketball', 3], ['trip', 'Sam', 'coast road', -2]]; const QUICK = ['Haha', 'I miss this', 'Again soon?'];
const HEART = '<svg viewBox="0 0 20 20"><path d="M10 17s-7-4.4-7-9.2A3.8 3.8 0 0110 5.600 3.800 3.800 0 0117 7.800C17 12.600 10 17 10 17z" fill="#fff"/></svg>';
function openMail() {
  const m = $('#mail'); m.classList.remove('ready'); m.querySelector('.mail-photos').innerHTML = MAILS.map(([k, who, what, rot], i) => `<div class="polaroid" data-i="${i}" style="--rot:${rot}deg;--i:${i}"><div class="pic">${PHOTO[k]}</div><p>${who} · ${what}</p></div>`).join('');
  m.querySelector('.mail-reply').innerHTML = '<span>Tap a photo to send a quick reply.</span>'; m.classList.add('open'); sfx.page(); wait(0.5).then(() => sfx.chime()); wait(1.3).then(() => m.classList.add('ready'));
}
async function mailLands() { // after the mail is read: each of the three photos adds something to that friend's island
  const a = W / H; const tall = a < 0.8; app.classList.add('compact'); caption('Each photo <b>adds something to that island.</b>'); setTime('day', 1.5); $('#btn-mail .badge').style.display = 'none';
  await flyTo(PORT ? MAPV() : { x: 0, y: tall ? 1.6 : 1.2, zoom: tall ? Math.min(74, 31.5 / a) : 27 }, 1.2);
  const from = home.mailbox.getWorldPosition(new THREE.Vector3()).setY(1.3);
  for (const [, who] of MAILS) { const f = byId(who.toLowerCase()); if (!f || !f.g.visible) continue; (async () => {
    const card = A.box(0.42, 0.5, 0.03, 0xffffff); card.castShadow = false; world.add(card); const to = f.pos.clone().setY(1.4); sfx.whoosh();
    await tween(0.6, k => { card.position.copy(from).lerp(to, k); card.position.y += Math.sin(k * Math.PI) * 3.2; card.rotation.y = k * 7; card.scale.setScalar(1.6 - 0.6 * k); }, ease.inOut); world.remove(card); card.geometry.dispose();
    const id = f.queue.shift(); if (id) { const obj = addThing(f, id, { hidden: true }); obj.visible = true; const wp = obj.getWorldPosition(new THREE.Vector3()); sfx.pop(); sparkle(wp.clone().setY(wp.y + 0.9), 12); floatText(wp.clone().setY(wp.y + 1.3), '+ ' + (A.THING_NAMES[id] || id), 'pill'); pop(obj, 0.7, THING_SCALE); } else growTree(f);
    f.swaps++; cheer(f, 1.2); const u = f.bridgeG.userData; tween(0.5, k => { u.lanterns.forEach(l => { l.on = Math.max(l.on, k); }); f.festK = Math.max(f.festK || 0, k); }, ease.out); f.lit = true; })(); await wait(0.5); }
  await wait(2.0); stats.photos += 3; updateHud();
}
function pickMail(i) { const m = $('#mail'); const ps = [...m.querySelectorAll('.mail-photos .polaroid')]; if (!ps[i] || ps[i].classList.contains('sent')) return; sfx.tap(); m.classList.add('ready'); ps.forEach((p, j) => p.classList.toggle('pick', j === i)); const r = m.querySelector('.mail-reply'); r.dataset.i = i; r.innerHTML = `<span>Reply to <b>${MAILS[i][1]}</b></span><div>${QUICK.map((q, k) => `<button data-q="${k}">${q}</button>`).join('')}</div>`; }
function sendQuick(k) { const m = $('#mail'); const r = m.querySelector('.mail-reply'); const i = +r.dataset.i; const p = m.querySelectorAll('.mail-photos .polaroid')[i]; if (!p || !QUICK[k]) return; sfx.pop(); p.classList.remove('pick'); p.classList.add('sent'); p.insertAdjacentHTML('beforeend', `<i class="stamp">${HEART}</i>`); r.innerHTML = `<span class="ok">Sent to <b>${MAILS[i][1]}</b>: \u201c${QUICK[k]}\u201d</span>`; }

/* ---------- year-end book ---------- */
const CH = { mei: 'the lighthouse', ken: 'library nights', jay: 'the arcade', sam: 'the coast road', tina: 'the big wheel', lin: 'front row seats', bo: 'Sunday basketball', nina: 'coffee runs', yu: 'the first concert', leo: 'a new island' };
const PAGES = [
  { n: 'Chapter one', h: 'Mei and the lighthouse', k: 'trip', p: [
    [{ t: 'It began with a bowl of beef noodles in March.', s: 'It began with beef noodles in March.', k: 'food', when: 'Mar 8', what: 'Dinner · noodle stall', q: 'You: \u201cWorth the queue.\u201d' }, { t: 'By August there was a lighthouse on her island.', k: 'trip', when: 'Aug 14', what: 'New place · the coast', q: 'Mei: \u201cWe made it!\u201d' }],
    [{ t: 'Nine of our photos are from the same noodle stall.', f: 'Nine photos. Same noodle stall. Every time.', k: 'food', when: 'Mar to Dec', what: 'Same place · 9 photos', q: 'Counted by the app' }, { t: 'Our bridge was full of lights all summer.', k: 'trip', when: 'Jun to Aug', what: 'Island log · bridge lights on', q: '31 photos swapped that summer' }]],
    meta: '86 photos · 3 new places', line: 'Same noodle stall next year?', by: 'Mei' },
  { n: 'Chapter two', h: 'Ken and the library nights', k: 'study', p: [
    [{ t: 'Finals week built a library on his island, one late photo at a time.', f: 'Seven photos in finals week. All seven were of a desk.', k: 'study', when: 'Jun 10 to 16', what: 'Studying · 7 photos', q: 'Ken: \u201cOne more chapter.\u201d' }],
    [{ t: 'The noodle stall next door came from our late dinners.', k: 'food', when: 'Jun 12', what: 'Dinner · after the library', q: 'You: \u201cBrain food.\u201d' }, { t: 'It opened the night we both passed.', k: 'food', when: 'Jun 20', what: 'Dinner · results day', q: 'Ken: \u201cWe passed!\u201d' }]],
    meta: '64 photos · 2 buildings', line: 'We passed. I still owe you dinner.', by: 'Ken' },
  { n: 'Chapter five', h: 'Lin, front row', k: 'music', p: [
    [{ t: 'Two concerts in spring, and one more in December.', s: 'Three concerts this year.', k: 'music', when: 'Mar 2 · Apr 19 · Dec 5', what: 'Concert · 3 nights', q: 'Lin: \u201cFront row!\u201d' }],
    [{ t: 'Each time she sent a photo of the stage, the lights on our bridge came on again.', k: 'music', when: 'Dec 5', what: 'Island log · bridge lights on', q: 'After 3 photos that week' }]],
    meta: '41 photos · 1 stage', line: 'Front row again in March.', by: 'Lin' },
];
let pageI = 0;
// each part of a chapter page appears in turn: title, then the sentences, then the friend's own line and the approval.
// Every sentence is a link to the record it was written from (the writer only ever gets records, never the photos).
// The reader guides the chapter by choosing (Funnier, Shorter, Leave this out), never by typing a prompt; the friend approves last.
const bookSt = { edits: [{}, {}, {}], ok: [false, true, true], sent: false, touched: false };
const sentText = (x, e) => e === 'f' ? x.f : e === 's' ? x.s : x.t;
const metaHTML = (pg, pi) => { const st = bookSt.ok[pi] ? 'ok' : bookSt.sent ? 'sent' : 'draft'; return `${pg.meta}<b class="${st}">${st === 'ok' ? `\u2713 Approved by you and ${pg.by}` : st === 'sent' ? `Sent to ${pg.by}\u2026` : 'Draft · only you can see this'}</b>${st === 'draft' ? `<button class="send" type="button">Send to ${pg.by} to approve</button>` : ''}`; };
const pageHTML = (pg, pi) => { let n = 0; const ed = bookSt.edits[pi]; return `<div class="stamp" style="--d:.1">${PHOTO[pg.k]}</div><small style="--d:.1">${pg.n}</small><h3 style="--d:.2">${pg.h}</h3><div class="from" style="--d:.35">Tap a sentence to see its record</div>${pg.p.map((para, i) => `<p style="--d:${0.7 + i * 0.35}">${para.map(x => { const e = ed[n]; return `<span class="s${e === 'out' ? ' out' : ''}" data-r="${n++}">${sentText(x, e)}</span>`; }).join(' ')}</p>`).join('')}<p class="hand" style="--d:${0.7 + pg.p.length * 0.35}">\u201c${pg.line}\u201d<span>${pg.by} wrote this line</span></p><div class="meta" style="--d:${1.05 + pg.p.length * 0.35}">${metaHTML(pg, pi)}</div>`; };
let pageTok = 0;
const curPage = () => $('#book .bk-inside:not(.bk-leaf)');
const setPage = (el, pi, base) => { hideRec(); pageTok++; bookSt.sent = false; el.style.setProperty('--b', base + 's'); el.innerHTML = pageHTML(PAGES[pi], pi); };
function renderMeta() { const m = curPage().querySelector('.meta'); if (m) m.innerHTML = metaHTML(PAGES[pageI], pageI); }
function hideRec() { const r = $('#rec'); r.classList.remove('on'); delete r.dataset.i; document.querySelectorAll('#book .bk-inside:not(.bk-leaf) .s.on').forEach(x => x.classList.remove('on')); }
function recHTML(i) { const x = PAGES[pageI].p.flat()[i], e = bookSt.edits[pageI][i]; const chip = (a, label) => `<button type="button" data-a="${a}">${label}</button>`;
  return `<i>${PHOTO[x.k]}</i><div><small>Record · ${x.when}</small><b>${x.what}</b><span>${x.q}</span></div><nav>${e ? chip('undo', e === 'out' ? 'Put it back' : 'Undo') : `${x.f ? chip('f', 'Funnier') : ''}${x.s ? chip('s', 'Shorter') : ''}${chip('out', 'Leave this out')}`}</nav>`; }
function showRec(i, toggle = true) {
  const b = $('#book'); if (!b.classList.contains('opened')) return; const span = curPage().querySelector(`.s[data-r="${i}"]`); if (!span) return; const was = span.classList.contains('on'); hideRec(); if (was && toggle) return;
  const r = $('#rec'); span.classList.add('on'); sfx.tap(); r.dataset.i = i; r.innerHTML = recHTML(i);
  const br = b.querySelector('.bk').getBoundingClientRect(), ar = app.getBoundingClientRect(); const side = W > H && !shortWide();
  r.style.top = (side ? br.top - ar.top + br.height * 0.3 : br.bottom - ar.top + 12) + 'px'; r.style.left = (side ? br.right - ar.left + 22 + r.offsetWidth / 2 : br.left - ar.left + br.width / 2) + 'px'; r.classList.remove('on'); void r.offsetWidth; r.classList.add('on');
}
function applyEdit(i, a) { // choose another version of one sentence; any change needs the friend's approval again
  const x = PAGES[pageI].p.flat()[i]; const ed = bookSt.edits[pageI]; if (a === 'undo') delete ed[i]; else ed[i] = a; const span = curPage().querySelector(`.s[data-r="${i}"]`); if (!span) return;
  span.textContent = sentText(x, ed[i]); span.classList.toggle('out', ed[i] === 'out'); span.classList.remove('flash'); void span.offsetWidth; span.classList.add('flash'); sfx.pop();
  bookSt.ok[pageI] = false; bookSt.sent = false; renderMeta(); const r = $('#rec'); if (r.classList.contains('on')) r.innerHTML = recHTML(i);
}
function sendApprove() { if (bookSt.ok[pageI] || bookSt.sent) return; sfx.tap(); bookSt.sent = true; renderMeta(); const tok = pageTok, pi = pageI; wait(1.1).then(() => { if (tok !== pageTok) return; bookSt.ok[pi] = true; bookSt.sent = false; renderMeta(); const bb = curPage().querySelector('.meta b'); if (bb) bb.classList.add('pop'); sfx.chime(); }); }
async function pressChip(a) { const c = $(`#rec nav button[data-a="${a}"]`); if (!c) return; c.classList.add('pressed'); await wait(0.28); const i = +$('#rec').dataset.i; if (!Number.isNaN(i)) applyEdit(i, a); }
async function openBook() {
  const bk = $('#book'); updateCamera(); placeLabels(); renderer.render(scene, camera); const url = canvas.toDataURL('image/jpeg', 0.9);
  const names = [home, ...friends].filter(f => f.g.visible).map(f => { const p = screenOf(f.pos.clone().addScaledVector(U, -f.r * 1.15)); return `<span style="left:${(p.x / W * 100).toFixed(2)}%;top:${(p.y / H * 100).toFixed(2)}%">${f.id === 'you' ? 'Home' : f.name}</span>`; }).join('');
  bk.querySelector('.map-img').src = url; bk.querySelector('.map-names').innerHTML = names;
  bk.querySelector('.map-toc ol').innerHTML = friends.filter(f => f.g.visible).sort((x, y) => y.swaps - x.swaps).map(f => `<li><b>${f.name}</b> ${CH[f.id] || ''}</li>`).join('');
  pageI = 0; bookSt.edits = [{}, {}, {}]; bookSt.ok = [false, true, true]; bookSt.sent = false; bookSt.touched = false; bk.querySelector('.bk-inside').innerHTML = ''; bk.className = 'open'; app.classList.add('booking'); sfx.page();
  await wait(0.1); bk.classList.add('inked'); caption('Your islands become <b>the map in your novel.</b>'); await wait(2.3);
  const sl = bk.querySelector('.slot').getBoundingClientRect(), ar = app.getBoundingClientRect(); bk.querySelector('.map-sheet').style.inset = `${sl.top - ar.top}px ${ar.right - sl.right}px ${ar.bottom - sl.bottom}px ${sl.left - ar.left}px`;
  bk.classList.add('bound'); sfx.whoosh(); caption('One chapter per friend.'); await wait(1.4); sfx.thump(); await wait(1.3); if (bk.classList.contains('bound') && !bk.classList.contains('opened')) { turnPage(); caption('One chapter per friend. <b>Every fact links to a record.</b>'); }
}
function turnPage() {
  const b = $('#book'); if (!b.classList.contains('bound')) return; sfx.page();
  if (!b.classList.contains('opened')) { setPage(b.querySelector('.bk-inside'), 0, 0.75); b.classList.add('opened'); caption('Tap again to turn the page.'); const tok = pageTok; const go = () => tok === pageTok && !bookSt.touched && b.classList.contains('opened');
    wait(2.6).then(() => { if (go()) showRec(2, false); return wait(1.0); }).then(() => { if (go() && $('#rec').classList.contains('on')) { caption('Tap to change it. <b>Mei must approve.</b>'); return pressChip('f'); } }).then(() => wait(1.0)).then(() => { if (go()) { hideRec(); sendApprove(); } }); return; }
  const inside = b.querySelector('.bk-inside'), leaf = b.querySelector('.bk-leaf'); leaf.getAnimations().forEach(a => a.cancel()); leaf.innerHTML = inside.innerHTML; leaf.style.display = 'block'; pageI = (pageI + 1) % PAGES.length; setPage(inside, pageI, 0.5);
  leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-150deg)' }], { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { leaf.style.display = 'none'; };
}
function closeOverlays() { $('#mail').classList.remove('open'); hideRec(); $('#book').className = ''; $('#book .map-sheet').style.inset = ''; app.classList.remove('booking'); hideAsk(); hidePick(); hideSure(); }

/* ---------- input: drag to move the sea, pinch or wheel to zoom, tap an island or a building ---------- */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ptrs = new Map(); let moved = 0, pinch0 = 0, zoom0 = 0, downX = 0, downY = 0, multi = false;
canvas.addEventListener('pointerdown', e => { unlockAudio(); touched = true; if (PORT && !busy) app.classList.remove('yearing'); if (e.isPrimary) { ptrs.clear(); multi = false; downX = e.clientX; downY = e.clientY; if (!busy) camGen++; } else multi = true; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = cam.zoom; } });
canvas.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p || busy) { if (p) { p.x = e.clientX; p.y = e.clientY; } return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 1) { moved += Math.abs(dx) + Math.abs(dy); const k = viewH() / H; cam.x = clamp(cam.x - dx * k, -14, 14); cam.y = clamp(cam.y + dy * k / Math.sin(EL), -19, 14); }
  else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) cam.zoom = clamp(zoom0 * pinch0 / d, 11, 60); moved += 10; } });
canvas.addEventListener('pointerup', e => { const had = ptrs.has(e.pointerId); ptrs.delete(e.pointerId); if (!had || busy) return; if (!multi && ptrs.size === 0 && Math.hypot(e.clientX - downX, e.clientY - downY) < 12) tapAt(e.clientX, e.clientY); });
canvas.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
window.addEventListener('pointerdown', () => { touched = true; }, { passive: true }); window.addEventListener('pointerup', unlockAudio, { passive: true }); window.addEventListener('touchend', unlockAudio, { passive: true });
canvas.addEventListener('wheel', e => { e.preventDefault(); if (busy) return; cam.zoom = clamp(cam.zoom * (1 + Math.sign(e.deltaY) * 0.08), 11, 60); }, { passive: false });
function tapAt(cx, cy) { const r = app.getBoundingClientRect(); const x = cx - r.left, y = cy - r.top; const ppu = H / viewH();
  if (focused) { let bo = null, bd2 = 46 * 46; focused.thingObjs.forEach(o => { const wp = o.getWorldPosition(new THREE.Vector3()); const p = screenOf(wp.setY(wp.y + 0.6)); const d = (x - p.x) ** 2 + (y - p.y) ** 2; if (d < bd2) { bd2 = d; bo = o; } }); if (bo) { showPhotos(focused, bo); return; } }
  let best = null, bd = 1e9; friends.forEach(f => { if (!f.g.visible) return; const p = screenOf(f.pos.clone().setY(0.6)); const dx = (x - p.x) / (f.r * 1.15 * ppu), dy = (y - p.y) / (f.r * 1.0 * ppu); const d = dx * dx + dy * dy; if (d < 1 && d < bd) { bd = d; best = f; } });
  if (best && best !== focused) focusFriend(best); else if (!best && focused) goHome(); }

/* ---------- buttons ---------- */
document.querySelectorAll('#moments button').forEach(b => b.addEventListener('click', () => { unlockAudio(); sfx.tap(); if (b.dataset.m === 'free') { auto = false; free(); } else if (b.dataset.m === 'all') playAll(); else if (b.dataset.m === 'cut') playAll(CUT); else play(b.dataset.m); }));
$('#sheet .s-send').addEventListener('click', async () => { unlockAudio(); if (busy || !focused) return; const f = focused; const my = epoch; busy = true; hideSheet(); try { await flyTo({ x: f.sx, y: f.sy - 1.6, zoom: 14 }, 0.4); const guess = await pickPhoto(f); if (my !== epoch) return; if (guess) { const unsure = !!(f.ask && guess === 'game'); const kind = await sureKind(f, guess, unsure); if (my !== epoch) return; if (kind) { if (unsure) f.ask = false; await sendPhoto(f, { kind, picked: true, pic: pickedPic }); } } } catch (e) { console.error(e); } if (my !== epoch) return; busy = false; showSheet(f); flyTo(focusView(f), 0.5); });
$('#pick').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !pickResolve) return; sfx.tap(); if (b.classList.contains('pick-x')) pickResolve(null); else { b.classList.add('pressed'); pickedPic = b.querySelector('.pic').innerHTML; pickResolve(b.dataset.k); } });
$('#sheet .s-close').addEventListener('click', () => { sfx.tap(); goHome(); });
$('#sheet .s-things').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !focused || busy) return; showPhotos(focused, focused.thingObjs[+b.dataset.i]); });
$('#sure').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !sureResolve) return; if (b.classList.contains('pick-x')) { sfx.tap(); sureResolve(null); } else sureResolve(b); });
$('#ask').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && askResolve) askResolve(b.dataset.k); });
$('#btn-cam').addEventListener('click', () => { unlockAudio(); if (busy) return; if (focused) { $('#sheet .s-send').click(); return; } focusFriend(byId('mei') || friends[0]); });
$('#btn-mail').addEventListener('click', () => { unlockAudio(); sfx.tap(); if (!busy) play('mail'); });
$('#btn-book').addEventListener('click', () => { unlockAudio(); sfx.tap(); if (!busy) play('book'); });
$('#mail .mail-photos').addEventListener('click', (e) => { if (auto) return; const p = e.target.closest('.polaroid'); if (p) pickMail(+p.dataset.i); });
$('#mail .mail-reply').addEventListener('click', (e) => { if (auto) return; const b = e.target.closest('button'); if (b) sendQuick(+b.dataset.q); });
$('#mail .mail-ok').addEventListener('click', () => { if (auto) return; busy = true; sfx.tap(); $('#mail').classList.remove('open'); const my = epoch; mailLands().then(() => flyTo(HOME, 1.4)).then(() => { if (my !== epoch) return; app.classList.remove('compact'); busy = false; app.classList.remove('playing'); caption(''); }); });
$('#book .bk').addEventListener('click', (e) => { bookSt.touched = true; if (e.target.closest('.bk-inside:not(.bk-leaf) .send')) { sendApprove(); return; } const sp = e.target.closest('.bk-inside:not(.bk-leaf) .s'); if (sp) { showRec(+sp.dataset.r); return; } turnPage(); });
$('#rec').addEventListener('click', (e) => { bookSt.touched = true; const c = e.target.closest('button[data-a]'); if (c) pressChip(c.dataset.a); });
$('#book .book-close').addEventListener('click', () => { sfx.tap(); free(); });
$('#btn-sound').addEventListener('click', () => { unlockAudio(); setMuted(!isMuted()); $('#btn-sound').classList.toggle('off', isMuted()); });

/* ---------- main loop ---------- */
let last = performance.now(), T = 0, maxDt = 0.05, manual = false;
// recording only: drive CSS animations and transitions with the simulated clock
function stepCss(ms) { for (const a of document.getAnimations()) { try { if (a.playState === 'finished') continue; a.pause(); const t = (Number(a.currentTime) || 0) + ms; const end = a.effect ? a.effect.getComputedTiming().endTime : Infinity; if (Number.isFinite(end) && t >= end) a.finish(); else a.currentTime = t; } catch (e) {} } }
function sim(dt) { T += dt; stepTweens(dt); stepParts(dt); for (const fn of tickers) fn(T, dt); }
let qN = 0, qSum = 0, qLevel = 0, drew = false, touched = false;
function quality(real) { // if the phone cannot keep up, lower the resolution and the shadow detail (30 fps caps do not count as slow)
  if (!touched || real > 0.1) return; qN++; if (qN <= 40) return; qSum += real; if (qN < 130) return; const avg = qSum / (qN - 40); qN = 0; qSum = 0;
  if (avg > 0.042 && qLevel < 2) { qLevel++; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qLevel === 1 ? 1.5 : 1)); if (qLevel === 2) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } resize(); draw(); } else if (avg <= 0.042) qN = -100000;
}
// If the phone drops the graphics context (switching apps on stage does this on some phones), keep the page alive:
// let the browser restore it and redraw; if it has not come back shortly after returning to the page, reload.
let ctxLost = false;
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ctxLost = true; });
canvas.addEventListener('webglcontextrestored', () => { ctxLost = false; try { glowMats.forEach(m => { m.needsUpdate = true; }); sun.shadow.needsUpdate = true; resize(); if (!manual) draw(); } catch (err) { location.reload(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) return; last = performance.now(); setTimeout(() => { if (ctxLost || renderer.getContext().isContextLost()) location.reload(); }, 2500); });
function frame(now) {
  const real = (now - last) / 1000; const dt = Math.min(maxDt, real); last = now; requestAnimationFrame(frame); if (manual) return; sim(dt); if (!ctxLost) draw(); quality(real);
  if (!drew) { drew = true; const sp = $('#splash'); if (sp) { sp.classList.add('gone'); setTimeout(() => sp.remove(), 700); } }
}
let frameNo = 0;
function draw() {
  if (app.classList.contains('booking') && !manual) { placeLabels(); return; }
  if ((frameNo++ & 1) === 0 || manual) sun.shadow.needsUpdate = true;
  const g = tod.glow; for (const m of glowMats) { m.emissive.set(m.userData.glowColor || P.glow); m.emissiveIntensity = (m.userData.base || 0) + g * 1.25; }
  for (const m of beamMats) m.opacity = Math.max(0, g - 0.15) * 0.22;
  for (const f of friends) { const u = f.bridgeG.userData;
    for (const l of u.lanterns) { const on = l.on; const vis = on > 0.02; l.bulb.visible = vis; l.sprite.visible = vis; if (!vis) continue; l.bulb.scale.setScalar(Math.max(0.001, on)); l.mat.emissiveIntensity = Math.min(1, on) * (0.9 + g * 1.4); l.sprite.material.opacity = Math.min(1, on) * (0.18 + g * 0.28) * (0.92 + 0.08 * Math.sin(T * 3 + l.t * 20)); l.sprite.scale.setScalar(0.95 + g * 0.6); }
    let mx = f.festK; for (const l of u.lanterns) if (l.on > mx) mx = l.on; u.gLP.visible = mx > 0.02;
    const k = f.festK; u.fest.visible = k > 0.02; if (u.fest.visible) { u.fest.scale.setScalar(k); u.fest.position.copy(u.mid).multiplyScalar(1 - k); } }
  water.material.uniforms.t.value = T; updateCamera(); renderer.render(scene, camera); placeLabels();
}
reset(); setTime('day'); updateCamera();
requestAnimationFrame(frame);
let hintOn = false;
function intro() { // opening: the islands pop up around yours, then the camera dives home
  const a = W / H; if (PORT) Object.assign(cam, MAPV(), { zoom: mapZoom() * 1.12 }); else { cam.x = 0; cam.y = 1.2; cam.zoom = a < 0.8 ? Math.min(74, 31.5 / a) : 30; } app.classList.add('compact');
  const order = [...friends].sort((p, q) => Math.hypot(p.sx, p.sy) - Math.hypot(q.sx, q.sy));
  friends.forEach(f => { f.g.visible = false; f.bridgeG.visible = false; f.hideLabel = true; }); syncWaterIsles();
  order.forEach((f, i) => wait(0.5 + i * 0.11).then(() => { f.g.visible = true; f.bridgeG.visible = true; f.g.position.y = -1.6; f.bridgeG.position.y = -1.6; f.rise = 0.001; if (i % 2 === 0) sfx.pop(); return tween(0.45, k => { f.g.position.y = -1.6 + 1.6 * k; f.bridgeG.position.y = -1.6 + 1.6 * Math.min(1, k); f.rise = Math.max(0.001, Math.min(1, k)); syncWaterIsles(); }, ease.back); }).then(() => { f.g.position.y = 0; f.bridgeG.position.y = 0; f.rise = 1; f.hideLabel = false; syncWaterIsles(); }));
  wait(0.5 + order.length * 0.11 + 0.8).then(() => { if (!busy && !focused && !touched) return flyTo(HOME, 2.0); }).then(() => { app.classList.remove('compact'); if (busy || focused) return; caption('Drag to look around. <b>Tap an island.</b>'); hintOn = true; return wait(5).then(() => { if (hintOn) { hintOn = false; if (!busy) caption(''); } }); });
}
intro();
const route = () => { const h = location.hash.replace('#', ''); if (MOMENTS[h]) play(h); else if (h === 'play-all') playAll(); };
window.addEventListener('hashchange', route); setTimeout(route, 400);
window.__isle = { info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles }), set maxDt(v) { maxDt = v; }, set manual(v) { manual = v; }, async advance(sec, fps = 30) { const n = Math.max(1, Math.round(sec * fps)); for (let i = 0; i < n; i++) { sim(1 / fps); await new Promise(r => setTimeout(r, 0)); stepCss(1000 / fps); } draw(); }, playAll, playCut: () => playAll(CUT), play, free, cam, setTime, reset, clean: (v) => { cleanOn = v !== false; app.classList.toggle('clean', cleanOn); }, nochips: (v) => app.classList.toggle('nochips', v !== false), menu: (v) => app.classList.toggle('nomenu', v === false), get busy() { return busy; }, friends: () => friends, sendPhoto, flyTo, focusFriend, showPhotos, faceOf };
