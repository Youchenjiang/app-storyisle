// Low-poly building blocks for the archipelago: islands, buildings, trees, residents, boats.
import * as THREE from '../vendor/three.module.js';

export const PAL = {
  sand: 0xead8b4, sandDark: 0xd6bf94, grass: 0xa3bd7c, grassDark: 0x86a568, rock: 0xa39a8e,
  wood: 0xb88a60, woodDark: 0x866244, cream: 0xf6ecd9, white: 0xf9f5ec, coral: 0xd9775c,
  red: 0xc85a48, purple: 0x7b6fae, blue: 0x5d86b4, navy: 0x33456a, yellow: 0xe4b44c,
  mint: 0x7fc4ae, pink: 0xdd9aa2, orange: 0xdf9152, leaf: 0x5f9872, leafDark: 0x487f60,
  stone: 0xc8ccce, dark: 0x34314a, glow: 0xffd98a,
};

const mats = new Map();
export function M(color, o) {
  const key = color + (o ? JSON.stringify(o) : '');
  if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, flatShading: true, ...(o || {}) }));
  return mats.get(key);
}
function own(color, o) { return new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, flatShading: true, ...(o || {}) }); }

function mk(geo, color) {
  const m = new THREE.Mesh(geo, color && color.isMaterial ? color : M(color));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
export function box(w, h, d, color, x = 0, y = 0, z = 0) { const m = mk(new THREE.BoxGeometry(w, h, d), color); m.position.set(x, y + h / 2, z); return m; }
export function cyl(rt, rb, h, seg, color, x = 0, y = 0, z = 0) { const m = mk(new THREE.CylinderGeometry(rt, rb, h, seg), color); m.position.set(x, y + h / 2, z); return m; }
export function cone(r, h, seg, color, x = 0, y = 0, z = 0) { const m = mk(new THREE.ConeGeometry(r, h, seg), color); m.position.set(x, y + h / 2, z); return m; }
export function ball(r, color, x = 0, y = 0, z = 0, detail = 1) { const m = mk(new THREE.IcosahedronGeometry(r, detail), color); m.position.set(x, y, z); return m; }
function pyramid(w, h, color, x = 0, y = 0, z = 0) { const m = cone(w * 0.72, h, 4, color, x, y, z); m.rotation.y = Math.PI / 4; return m; }
function gable(w, h, d, color, x = 0, y = 0, z = 0) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2);
  const m = mk(g, color); m.position.set(x, y, z); return m;
}
// merge every mesh under a group into one mesh per material (fewer draw calls on phones)
export function bake(group) {
  group.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(); const m = new THREE.Matrix4(); const buckets = new Map();
  group.traverse(o => { if (!o.isMesh) return; const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld));
    const b = buckets.get(o.material) || { pos: [], nor: [], cast: false, recv: false }; b.pos.push(g.attributes.position.array); b.nor.push(g.attributes.normal.array); b.cast = b.cast || o.castShadow; b.recv = b.recv || o.receiveShadow; buckets.set(o.material, b); g.dispose(); o.geometry.dispose(); });
  group.clear();
  for (const [mat, b] of buckets) { const n = b.pos.reduce((a, x) => a + x.length, 0); const P = new Float32Array(n), N = new Float32Array(n); let o = 0; b.pos.forEach((x, i) => { P.set(x, o); N.set(b.nor[i], o); o += x.length; });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); const mesh = new THREE.Mesh(g, mat); mesh.castShadow = b.cast; mesh.receiveShadow = b.recv; group.add(mesh); }
  return group;
}
function G(...kids) { const g = new THREE.Group(); kids.forEach(k => k && g.add(k)); return g; }

// windows and lamps glow at night: collect their materials so the scene can drive them
function glowMat(color = PAL.yellow) { const m = own(color, { emissive: PAL.glow, emissiveIntensity: 0 }); m.userData.glow = true; return m; }

/* ---------- terrain ---------- */
function blob(geo, seed, amp = 0.1) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i); const a = Math.atan2(z, x);
    const k = 1 + amp * Math.sin(a * 3 + seed) + amp * 0.55 * Math.sin(a * 5 + seed * 2.3) + amp * 0.3 * Math.sin(a * 2 - seed);
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  geo.computeVertexNormals(); return geo;
}
export function makeTerrain(r, seed) {
  const g = new THREE.Group();
  const sand = mk(blob(new THREE.CylinderGeometry(r * 1.0, r * 1.22, 0.7, 16), seed), PAL.sand); sand.position.y = -0.2; // top at 0.15
  const sandRim = mk(blob(new THREE.CylinderGeometry(r * 1.2, r * 1.3, 0.3, 16), seed), PAL.sandDark); sandRim.position.y = -0.2; sandRim.castShadow = false;
  const grass = new THREE.Group();
  const soil = mk(blob(new THREE.CylinderGeometry(r * 0.8, r * 0.86, 0.3, 14), seed + 1.7, 0.12), PAL.grassDark); soil.position.y = 0.27;
  const top = mk(blob(new THREE.CylinderGeometry(r * 0.76, r * 0.8, 0.16, 14), seed + 1.7, 0.12), PAL.grass); top.position.y = 0.46; // top at 0.54
  grass.add(soil, top);
  g.add(sandRim, sand, grass);
  g.userData = { sand, sandRim, grass, yGrass: 0.54, ySand: 0.15 };
  return g;
}

/* ---------- plants and small props ---------- */
export function tree(level = 2, fruit = PAL.pink) {
  const s = [0.55, 0.8, 1.0, 1.2][level] || 1;
  const g = G(cyl(0.09 * s, 0.13 * s, 0.6 * s, 6, PAL.woodDark));
  g.add(ball(0.46 * s, PAL.leaf, 0, 0.9 * s, 0));
  if (level >= 1) g.add(ball(0.34 * s, PAL.leafDark, 0.3 * s, 0.72 * s, 0.12 * s), ball(0.3 * s, PAL.leaf, -0.28 * s, 0.75 * s, -0.1 * s));
  if (level >= 2) g.add(ball(0.26 * s, PAL.leafDark, 0.02 * s, 1.24 * s, 0.05 * s));
  if (level >= 2) [[0.34, 0.95, 0.3], [-0.2, 1.05, 0.36], [0.42, 0.7, -0.05], [0.0, 1.32, 0.26], [-0.42, 0.78, 0.15]].slice(0, level >= 3 ? 5 : 3)
    .forEach(([x, y, z]) => g.add(ball(0.075 * s, fruit, x * s, y * s, z * s, 0)));
  return g;
}
export function palm() {
  const g = new THREE.Group(); let y = 0, x = 0;
  for (let i = 0; i < 5; i++) { const seg = cyl(0.07, 0.085, 0.27, 6, PAL.wood, x, y, 0); seg.rotation.z = -0.12 - i * 0.05; g.add(seg); y += 0.25; x += 0.04 + i * 0.022; }
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2; const leaf = mk(new THREE.ConeGeometry(0.13, 0.75, 4), i % 2 ? PAL.leaf : PAL.leafDark);
    leaf.scale.z = 0.35; const piv = new THREE.Group(); piv.position.set(x, y, 0); piv.rotation.y = a; leaf.rotation.z = -Math.PI / 2 - 0.35; leaf.position.set(0.34, -0.03, 0); piv.add(leaf); g.add(piv);
  }
  g.add(ball(0.07, PAL.woodDark, x + 0.06, y - 0.08, 0.05, 0), ball(0.07, PAL.woodDark, x - 0.05, y - 0.09, -0.04, 0));
  return g;
}
export function rock(s = 1) { const m = ball(0.22 * s, PAL.rock, 0, 0.12 * s, 0, 0); m.scale.set(1.2, 0.8, 1); m.rotation.y = s * 2; return G(m, (() => { const b = ball(0.12 * s, PAL.stone, 0.2 * s, 0.07 * s, 0.1 * s, 0); return b; })()); }
export function bush(c = PAL.leaf) { return G(ball(0.2, c, 0, 0.15, 0), ball(0.14, PAL.leafDark, 0.17, 0.11, 0.05)); }
export function flowers(c = PAL.pink) { const g = new THREE.Group(); [[0, 0], [0.14, 0.08], [-0.1, 0.12], [0.05, -0.13]].forEach(([x, z], i) => { g.add(cyl(0.012, 0.012, 0.12, 4, PAL.leafDark, x, 0, z), ball(0.05, i % 2 ? c : PAL.yellow, x, 0.15, z, 0)); }); return g; }
export function lampPost() {
  const mat = glowMat(PAL.cream); const g = G(cyl(0.03, 0.04, 0.7, 6, PAL.dark), (() => { const b = mk(new THREE.IcosahedronGeometry(0.1, 0), mat); b.position.y = 0.76; return b; })());
  g.userData.lampAt = new THREE.Vector3(0, 0.76, 0); return g;
}
export function signpost(c = PAL.coral) { return G(cyl(0.03, 0.03, 0.55, 5, PAL.woodDark), box(0.4, 0.2, 0.05, c, 0, 0.42, 0)); }

/* ---------- buildings: each returns a group standing on y = 0 ---------- */
function windowBox(w, h, x, y, z, side = 'z') { const m = mk(new THREE.BoxGeometry(side === 'z' ? w : 0.04, h, side === 'z' ? 0.04 : w), glowMat()); m.position.set(x, y, z); m.castShadow = false; return m; }

export function house(wall = PAL.cream, roof = PAL.coral) {
  const g = G(box(1.15, 0.75, 1.0, wall), gable(1.35, 0.6, 1.18, roof, 0, 0.75, 0), box(0.16, 0.42, 0.16, PAL.rock, 0.3, 0.95, -0.2),
    box(0.26, 0.45, 0.04, PAL.woodDark, 0, 0, 0.51), windowBox(0.24, 0.24, -0.36, 0.42, 0.51), windowBox(0.24, 0.24, 0.36, 0.42, 0.51), windowBox(0.3, 0.24, 0.585, 0.42, 0, 'x'));
  return g;
}
export function arcade() {
  const sm = own(PAL.mint, { emissive: PAL.mint, emissiveIntensity: 0.25 }); sm.userData.glow = true; sm.userData.glowColor = PAL.mint; sm.userData.base = 0.25;
  const screen = mk(new THREE.BoxGeometry(0.7, 0.42, 0.05), sm); screen.position.set(0, 0.62, 0.53);
  const st = bake(G(box(1.2, 1.0, 1.0, PAL.purple), box(1.3, 0.12, 1.1, 0x5e538f, 0, 1.0, 0), screen,
    box(0.8, 0.14, 0.2, 0x5e538f, 0, 0.26, 0.56), ball(0.06, PAL.yellow, -0.2, 0.44, 0.6, 0), ball(0.06, PAL.pink, 0.2, 0.44, 0.6, 0),
    box(0.04, 0.5, 0.5, PAL.yellow, 0.62, 0.3, 0), cyl(0.2, 0.24, 0.1, 8, PAL.dark, 0, 1.12, 0)));
  // joystick on the roof: the silhouette that says "games"
  const stick = bake(G(cyl(0.04, 0.04, 0.36, 6, PAL.stone, 0, 0, 0), ball(0.14, PAL.red, 0, 0.44, 0))); stick.position.set(0, 1.2, 0);
  const g = G(st, stick); g.userData.tick = (t) => { stick.rotation.z = Math.sin(t * 3.1) * 0.35; stick.rotation.x = Math.cos(t * 2.3) * 0.25; sm.userData.base = 0.3 + 0.25 * Math.sin(t * 7) * Math.sin(t * 1.3); };
  return g;
}
export function library() {
  const g = G(box(1.5, 0.1, 1.2, PAL.stone), box(1.3, 0.78, 0.95, 0xf6e7c8, 0, 0.1, -0.05), gable(1.5, 0.45, 1.25, PAL.blue, 0, 0.96, 0), box(1.5, 0.09, 1.25, PAL.navy, 0, 0.88, 0));
  for (let i = 0; i < 4; i++) g.add(cyl(0.06, 0.06, 0.78, 6, PAL.white, -0.51 + i * 0.34, 0.1, 0.5));
  g.add(box(0.24, 0.5, 0.04, PAL.woodDark, 0, 0.1, 0.44), windowBox(0.3, 0.3, 0.66, 0.5, 0, 'x'));
  // a stack of big books beside it
  g.add(box(0.44, 0.1, 0.3, PAL.coral, 0.98, 0, 0.36), box(0.4, 0.1, 0.28, PAL.yellow, 0.96, 0.1, 0.38), box(0.36, 0.1, 0.26, PAL.mint, 0.99, 0.2, 0.35));
  return g;
}
export function stall() {
  const sign = G(cyl(0.2, 0.12, 0.14, 10, PAL.white, 0, 1.22, -0.12), cyl(0.17, 0.17, 0.03, 10, PAL.orange, 0, 1.335, -0.12)); const ch1 = box(0.02, 0.36, 0.02, PAL.woodDark, 0.06, 1.3, -0.12); ch1.rotation.z = -0.5; const ch2 = box(0.02, 0.36, 0.02, PAL.woodDark, 0.12, 1.3, -0.12); ch2.rotation.z = -0.62; sign.add(ch1, ch2);
  const g = G(sign, box(1.0, 0.42, 0.5, PAL.wood, 0, 0, 0.05), box(1.06, 0.06, 0.58, PAL.cream, 0, 0.42, 0.05));
  [[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.35], [0.5, 0.35]].forEach(([x, z]) => g.add(cyl(0.03, 0.03, 1.0, 5, PAL.woodDark, x, 0, z)));
  for (let i = 0; i < 6; i++) { const s = box(0.19, 0.06, 0.85, i % 2 ? PAL.white : PAL.red, -0.475 + i * 0.19, 1.0, 0.08); s.rotation.x = 0.28; g.add(s); }
  g.add(cyl(0.11, 0.07, 0.09, 8, PAL.white, -0.2, 0.48, 0.1), ball(0.07, PAL.orange, -0.2, 0.57, 0.1, 0), cyl(0.11, 0.07, 0.09, 8, PAL.white, 0.2, 0.48, 0.1), ball(0.07, PAL.yellow, 0.2, 0.57, 0.1, 0));
  const lan = mk(new THREE.IcosahedronGeometry(0.09, 0), glowMat(PAL.red)); lan.position.set(0.5, 0.82, 0.42); g.add(lan);
  g.userData.puff = { at: new THREE.Vector3(-0.2, 0.7, 0.1), every: 0.9, color: 0xffffff };
  return g;
}
export function cafe() {
  const g = G(box(0.9, 0.7, 0.8, PAL.pink, -0.1, 0, -0.1), box(1.0, 0.1, 0.9, PAL.cream, -0.1, 0.7, -0.1), windowBox(0.4, 0.3, -0.1, 0.42, 0.31), box(0.2, 0.42, 0.04, PAL.woodDark, 0.2, 0, 0.31));
  const aw = box(0.9, 0.05, 0.36, PAL.mint, -0.1, 0.62, 0.46); aw.rotation.x = 0.3; g.add(aw);
  g.add(cyl(0.16, 0.16, 0.04, 8, PAL.white, 0.62, 0.26, 0.45), cyl(0.025, 0.025, 0.26, 5, PAL.dark, 0.62, 0, 0.45), cyl(0.02, 0.02, 0.7, 5, PAL.woodDark, 0.62, 0.3, 0.45), cone(0.34, 0.16, 8, PAL.yellow, 0.62, 0.92, 0.45));
  return g;
}
export function lighthouse() {
  const g = G(cyl(0.42, 0.5, 0.14, 10, PAL.stone));
  const cols = [PAL.white, PAL.red, PAL.white, PAL.red]; let r = 0.36, y = 0.14;
  cols.forEach(c => { g.add(cyl(r - 0.045, r, 0.36, 10, c, 0, y, 0)); y += 0.36; r -= 0.045; });
  g.add(cyl(0.3, 0.3, 0.05, 10, PAL.dark, 0, y, 0));
  const lamp = mk(new THREE.CylinderGeometry(0.15, 0.15, 0.22, 8), own(PAL.yellow, { emissive: PAL.glow, emissiveIntensity: 0.5 })); lamp.material.userData.glow = true; lamp.material.userData.base = 0.5; lamp.position.set(0, y + 0.16, 0); g.add(lamp);
  g.add(cone(0.24, 0.22, 10, PAL.red, 0, y + 0.27, 0));
  bake(g); const piv = new THREE.Group(); piv.position.set(0, y + 0.16, 0);
  const bm = new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); bm.userData.beam = true;
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.5, 4.2, 14, 1, true), bm); beam.rotation.z = Math.PI / 2; beam.position.x = 2.1; piv.add(beam); g.add(piv);
  g.userData.tick = (t) => { piv.rotation.y = t * 0.8; }; g.userData.beamMat = bm;
  return g;
}
export function ferris() {
  const g = new THREE.Group(); const wheel = new THREE.Group(); wheel.position.y = 1.0;
  const ring = mk(new THREE.TorusGeometry(0.72, 0.035, 5, 14), PAL.white); wheel.add(ring);
  for (let i = 0; i < 7; i++) { const sp = box(0.03, 1.44, 0.03, PAL.stone, 0, -0.72, 0); const p = new THREE.Group(); p.rotation.z = i / 7 * Math.PI; p.add(sp); wheel.add(p); }
  const cabCols = [PAL.coral, PAL.yellow, PAL.mint, PAL.blue, PAL.pink, PAL.purple, PAL.orange]; const cabs = [];
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const c = box(0.2, 0.18, 0.16, cabCols[i], 0, -0.2, 0); const p = new THREE.Group(); p.position.set(Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0); p.add(c); wheel.add(p); cabs.push(p); }
  wheel.add(cyl(0.09, 0.09, 0.2, 8, PAL.coral, 0, -0.1, 0)); wheel.children[wheel.children.length - 1].rotation.x = Math.PI / 2;
  const legA = box(0.06, 1.15, 0.06, PAL.navy, -0.28, 0, 0.18); legA.rotation.z = -0.27; const legB = box(0.06, 1.15, 0.06, PAL.navy, 0.28, 0, 0.18); legB.rotation.z = 0.27;
  const legC = legA.clone(); legC.position.z = -0.18; const legD = legB.clone(); legD.position.z = -0.18;
  g.add(wheel, legA, legB, legC, legD, box(1.0, 0.08, 0.6, PAL.stone));
  g.rotation.y = Math.PI / 4; // face the camera
  g.userData.tick = (t) => { wheel.rotation.z = t * 0.35; cabs.forEach(c => { c.rotation.z = -wheel.rotation.z; }); };
  return g;
}
export function camp() {
  const g = G(cone(0.75, 1.15, 6, 0x9aa5ae, -0.25, 0, -0.3), cone(0.32, 0.42, 6, PAL.white, -0.25, 0.75, -0.3), cone(0.5, 0.7, 6, 0x8793a0, 0.3, 0, -0.45));
  const tent = gable(0.6, 0.42, 0.6, PAL.orange, 0.32, 0, 0.32); g.add(tent, box(0.14, 0.24, 0.02, PAL.dark, 0.32, 0, 0.63));
  const fire = mk(new THREE.ConeGeometry(0.07, 0.18, 5), own(PAL.orange, { emissive: 0xff7a2a, emissiveIntensity: 0.9 })); fire.position.set(-0.25, 0.1, 0.45); g.add(fire, cyl(0.1, 0.12, 0.04, 6, PAL.woodDark, -0.25, 0, 0.45));
  return g;
}
export function torii() {
  const g = G(cyl(0.07, 0.08, 1.1, 8, PAL.red, -0.42, 0, 0), cyl(0.07, 0.08, 1.1, 8, PAL.red, 0.42, 0, 0), box(1.25, 0.1, 0.16, PAL.red, 0, 1.08, 0), box(1.0, 0.08, 0.1, PAL.red, 0, 0.82, 0), box(1.35, 0.06, 0.2, PAL.dark, 0, 1.18, 0));
  g.rotation.y = Math.PI / 4; return g;
}
export function court() {
  const st = G(box(1.3, 0.05, 1.0, PAL.orange), box(1.2, 0.055, 0.03, PAL.white, 0, 0, 0), cyl(0.04, 0.04, 1.0, 6, PAL.dark, 0, 0, -0.5), box(0.5, 0.36, 0.04, PAL.white, 0, 0.85, -0.44));
  const hoop = mk(new THREE.TorusGeometry(0.11, 0.02, 4, 10), PAL.red); hoop.rotation.x = Math.PI / 2; hoop.position.set(0, 0.88, -0.3); st.add(hoop); bake(st);
  const bl = ball(0.1, PAL.orange, 0.3, 0.15, 0.2, 1); const g = G(st, bl);
  g.userData.tick = (t) => { const u = (t * 1.3) % 1; bl.position.y = 0.15 + Math.abs(Math.sin(u * Math.PI)) * 0.55; bl.position.x = 0.3 + Math.sin(t * 0.65) * 0.25; };
  return g;
}
export function stage() { // music
  const g = G(box(1.2, 0.18, 0.8, PAL.wood), box(1.2, 0.9, 0.06, PAL.navy, 0, 0.18, -0.37), box(0.18, 0.4, 0.16, PAL.dark, -0.42, 0.18, -0.2), box(0.18, 0.4, 0.16, PAL.dark, 0.42, 0.18, -0.2));
  g.add(cyl(0.015, 0.015, 0.5, 4, PAL.stone, 0, 0.18, 0.1), ball(0.05, PAL.dark, 0, 0.7, 0.1, 0)); const lm = [];
  [PAL.pink, PAL.yellow, PAL.mint].forEach((c, i) => { const m = glowMat(c); m.userData.glowColor = c; lm.push(m); const b = mk(new THREE.IcosahedronGeometry(0.06, 0), m); b.position.set(-0.4 + i * 0.4, 1.12, -0.36); g.add(b); });
  bake(g); g.userData.tick = (t) => { lm.forEach((m, i) => { m.userData.base = 0.35 + 0.35 * Math.sin(t * 5 + i * 2.1); }); }; g.userData.puff = { at: new THREE.Vector3(0.1, 0.9, 0.1), every: 1.3, color: PAL.pink, up: 1.4 };
  return g;
}
export function mailbox() {
  const flag = box(0.03, 0.14, 0.1, PAL.yellow, 0.12, 0.52, 0);
  const g = G(cyl(0.035, 0.035, 0.42, 5, PAL.woodDark), box(0.2, 0.2, 0.3, PAL.red, 0, 0.42, 0), box(0.21, 0.04, 0.31, 0xa84a3b, 0, 0.62, 0), flag); g.userData.flag = flag; return g;
}
export function dock(n = 5) {
  const g = new THREE.Group(); const L = n * 0.2;
  for (let i = 0; i < n; i++) g.add(box(0.5, 0.05, 0.17, i % 2 ? PAL.wood : 0xc89a6e, 0, 0.16, i * 0.2));
  for (let z = L - 0.15; z > 0.3; z -= 1.0) g.add(cyl(0.04, 0.04, 0.5, 5, PAL.woodDark, -0.24, -0.2, z), cyl(0.04, 0.04, 0.5, 5, PAL.woodDark, 0.24, -0.2, z)); return g;
}
export function boat(hullColor = PAL.coral, sailColor = PAL.white) {
  const hull = mk(new THREE.CylinderGeometry(0.16, 0.1, 0.62, 6), hullColor); hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 1.35); hull.position.y = 0.08;
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.34, 0); s.lineTo(0, 0.5); s.closePath();
  const sail = mk(new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false }), sailColor); sail.position.set(0.02, 0.22, 0);
  const g = G(hull, cyl(0.014, 0.014, 0.6, 4, PAL.woodDark, 0, 0.14, 0), sail); return g;
}
export function mailBoat() {
  const hull = mk(new THREE.CylinderGeometry(0.26, 0.17, 1.0, 6), PAL.blue); hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 1.3); hull.position.y = 0.12;
  const stripe = box(1.02, 0.07, 0.5, PAL.white, 0, 0.2, 0);
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.5, 0); s.lineTo(0, 0.72); s.closePath();
  const sail = mk(new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), PAL.cream); sail.position.set(0.0, 0.42, 0);
  const env = box(0.2, 0.14, 0.015, PAL.coral, 0.13, 0.5, 0.02);
  const flag = box(0.18, 0.1, 0.01, PAL.red, 0.09, 1.2, 0);
  const sack = ball(0.14, 0xe9d7b0, -0.28, 0.36, 0, 1); sack.scale.y = 1.15;
  const g = G(hull, stripe, cyl(0.02, 0.02, 1.0, 4, PAL.woodDark, 0, 0.28, 0), sail, env, flag, sack);
  const p = resident({ shirt: PAL.navy, hair: 0x2b2b33, cap: PAL.red, top: 'shirt', pants: 0x2a3350 }); p.scale.setScalar(0.85); p.position.set(0.3, 0.28, 0); p.rotation.y = Math.PI / 2; g.add(p);
  g.userData.postman = p; return g;
}

/* ---------- residents: slim low-poly people, about four heads tall, each with their own hair and clothes ---------- */
const HAIRS = ['short', 'long', 'bob', 'bun', 'pony', 'cap', 'beanie'];
export function resident({ shirt = PAL.coral, hair = PAL.dark, skin = 0xf0c8a4, cap = null, style = 'short', top = 'tee', bottom = 'pants', pants = 0x3d4560, shoes = 0xf3efe6, acc = null, accent = PAL.cream } = {}) {
  const g = new THREE.Group(); const st = new THREE.Group();
  if (cap && style === 'short') style = 'cap';
  // legs and shoes
  for (const sx of [-1, 1]) {
    const x = sx * 0.05;
    st.add(box(0.07, 0.04, 0.115, shoes, x, 0, 0.012));
    if (bottom === 'shorts') { st.add(cyl(0.031, 0.029, 0.15, 6, skin, x, 0.035, 0), cyl(0.043, 0.04, 0.13, 6, pants, x, 0.18, 0)); }
    else if (bottom === 'skirt') { st.add(cyl(0.031, 0.029, 0.26, 6, skin, x, 0.035, 0)); }
    else st.add(cyl(0.04, 0.034, 0.275, 6, pants, x, 0.035, 0));
  }
  if (bottom === 'skirt') { const sk = cyl(0.082, 0.125, 0.15, 8, pants, 0, 0.2, 0); sk.scale.z = 0.8; st.add(sk); }
  // torso: shoulders a little wider than the waist, flattened front to back
  const torso = cyl(0.098, 0.08, 0.25, 8, shirt, 0, 0.31, 0); torso.scale.z = 0.72; st.add(torso);
  if (top === 'jacket') { st.add(box(0.06, 0.24, 0.02, accent, 0, 0.315, 0.058)); }
  if (top === 'hoodie') { const hood = ball(0.062, shirt, 0, 0.565, -0.062, 0); hood.scale.set(1.25, 0.8, 1); st.add(hood, box(0.1, 0.05, 0.02, shirt, 0, 0.36, 0.066)); }
  if (top === 'shirt') { st.add(box(0.11, 0.028, 0.09, accent, 0, 0.548, 0.012)); }
  st.add(cyl(0.032, 0.036, 0.04, 6, skin, 0, 0.555, 0));
  // head and a small face
  const head = ball(0.1, skin, 0, 0.675, 0, 2); head.scale.y = 1.08; st.add(head);
  st.add(ball(0.0155, PAL.dark, -0.037, 0.672, 0.092, 0), ball(0.0155, PAL.dark, 0.037, 0.672, 0.092, 0));
  const hc = (r, len, col = hair) => { const m = mk(new THREE.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI * len), col); m.position.set(0, 0.684, -0.01); m.rotation.x = -0.62; return m; };
  if (style === 'cap' || style === 'beanie') {
    const col = cap || accent; st.add(hc(0.106, 0.56));
    if (style === 'cap') { const c = hc(0.113, 0.44, col); c.rotation.x = -0.2; c.position.y = 0.692; st.add(c, box(0.13, 0.016, 0.085, col, 0, 0.705, 0.11)); }
    else { const c = hc(0.116, 0.47, col); c.rotation.x = -0.4; c.position.y = 0.698; st.add(c, ball(0.028, col, 0, 0.812, -0.03, 0)); }
  } else {
    st.add(hc(0.109, style === 'bob' || style === 'long' ? 0.58 : 0.53));
    if (style === 'long') st.add(box(0.185, 0.27, 0.06, hair, 0, 0.44, -0.082));
    if (style === 'bob') st.add(box(0.21, 0.13, 0.085, hair, 0, 0.585, -0.062));
    if (style === 'bun') st.add(ball(0.046, hair, 0, 0.795, -0.035, 0));
    if (style === 'pony') { st.add(ball(0.04, hair, 0, 0.715, -0.118, 0)); const tail = cyl(0.028, 0.014, 0.15, 5, hair, 0, 0.555, -0.135); st.add(tail); }
  }
  if (acc === 'headphones') { const band = mk(new THREE.TorusGeometry(0.108, 0.012, 4, 10, Math.PI), PAL.dark); band.position.set(0, 0.69, 0); st.add(band, cyl(0.03, 0.03, 0.03, 6, PAL.dark, -0.108, 0.66, 0), cyl(0.03, 0.03, 0.03, 6, PAL.dark, 0.108, 0.66, 0)); st.children[st.children.length - 1].rotation.z = st.children[st.children.length - 2].rotation.z = Math.PI / 2; }
  if (acc === 'backpack') st.add(box(0.13, 0.17, 0.06, accent, 0, 0.35, -0.095));
  if (acc === 'tote') st.add(box(0.03, 0.11, 0.1, accent, 0.135, 0.22, 0.0), box(0.012, 0.2, 0.012, accent, 0.125, 0.33, 0.0));
  if (acc === 'scarf') { const sc = cyl(0.062, 0.07, 0.05, 8, accent, 0, 0.535, 0); st.add(sc, box(0.04, 0.12, 0.02, accent, 0.03, 0.42, 0.062)); }
  st.traverse(o => { o.receiveShadow = false; }); bake(st); g.add(st);
  // arms hang from the shoulders and swing as one piece
  const long = top !== 'tee';
  const arm = (sx) => { const a = new THREE.Group(); a.position.set(sx * 0.118, 0.535, 0);
    if (long) a.add(cyl(0.031, 0.027, 0.2, 6, shirt, 0, -0.2, 0)); else a.add(cyl(0.033, 0.03, 0.09, 6, shirt, 0, -0.09, 0), cyl(0.025, 0.023, 0.115, 6, skin, 0, -0.2, 0));
    a.add(ball(0.03, skin, 0, -0.222, 0, 0)); a.traverse(o => { o.receiveShadow = false; }); bake(a); a.userData.sx = sx; return a; };
  const armL = arm(-1), armR = arm(1); g.add(armL, armR);
  // lift: 0.24 = hanging, about 0.3 = held out in front, 0.42 = up in the air (the same numbers the old round arms used)
  const set = (a, v) => { const k = Math.min(1, Math.max(0, (v - 0.24) / 0.18)); const up = k < 0.45 ? 0 : (k - 0.45) / 0.55; const u = up * up * (3 - 2 * up);
    a.rotation.x = -Math.sin(Math.min(1, k / 0.5) * Math.PI / 2) * 1.25 * (1 - u); a.rotation.z = a.userData.sx * (0.1 + u * 2.45); };
  const arms = (l, r = l) => { set(armL, l); set(armR, r); }; arms(0.24);
  g.userData = { armL, armR, arms, phase: Math.random() * 10 };
  g.scale.setScalar(1.4);
  return g;
}
export { HAIRS };

/* ---------- bridge between two points ---------- */
let _endGlow = null; function endGlow() { if (!_endGlow) { _endGlow = glowMat(PAL.cream); _endGlow.userData.base = 0.15; } return _endGlow; }
export function makeBridge(a, b, { green = false } = {}) {
  const g = new THREE.Group(); const d = new THREE.Vector3().subVectors(b, a); const len = d.length(); const dir = d.clone().normalize(); const side = new THREE.Vector3(-dir.z, 0, dir.x);
  const n = Math.max(6, Math.round(len / 0.27)); const yaw = Math.atan2(dir.x, dir.z); const planks = [], lanterns = [], posts = []; const gP = new THREE.Group(), gO = new THREE.Group(), gLP = new THREE.Group(); g.add(gP, gO, gLP);
  const cols = green ? [0x8fc4a0, 0x78b08c] : [PAL.wood, 0xc89a6e];
  const yAt = (t) => 0.2 + Math.sin(Math.PI * t) * Math.min(0.5, len * 0.05);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n; const p = a.clone().addScaledVector(d, t); const pl = box(0.62, 0.07, 0.21, cols[i % 2], 0, 0, 0); pl.position.set(p.x, yAt(t), p.z); pl.rotation.y = yaw;
    pl.userData = { t, y: yAt(t), order: Math.min(i, n - 1 - i) }; pl.visible = false; gP.add(pl); planks.push(pl);
  }
  for (let i = 1; i < n - 1; i += 3) {
    for (const sgn of [-1, 1]) {
      const t = (i + 0.5) / n; const p = a.clone().addScaledVector(d, t).addScaledVector(side, sgn * 0.33);
      const post = cyl(0.03, 0.035, 0.5, 5, PAL.woodDark, 0, 0, 0); post.position.set(p.x, yAt(t) + 0.25, p.z);
      const mat = new THREE.MeshStandardMaterial({ color: 0xfff1c9, emissive: PAL.glow, emissiveIntensity: 0, roughness: 0.6, flatShading: true });
      const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 0), mat); bulb.position.set(p.x, yAt(t) + 0.58, p.z); bulb.castShadow = false;
      post.visible = bulb.visible = false; post.userData = bulb.userData = { t, order: Math.min(i, n - 1 - i) };
      post.visible = true; gLP.add(post); g.add(bulb); lanterns.push({ bulb, mat, post, t: t + (sgn > 0 ? 0.001 : 0), pos: bulb.position, on: 0 });
    }
  }
  // a festive layer of little flags: only shown while the bridge is lit after a recent swap
  const fest = new THREE.Group(); const fcols = [PAL.coral, PAL.yellow, PAL.mint, PAL.pink, PAL.blue]; const nf = Math.round(n * 1.4);
  for (const sgn of [-1, 1]) for (let i = 0; i < nf; i++) { const t = 0.05 + 0.9 * (i + 0.5) / nf; const p = a.clone().addScaledVector(d, t).addScaledVector(side, sgn * 0.33); const fl = mk(new THREE.ConeGeometry(0.06, 0.15, 3), fcols[(i + (sgn > 0 ? 2 : 0)) % 5]); fl.castShadow = false; fl.scale.z = 0.3; fl.rotation.set(Math.PI, yaw + Math.PI / 2, 0); fl.position.set(p.x, yAt(t) + 0.47 - 0.05 * Math.abs(Math.sin(i * 1.05)), p.z); fest.add(fl); }
  bake(fest); fest.visible = false; g.add(fest); bake(gLP); gLP.visible = false;
  // under-posts into the water at each end and the middle
  [0.12, 0.5, 0.88].forEach(t => { const p = a.clone().addScaledVector(d, t); const leg = cyl(0.04, 0.04, yAt(t) + 0.4, 5, PAL.woodDark, 0, 0, 0); leg.position.set(p.x, (yAt(t) - 0.4) / 2, p.z); leg.userData = { t, order: Math.round(Math.min(t, 1 - t) * n) }; leg.visible = false; gO.add(leg); posts.push(leg); });
  const gEnd = new THREE.Group(); [[0.05, 1], [0.95, -1]].forEach(([t, sgn]) => { const p = a.clone().addScaledVector(d, t).addScaledVector(side, sgn * 0.42); const post = cyl(0.035, 0.045, 0.78, 6, PAL.dark, 0, 0, 0); post.position.set(p.x, yAt(t) + 0.3, p.z); const bulb = mk(new THREE.IcosahedronGeometry(0.11, 0), endGlow()); bulb.position.set(p.x, yAt(t) + 0.74, p.z); bulb.castShadow = false; gEnd.add(post, bulb); }); bake(gEnd); g.add(gEnd);
  g.userData = { planks, lanterns, posts, n, a, b, len, half: Math.ceil(n / 2), yAt, gP, gO, gLP, gEnd, fest, mid: a.clone().lerp(b, 0.5), baked: false };
  return g;
}

/* ---------- water ---------- */
export function makeWater() {
  const mat = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, deep: { value: new THREE.Color(0x2c7387) }, shallow: { value: new THREE.Color(0x62b3b2) }, line: { value: new THREE.Color(0xe2f4ee) }, lineAmt: { value: 0.55 }, center: { value: new THREE.Vector3() }, isles: { value: Array.from({ length: 16 }, () => new THREE.Vector3(0, 0, 0)) } },
    vertexShader: `varying vec3 wp; void main(){ vec4 w = modelMatrix*vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `
      uniform float t; uniform vec3 deep; uniform vec3 shallow; uniform vec3 line; uniform float lineAmt; uniform vec3 center; uniform vec3 isles[16]; varying vec3 wp;
      void main(){
        vec2 p = wp.xz;
        float n = sin(p.x*0.35 + t*0.25)*cos(p.y*0.3 - t*0.2)*0.5 + 0.5;
        vec3 col = mix(deep, shallow, n*0.55);
        // shallow turquoise halo and a foam line around every island
        float halo = 0.0; float foam = 0.0;
        for(int i=0;i<16;i++){ float r = isles[i].z; if(r>0.0){ float d = distance(p, isles[i].xy); if (d > r*2.05 + 1.0) continue;
          float an = atan(p.y-isles[i].y, p.x-isles[i].x); float w = r*1.28 + 0.12*sin(an*5.0 + t*0.8);
          halo = max(halo, 1.0 - smoothstep(w, w + r*0.75, d));
          float ring = w + 0.22 + 0.07*sin(t*1.3 + float(i));
          foam = max(foam, (1.0 - smoothstep(0.0, 0.07, abs(d - ring))) * 0.8);
          float ring2 = w + 0.62 + 0.1*sin(t*0.9 + float(i)*2.0);
          foam = max(foam, (1.0 - smoothstep(0.0, 0.045, abs(d - ring2))) * 0.35 * step(0.0, sin(an*3.0 + t*0.4 + float(i))));
        } }
        col = mix(col, shallow*1.12 + vec3(0.03,0.08,0.06), halo*0.75);
        // little drifting wave marks
        vec2 q = p*vec2(0.55,1.5) + vec2(t*0.22, 0.0);
        vec2 cell = floor(q); vec2 f = fract(q) - 0.5;
        float h = fract(sin(dot(cell, vec2(12.9898,78.233)))*43758.5453);
        float mark = (1.0 - smoothstep(0.0, 0.05, abs(f.y + 0.12*sin(f.x*6.283)))) * smoothstep(0.42, 0.2, abs(f.x)) * step(0.72, h) * (0.6+0.4*sin(t*1.5 + h*20.0));
        col = mix(col, line, clamp(foam + mark*0.8, 0.0, 1.0) * lineAmt);
        float cn = sin(p.x*0.07 + t*0.05)*sin(p.y*0.09 - t*0.04) + 0.6*sin((p.x+p.y)*0.05 + t*0.03);
        col *= 1.0 - 0.09*smoothstep(0.45, 1.1, cn);
        float v = smoothstep(14.0, 44.0, distance(p, center.xz));
        col = mix(col, deep*0.72, v*0.7);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat); m.rotation.x = -Math.PI / 2; m.position.y = 0;
  return m;
}

/* ---------- soft glow sprite for lanterns ---------- */
let glowTex = null;
export function glowSprite(color = 0xffd66b, size = 1.2) {
  if (!glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128); glowTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(size); return s;
}
export function fogPuff() {
  const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color: 0xe3ecf2, transparent: true, opacity: 0.0, roughness: 1, flatShading: false, depthWrite: false });
  [[0, 0, 0, 0.6], [0.6, -0.05, 0.1, 0.45], [-0.55, -0.05, -0.1, 0.42], [0.2, 0.1, -0.35, 0.36]].forEach(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat); b.position.set(x, y, z); b.scale.y = 0.55; g.add(b); });
  g.userData.mat = mat; return g;
}
export function cloud() {
  const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true, transparent: true, opacity: 0.92 });
  [[0, 0, 0, 0.8], [0.8, -0.1, 0.1, 0.55], [-0.75, -0.12, -0.05, 0.5], [0.25, 0.25, -0.2, 0.5]].forEach(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat); b.position.set(x, y, z); b.scale.y = 0.6; b.castShadow = true; g.add(b); });
  return g;
}

/* ---------- activity bubble above a resident ---------- */
const iconCache = {};
function iconTexture(kind) {
  if (iconCache[kind]) return iconCache[kind];
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = 'rgba(40,50,80,.22)'; x.beginPath(); x.arc(64, 60, 50, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 56, 50, 0, 7); x.fill(); x.beginPath(); x.moveTo(50, 100); x.lineTo(64, 124); x.lineTo(78, 100); x.fill();
  x.lineCap = 'round'; x.lineJoin = 'round'; const R = (X, Y, W, H, r, col) => { x.fillStyle = col; x.beginPath(); if (x.roundRect) x.roundRect(X, Y, W, H, r); else x.rect(X, Y, W, H); x.fill(); }; const C = (X, Y, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); };
  if (kind === 'game') { R(28, 40, 72, 36, 16, '#8a6cf0'); R(40, 53, 18, 6, 2, '#fff'); R(46, 47, 6, 18, 2, '#fff'); C(78, 52, 5, '#ffc94d'); C(88, 62, 5, '#ff8fb1'); }
  else if (kind === 'study') { R(30, 34, 34, 46, 4, '#4f8fe8'); R(64, 34, 34, 46, 4, '#6aa5f5'); x.strokeStyle = '#fff'; x.lineWidth = 4; [44, 54, 64].forEach(y => { x.beginPath(); x.moveTo(38, y); x.lineTo(56, y); x.moveTo(72, y); x.lineTo(90, y); x.stroke(); }); }
  else if (kind === 'food') { x.fillStyle = '#f2705a'; x.beginPath(); x.arc(64, 54, 30, 0, Math.PI); x.fill(); R(34, 48, 60, 8, 4, '#d6523e'); x.strokeStyle = '#9a6238'; x.lineWidth = 5; x.beginPath(); x.moveTo(52, 46); x.lineTo(70, 20); x.moveTo(62, 46); x.lineTo(84, 22); x.stroke(); }
  else if (kind === 'trip') { x.fillStyle = '#8fd46b'; x.beginPath(); x.moveTo(26, 80); x.lineTo(52, 36); x.lineTo(70, 62); x.lineTo(82, 46); x.lineTo(102, 80); x.fill(); C(86, 30, 9, '#ffc94d'); }
  else if (kind === 'sport') { C(64, 56, 28, '#ff9a4a'); x.strokeStyle = '#7a3d12'; x.lineWidth = 4; x.beginPath(); x.moveTo(36, 56); x.lineTo(92, 56); x.moveTo(64, 28); x.lineTo(64, 84); x.stroke(); x.beginPath(); x.arc(30, 56, 22, -0.9, 0.9); x.stroke(); x.beginPath(); x.arc(98, 56, 22, Math.PI - 0.9, Math.PI + 0.9); x.stroke(); }
  else if (kind === 'music') { x.strokeStyle = '#3b3550'; x.lineWidth = 7; x.beginPath(); x.moveTo(52, 74); x.lineTo(52, 32); x.lineTo(84, 26); x.lineTo(84, 68); x.stroke(); C(44, 76, 11, '#3b3550'); C(76, 70, 11, '#3b3550'); }
  else if (kind === 'coffee') { R(36, 40, 44, 40, 8, '#c98b53'); x.strokeStyle = '#c98b53'; x.lineWidth = 7; x.beginPath(); x.arc(82, 58, 12, -1.2, 1.2); x.stroke(); x.strokeStyle = '#b9b2a6'; x.lineWidth = 4; x.beginPath(); x.moveTo(50, 32); x.quadraticCurveTo(44, 24, 52, 16); x.moveTo(66, 32); x.quadraticCurveTo(60, 24, 68, 16); x.stroke(); }
  else if (kind === 'quiet') { C(42, 58, 7, '#b9c2cc'); C(64, 58, 7, '#b9c2cc'); C(86, 58, 7, '#b9c2cc'); }
  else if (kind === 'heart') { x.fillStyle = '#ff6f91'; x.beginPath(); x.moveTo(64, 86); x.bezierCurveTo(20, 56, 36, 22, 64, 42); x.bezierCurveTo(92, 22, 108, 56, 64, 86); x.fill(); }
  else { x.fillStyle = '#ffc94d'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 13 : 30; x.lineTo(64 + Math.cos(a) * r, 56 + Math.sin(a) * r); } x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; iconCache[kind] = t; return t;
}
export function bubble(kind) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTexture(kind), transparent: true, depthTest: false, depthWrite: false })); s.renderOrder = 10; s.center.set(0.5, 0); s.userData.kind = kind; return s; }
export function setBubble(s, kind) { s.material.map = iconTexture(kind); s.userData.kind = kind; }

export function campfire() {
  const fire = mk(new THREE.ConeGeometry(0.09, 0.24, 5), own(PAL.orange, { emissive: 0xff7a2a, emissiveIntensity: 0.9 })); fire.position.y = 0.16; fire.castShadow = false;
  const g = G(cyl(0.16, 0.18, 0.05, 7, PAL.rock), fire); g.userData.puff = { at: new THREE.Vector3(0, 0.35, 0), every: 0.8, color: 0xdddddd }; const l1 = box(0.3, 0.06, 0.06, PAL.woodDark, 0, 0.03, 0); l1.rotation.y = 0.7; const l2 = box(0.3, 0.06, 0.06, PAL.woodDark, 0, 0.03, 0); l2.rotation.y = -0.7; g.add(l1, l2); g.userData.fire = fire; return g;
}
export function gull() {
  const g = new THREE.Group(); const body = ball(0.09, PAL.white, 0, 0, 0, 0); body.scale.set(1, 0.7, 2.2); const wl = new THREE.Group(), wr = new THREE.Group();
  const a = box(0.34, 0.02, 0.14, PAL.white, 0.17, 0, 0), b = box(0.34, 0.02, 0.14, PAL.white, -0.17, 0, 0); wl.add(a); wr.add(b); g.add(body, wl, wr, ball(0.03, PAL.orange, 0, 0, 0.2, 0)); g.userData = { wl, wr }; g.traverse(o => { o.receiveShadow = false; }); return g;
}
export function crate() {
  const g = G(box(0.5, 0.5, 0.5, 0xfff3dc), box(0.52, 0.1, 0.52, PAL.coral, 0, 0.2, 0), box(0.1, 0.52, 0.52, PAL.coral, 0, 0, 0)); const bow = ball(0.1, PAL.coral, 0, 0.56, 0, 0); g.add(bow); return bake(g);
}

export const THINGS = { tree, palm, house, arcade, library, stall, cafe, lighthouse, ferris, camp, torii, court, stage };
export const THING_NAMES = { tree: 'Friendship tree', arcade: 'Arcade', library: 'Library', stall: 'Noodle stall', cafe: 'Café', lighthouse: 'Lighthouse', ferris: 'Ferris wheel', camp: 'Mountain camp', torii: 'Shrine gate', court: 'Court', stage: 'Stage', house: 'House' };

export function stones(n = 3) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = cyl(0.17 - i * 0.015, 0.19 - i * 0.015, 0.05, 7, i % 2 ? PAL.stone : 0xbfc7cd, 0, 0, 0); m.castShadow = false; m.userData.i = i; g.add(m); } return g; }
