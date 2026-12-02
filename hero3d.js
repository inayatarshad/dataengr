// "Data, by design" — a floating rock island (sources) with an exploded stack of
// pipeline layers above it: glass data lake, pearl transform grid, iridescent
// feature surface, and a crystal model. Callouts label each layer.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const D = window.PORTFOLIO;
const hero = document.querySelector('.hero3d');
const canvas = document.getElementById('scene');
const svg = document.getElementById('leaders');
const box = document.getElementById('callouts');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ACCENT = '#ff4d2e', INK = '#141414';

// ---------- noise ----------
const P = new Uint8Array(512);
{ const p = [...Array(256).keys()]; let s = 1337;
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = t => t * t * t * (t * (t * 6 - 15) + 10), lerp = (a, b, t) => a + (b - a) * t;
const grad = (h, x, y, z) => { const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
function noise(x, y, z) {
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
  x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
  const u = fade(x), v = fade(y), w = fade(z);
  const A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z, B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z;
  return lerp(lerp(lerp(grad(P[AA] & 15, x, y, z), grad(P[BA] & 15, x - 1, y, z), u),
    lerp(grad(P[AB] & 15, x, y - 1, z), grad(P[BB] & 15, x - 1, y - 1, z), u), v),
    lerp(lerp(grad(P[AA + 1] & 15, x, y, z - 1), grad(P[BA + 1] & 15, x - 1, y, z - 1), u),
      lerp(grad(P[AB + 1] & 15, x, y - 1, z - 1), grad(P[BB + 1] & 15, x - 1, y - 1, z - 1), u), v), w);
}
const fbm = (x, y, z, o = 5) => { let a = 0, f = 1, amp = 0.5; for (let i = 0; i < o; i++) { a += amp * noise(x * f, y * f, z * f); f *= 2.03; amp *= 0.5; } return a; };
let seed = 42; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- renderer / scene ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { hero.classList.add('no-webgl'); throw e; }
let dpr = Math.min(window.devicePixelRatio || 1, 2);
const uTime = { value: 0 }; // shared clock for the shader-driven motion
// inject a vertex snippet after three's <begin_vertex> (and optionally <beginnormal_vertex>)
function animate(mat, vert, norm) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vert);
    if (norm) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + norm);
  };
  return mat;
}
renderer.setPixelRatio(dpr);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
const key = new THREE.DirectionalLight(0xfff1e0, 3.1);
key.position.set(3.5, 9, 4.5);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 4.2, bottom: -2.8, near: 2, far: 22 });
key.shadow.bias = -0.0005; key.shadow.normalBias = 0.025; key.shadow.radius = 5;
scene.add(key, new THREE.HemisphereLight(0xffffff, 0xb9ae9a, 0.35));
const rim = new THREE.DirectionalLight(0xdfe8ff, 0.9); rim.position.set(-5, 3, -4); scene.add(rim);

const world = new THREE.Group(); scene.add(world);
const rig = new THREE.Group(); world.add(rig);
const pickables = [];
const layers = []; // {group, baseY, spread, radius, idx}

// cheap invisible hit-shapes for hover picking (never raycast the detailed meshes)
const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
function addLayer(group, baseY, spread, radius, hit = [radius, 0.3, 0]) {
  const idx = layers.length;
  const proxy = new THREE.Mesh(new THREE.CylinderGeometry(hit[0], hit[0], hit[1], 24), proxyMat);
  proxy.position.y = hit[2]; proxy.userData.layer = idx; group.add(proxy); pickables.push(proxy);
  rig.add(group);
  layers.push({ group, baseY, spread, radius, idx, lift: 0 });
}

// ---------- 01 SOURCES: floating rock island ----------
function topY(x, z) {
  const d = Math.min(1, (x * x + z * z) / 2.3);
  return 0.1 + 0.07 * fbm(x * 1.3, 11, z * 1.3) + Math.sqrt(1 - d) * 0.07;
}
function makeIsland() {
  const g = new THREE.IcosahedronGeometry(1, 80);
  const pos = g.attributes.position, v = new THREE.Vector3(), col = [];
  const moss = new THREE.Color('#4f6233'), moss2 = new THREE.Color('#33421f'), soil = new THREE.Color('#5a4633');
  const rock = new THREE.Color('#a39a8c'), dark = new THREE.Color('#5a5249'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r = 1 + 0.2 * fbm(v.x * 1.8 + 3, v.y * 1.8, v.z * 1.8);
    let x = v.x * 1.55 * r, z = v.z * 1.55 * r, y;
    if (v.y > 0) {
      y = topY(x, z);
      c.copy(moss).lerp(moss2, 0.5 + 0.5 * noise(x * 4, 1, z * 4));
      if (v.y < 0.22) c.lerp(soil, (1 - v.y / 0.22) * 0.9);
    } else {
      const depth = -v.y;
      const ridge = Math.abs(noise(x * 3.2, depth * 2.5, z * 3.2));
      y = -depth * (1.35 + 0.8 * fbm(x * 0.9, 5, z * 0.9)) * (1 - 0.22 * ridge);
      const taper = 1 - Math.pow(depth, 1.5) * 0.8;
      x *= taper; z *= taper;
      const band = 0.5 + 0.5 * Math.sin(y * 24 + fbm(x * 2, y * 2, z * 2) * 7);
      c.copy(rock).lerp(dark, 0.3 * band + 0.45 * depth + 0.25 * ridge);
      if (depth < 0.1) c.lerp(soil, 1 - depth / 0.1);
    }
    pos.setXYZ(i, x, y, z);
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 }));
  m.castShadow = m.receiveShadow = true;

  const grp = new THREE.Group(); grp.add(m);
  // grass tufts
  const blade = new THREE.ConeGeometry(0.014, 0.16, 3, 1); blade.translate(0, 0.08, 0);
  // grass sways in the wind (vertex shader, per-blade phase from its position)
  const grassMat = animate(new THREE.MeshStandardMaterial({ roughness: 0.75 }), `
    float hh = clamp(position.y / 0.16, 0., 1.); hh *= hh;
    vec2 ip = vec2(instanceMatrix[3].x, instanceMatrix[3].z);
    transformed.x += (sin(uTime * 1.7 + ip.x * 2.6 + ip.y * 1.9) + 0.5 * sin(uTime * 3.1 + ip.x * 5.3)) * 0.04 * hh;
    transformed.z += cos(uTime * 1.3 + ip.y * 3.0) * 0.025 * hh;`);
  const grass = new THREE.InstancedMesh(blade, grassMat, 7000);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), gc = new THREE.Color();
  let n = 0;
  while (n < grass.count) {
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 1.3;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    if (noise(x * 2.2, 4, z * 2.2) < -0.12) continue; // bare patches
    e.set((rnd() - 0.5) * 0.7, rnd() * 6, (rnd() - 0.5) * 0.7); q.setFromEuler(e);
    const h = 0.5 + rnd() * 1.3; s.set(1, h, 1); p.set(x, topY(x, z) - 0.01, z);
    grass.setMatrixAt(n, M.compose(p, q, s));
    grass.setColorAt(n, gc.setHSL(0.2 + rnd() * 0.07, 0.38 + rnd() * 0.22, 0.16 + rnd() * 0.14));
    n++;
  }
  grass.castShadow = true;
  grp.add(grass);
  // pebbles
  const peb = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: '#b3ab9e', roughness: 0.9, flatShading: true }), 26);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2, rr = 0.3 + rnd() * 1.05, x = Math.cos(a) * rr, z = Math.sin(a) * rr, k = 0.025 + rnd() * 0.05;
    e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e); s.set(k * 1.3, k * 0.8, k);
    peb.setMatrixAt(i, M.compose(p.set(x, topY(x, z) + k * 0.3, z), q, s));
  }
  peb.castShadow = true; grp.add(peb);
  return grp;
}
addLayer(makeIsland(), 0, 0, 1.6, [1.45, 2.4, -0.95]);

// ---------- 02 DATA LAKE: frosted glass slab holding data blocks ----------
const lake = (() => {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(new RoundedBoxGeometry(2.05, 0.16, 2.05, 6, 0.07), new THREE.MeshPhysicalMaterial({
    color: '#bcd8cd', transparent: true, opacity: 0.5, roughness: 0.08, metalness: 0, ior: 1.45,
    clearcoat: 1, clearcoatRoughness: 0.05, specularIntensity: 1, envMapIntensity: 1.4, depthWrite: false
  }));
  glass.castShadow = true; glass.renderOrder = 2; g.add(glass);
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const blocks = new THREE.InstancedMesh(cube, new THREE.MeshStandardMaterial({ color: INK, roughness: 0.5 }), 12 * 12);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  let i = 0; const cells = [];
  for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) {
    const h = 0.02 + rnd() * 0.07, x = -0.77 + a * 0.14, z = -0.77 + b * 0.14, hot = rnd() < 0.06;
    cells.push({ x, z, h, hot, ph: rnd() * 6.28, d: Math.hypot(x, z) });
    blocks.setMatrixAt(i, M.compose(p.set(x, -0.045 + h / 2, z), q, s.set(0.085, h, 0.085)));
    blocks.setColorAt(i, hot ? c.set(ACCENT) : c.set(rnd() < 0.5 ? '#2a2a2a' : '#5b5b58'));
    i++;
  }
  g.add(blocks);
  addLayer(g, 1.0, 0.18, 1.1);
  return { blocks, cells };
})();

// ---------- 03 TRANSFORM: ceramic plate with a rippling grid of pearls ----------
const pearls = (() => {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new RoundedBoxGeometry(2.05, 0.06, 2.05, 4, 0.03), new THREE.MeshStandardMaterial({ color: '#f4f2ee', roughness: 0.55 }));
  plate.castShadow = plate.receiveShadow = true; g.add(plate);
  const N = 15, mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.036, 14, 10), new THREE.MeshPhysicalMaterial({
    color: '#ffffff', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 1, sheenColor: new THREE.Color('#e8e2ff'), iridescence: 0.5
  }), N * N);
  mesh.castShadow = true; mesh.receiveShadow = true;
  const c = new THREE.Color(), cells = [];
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) {
    const x = -0.84 + a * 0.12, z = -0.84 + b * 0.12, i = cells.length;
    const kind = rnd() < 0.08 ? 2 : rnd() < 0.05 ? 1 : 0; // 1 = filtered (ink), 2 = flagged
    cells.push({ x, z, d: Math.hypot(x, z), kind });
    mesh.setColorAt(i, kind === 1 ? c.set(INK) : kind === 2 ? c.set('#d9d4cc') : c.set('#ffffff'));
  }
  g.add(mesh);
  addLayer(g, 1.62, 0.36, 1.1);
  return { mesh, cells };
})();

// ---------- 04 FEATURES: iridescent sculpted surface with sampled points ----------
{
  const g = new THREE.Group();
  const geo = new THREE.PlaneGeometry(2.0, 2.0, 150, 150); geo.rotateX(-Math.PI / 2);
  const h = (x, z) => { const e = Math.min(1, (1 - Math.max(Math.abs(x), Math.abs(z))) * 5); return 0.2 * fbm(x * 1.15 + 2, 3, z * 1.15) * e; };
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, h(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  // live rolling waves on top of the sculpted shape (same field moves the points and bends the normals)
  const WAVE = `
    float ed = clamp((1. - max(abs(position.x), abs(position.z))) * 5., 0., 1.);
    float wa = position.x * 3.6 + uTime * 1.1, wb = position.z * 3.1 - uTime * 0.8, wc = (position.x + position.z) * 6. - uTime * 2.;
    transformed.y += (sin(wa) * cos(wb) * 0.05 + sin(wc) * 0.012) * ed;`;
  const WAVE_N = `
    float ed2 = clamp((1. - max(abs(position.x), abs(position.z))) * 5., 0., 1.);
    float na = position.x * 3.6 + uTime * 1.1, nb = position.z * 3.1 - uTime * 0.8, nc = (position.x + position.z) * 6. - uTime * 2.;
    float dx = (0.18 * cos(na) * cos(nb) + 0.072 * cos(nc)) * ed2, dz = (-0.155 * sin(na) * sin(nb) + 0.072 * cos(nc)) * ed2;
    objectNormal = normalize(objectNormal + vec3(-dx, 0., -dz));`;
  const surf = new THREE.Mesh(geo, animate(new THREE.MeshPhysicalMaterial({
    color: '#d9d2ea', roughness: 0.16, metalness: 0.25, iridescence: 1, iridescenceIOR: 1.35,
    iridescenceThicknessRange: [180, 620], clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide
  }), WAVE, WAVE_N));
  surf.castShadow = surf.receiveShadow = true; g.add(surf);
  const pts = [];
  for (let a = 0; a <= 32; a++) for (let b = 0; b <= 32; b++) { const x = -0.96 + a * 0.06, z = -0.96 + b * 0.06; pts.push(x, h(x, z) + 0.012, z); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  g.add(new THREE.Points(pg, animate(new THREE.PointsMaterial({ color: INK, size: 0.016, transparent: true, opacity: 0.8 }), WAVE)));
  addLayer(g, 2.28, 0.6, 1.1);
}

// ---------- 05 MODEL: crystal with a warm core ----------
const crystal = (() => {
  const g = new THREE.Group();
  // brilliant-cut gem profile: pavilion point → girdle → crown → table
  const prof = [[0, -0.42], [0.3, 0.02], [0.31, 0.05], [0.22, 0.15], [0.13, 0.18], [0, 0.18]].map(([x, y]) => new THREE.Vector2(x, y));
  const gemGeo = new THREE.LatheGeometry(prof, 12).toNonIndexed(); gemGeo.computeVertexNormals();
  const gem = new THREE.Mesh(gemGeo, new THREE.MeshPhysicalMaterial({
    color: '#b9c8ec', transparent: true, opacity: 0.72, roughness: 0.0, metalness: 0.1, ior: 2.1,
    iridescence: 1, iridescenceIOR: 1.8, clearcoat: 1, specularIntensity: 1, envMapIntensity: 2.2, flatShading: true
  }));
  gem.scale.setScalar(1.25); gem.castShadow = true; g.add(gem);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), new THREE.MeshBasicMaterial({ color: ACCENT }));
  g.add(core);
  const glow = new THREE.PointLight(ACCENT, 2.4, 2.6, 2); g.add(glow);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.0035, 6, 160), new THREE.MeshBasicMaterial({ color: INK }));
  ring.rotation.x = Math.PI / 2.25; g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.002, 6, 160), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.45 }));
  ring2.rotation.x = Math.PI / 1.8; ring2.rotation.y = 0.4; g.add(ring2);
  addLayer(g, 3.05, 0.9, 0.42, [0.45, 1.1, 0]);
  return { g, gem, core, glow, ring, ring2 };
})();

// soft radial sprite texture (used for the crystal halo and the mist)
function blob(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, col]) => gr.addColorStop(o, col)); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- crystal FX: halo, wire core, satellites, shockwaves ----------
const fx = (() => {
  const g = crystal.g;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: blob([[0, 'rgba(255,110,70,.55)'], [0.35, 'rgba(255,140,90,.18)'], [1, 'rgba(255,160,120,0)']]), depthWrite: false }));
  halo.scale.setScalar(1.5); halo.renderOrder = 3; g.add(halo);
  const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.16, 1)), new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.85 }));
  g.add(wire);
  const sats = [0, 1, 2].map(k => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(k === 0 ? 0.032 : 0.022, 20, 14),
      new THREE.MeshStandardMaterial({ color: k === 0 ? ACCENT : INK, roughness: 0.3, metalness: 0.4 }));
    m.castShadow = true; g.add(m);
    return { m, r: 0.5 + k * 0.14, sp: 1.3 - k * 0.3, tilt: new THREE.Euler(0.5 + k * 0.6, k * 1.1, 0.3 * k), off: k * 2.1 };
  });
  const waves = [0, 1].map(() => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.006, 6, 128), new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, depthWrite: false }));
    m.rotation.x = Math.PI / 2; g.add(m); return m;
  });
  return { halo, wire, sats, waves };
})();

// ---------- scanner: a plane that sweeps up through the whole stack ----------
const scan = (() => {
  const g = new THREE.Group(), S = 1.2;
  const sq = new THREE.BufferGeometry().setFromPoints([[-S, -S], [S, -S], [S, S], [-S, S]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const line = new THREE.LineLoop(sq, new THREE.LineBasicMaterial({ color: ACCENT, transparent: true }));
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(S * 2, S * 2).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  g.add(line, sheet); rig.add(g);
  return { g, line, sheet };
})();

// ---------- data streams: three spirals rising from the island and narrowing into the model ----------
const NS = 3, NB = 72;
const streams = new THREE.InstancedMesh(new THREE.SphereGeometry(0.025, 10, 8), new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2 }), NS * NB);
{ const c = new THREE.Color(); for (let i = 0; i < NS * NB; i++) streams.setColorAt(i, c.set(Math.floor(i / NB) === 0 ? ACCENT : INK)); }
streams.frustumCulled = false; rig.add(streams);

// ---------- rock debris orbiting under the island ----------
const debris = (() => {
  const geo = new THREE.IcosahedronGeometry(1, 4), pos = geo.attributes.position, v = new THREE.Vector3(), col = [];
  const rock = new THREE.Color('#6f675c'), dark = new THREE.Color('#3b352e'), moss = new THREE.Color('#3f5228'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); const r = 1 + 0.38 * fbm(v.x * 1.6, v.y * 1.6, v.z * 1.6);
    v.multiplyScalar(r); v.y *= 0.8; pos.setXYZ(i, v.x, v.y, v.z);
    c.copy(rock).lerp(dark, 0.5 + 0.5 * noise(v.x * 4, v.y * 4, v.z * 4)); if (v.y > 0.45) c.lerp(moss, 0.8);
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const N = 12, mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), N);
  mesh.castShadow = true; mesh.frustumCulled = false; rig.add(mesh);
  const items = [...Array(N)].map(() => ({ a: rnd() * 6.28, r: 1.6 + rnd() * 0.6, y: -0.2 - rnd() * 1.1, s: 0.06 + rnd() * 0.13,
    w: (0.05 + rnd() * 0.08) * (rnd() < 0.5 ? 1 : -1), ph: rnd() * 6.28, rx: rnd() * 6.28, ry: rnd() * 6.28 }));
  return { mesh, items };
})();

// ---------- mist drifting under the island ----------
const mist = (() => {
  const tex = blob([[0, 'rgba(255,255,255,.75)'], [0.5, 'rgba(250,250,247,.25)'], [1, 'rgba(250,250,247,0)']]);
  return [...Array(7)].map((_, k) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, transparent: true, opacity: 0.8 }));
    const it = { s, a: k / 7 * 6.28, r: 0.6 + rnd() * 0.9, y: -1.2 - rnd() * 1.1, sc: 1.4 + rnd() * 1.3 };
    s.scale.setScalar(it.sc); world.add(s); return it;
  });
})();

// ---------- drafting guides + data particles ----------
{
  const pts = [];
  for (const [x, z] of [[-1.05, -1.05], [1.05, -1.05], [1.05, 1.05], [-1.05, 1.05]]) pts.push(x, 0.15, z, x, 3.4, z);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const lines = new THREE.LineSegments(g, new THREE.LineDashedMaterial({ color: INK, dashSize: 0.05, gapSize: 0.05, transparent: true, opacity: 0.35 }));
  lines.computeLineDistances(); rig.add(lines);
}
const NP = 520, pPos = new Float32Array(NP * 3), pSpd = new Float32Array(NP);
const spawn = (i, anywhere) => {
  const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.9;
  pPos[i * 3] = Math.cos(a) * r; pPos[i * 3 + 2] = Math.sin(a) * r;
  pPos[i * 3 + 1] = anywhere ? 0.2 + rnd() * 3 : 0.2; pSpd[i] = 0.12 + rnd() * 0.3;
};
for (let i = 0; i < NP; i++) spawn(i, true);
const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: INK, size: 0.018, transparent: true, opacity: 0.7, depthWrite: false }));
rig.add(particles);

// soft floating shadow far below the island
{
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'), gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(40,36,30,.38)'); gr.addColorStop(0.5, 'rgba(40,36,30,.12)'); gr.addColorStop(1, 'rgba(40,36,30,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = -2.7; world.add(m);
}

// ---------- callouts ----------
const SVGNS = 'http://www.w3.org/2000/svg';
const callouts = D.layers.map((L, i) => {
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'callout';
  el.innerHTML = `<b>${L.n}</b><span class="t">${L.t}</span><span class="s">${L.s}</span>`;
  box.appendChild(el);
  const line = document.createElementNS(SVGNS, 'polyline');
  const dot = document.createElementNS(SVGNS, 'rect'); dot.setAttribute('width', 5); dot.setAttribute('height', 5);
  svg.append(line, dot);
  el.addEventListener('pointerenter', () => { hoverLabel = i; });
  el.addEventListener('pointerleave', () => { hoverLabel = -1; });
  el.addEventListener('focus', () => { hoverLabel = i; });
  el.addEventListener('blur', () => { hoverLabel = -1; });
  return { el, line, dot, w: 0, h: 0, y: 0 };
});

// ---------- layout / camera framing ----------
let W = 1, H = 1, narrow = false;
const target = new THREE.Vector3();
let camDist = 12;
function resize() {
  const r = hero.getBoundingClientRect(); W = r.width; H = r.height;
  renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.updateProjectionMatrix();
  narrow = W < 760;
  const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const needH = narrow ? 8.0 : 7.7, needW = narrow ? 5.3 : 7.5;
  camDist = Math.max((needH / 2) / tanV, (needW / 2) / (tanV * camera.aspect));
  // object sits right of centre on wide screens, lower-centre on narrow ones
  const visW = 2 * camDist * tanV * camera.aspect;
  world.position.set(narrow ? 0 : visW * 0.13, narrow ? -0.55 : 0, 0);
  target.set(0, 0.75 + world.position.y + (narrow ? 1.25 : 0), 0); // on phones the object sits lower, under the headline and motto
  callouts.forEach(c => { c.w = c.el.offsetWidth; c.h = c.el.offsetHeight; });
}

// ---------- interaction ----------
let hoverLabel = -1, hoverMesh = -1, yaw = 0.6, yawVel = 0, dragging = false, lastX = 0, mx = 0, my = 0, smx = 0, smy = 0;
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; canvas.classList.add('drag'); canvas.setPointerCapture(e.pointerId); });
addEventListener('pointerup', () => { dragging = false; canvas.classList.remove('drag'); });
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1;
  if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; yawVel = dx * 0.006; yaw += dx * 0.006; }
  ndc.set(mx, -my); ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(pickables, false)[0];
  hoverMesh = hit ? hit.object.userData.layer : -1;
});
canvas.addEventListener('pointerleave', () => { hoverMesh = -1; mx = my = 0; });

// ---------- loop ----------
const clock = new THREE.Clock();
const M = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
const tmp = new THREE.Vector3(), right = new THREE.Vector3(), eu = new THREE.Euler();
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
let explode = 0.4, visible = true, first = true;

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05), t = reduce ? 6 : clock.elapsedTime;
  const intro = reduce ? 1 : ease((t - 2.0) / 1.4); // callouts appear once the last layer has landed
  const active = hoverLabel >= 0 ? hoverLabel : hoverMesh;

  // rotation: auto spin + drag inertia
  if (!dragging && !reduce) { yawVel *= 0.94; yaw += yawVel + dt * 0.12; }
  rig.rotation.y = yaw;

  // explode stack on hover, breathe slowly otherwise
  explode += ((active >= 0 ? 1 : 0.42 + 0.06 * Math.sin(t * 0.6)) - explode) * Math.min(1, dt * 3);
  uTime.value = t;
  layers.forEach((L, i) => {
    L.lift += ((active === i ? 0.12 : 0) - L.lift) * Math.min(1, dt * 6);
    const y = L.baseY + L.spread * explode + Math.sin(t * 0.9 + i * 1.3) * 0.025 * i + L.lift;
    // each layer drops in from above in turn, with a springy overshoot
    const li = reduce ? 1 : Math.min(1, Math.max(0, (t - 0.35 - i * 0.24) / 1.3));
    const k = 1.9, b = li === 0 ? 0 : 1 + (k + 1) * Math.pow(li - 1, 3) + k * Math.pow(li - 1, 2);
    L.group.position.y = i === 0 ? Math.sin(t * 0.7) * 0.03 : y + (1 - b) * 2.2;
    L.group.scale.setScalar(i === 0 ? 1 : lerp(0.6, 1, Math.min(1, b)));
    L.group.rotation.y = i === 0 ? 0 : (1 - Math.min(1, b)) * 1.6;
    L.group.visible = i === 0 || li > 0;
  });

  // data lake blocks pump like an equalizer, a pulse rippling out from the centre
  {
    const { blocks, cells } = lake;
    cells.forEach((c, i) => {
      const w = 0.5 + 0.5 * Math.sin(t * 2.6 - c.d * 6 + c.ph * 0.35);
      const h = c.h * (0.45 + 1.5 * w) + (c.hot ? 0.06 * (0.5 + 0.5 * Math.sin(t * 4 + c.ph)) : 0);
      blocks.setMatrixAt(i, M.compose(pv.set(c.x, -0.045 + h / 2, c.z), q, sv.set(0.085, h, 0.085)));
    });
    blocks.instanceMatrix.needsUpdate = true;
  }

  // pearls ripple — "rows being processed"
  const { mesh, cells } = pearls;
  cells.forEach((c, i) => {
    const w = Math.max(0, Math.sin(t * 2.2 - c.d * 5));
    const y = 0.075 + (c.kind === 1 ? 0 : w * 0.07), s = c.kind === 1 ? 0.75 : 0.9 + w * 0.25;
    mesh.setMatrixAt(i, M.compose(pv.set(c.x, y, c.z), q, sv.set(s, s, s)));
  });
  mesh.instanceMatrix.needsUpdate = true;

  // crystal
  crystal.gem.rotation.y = t * 0.5; crystal.gem.rotation.x = Math.sin(t * 0.4) * 0.15 + 0.2;
  crystal.ring.rotation.z = t * 0.25; crystal.ring2.rotation.z = -t * 0.18;
  crystal.glow.intensity = 2.2 + Math.sin(t * 2) * 0.6;
  crystal.core.scale.setScalar(1 + Math.sin(t * 2) * 0.12);
  fx.wire.rotation.set(t * 0.7, t * 1.1, 0);
  fx.halo.material.opacity = 0.75 + Math.sin(t * 2) * 0.25;
  fx.halo.scale.setScalar(1.35 + Math.sin(t * 2) * 0.12);
  fx.sats.forEach(s => {
    const a = t * s.sp + s.off;
    s.m.position.set(Math.cos(a) * s.r, 0, Math.sin(a) * s.r).applyEuler(s.tilt);
  });
  fx.waves.forEach((m, k) => {
    const ph = ((t / 2.6 + k * 0.5) % 1 + 1) % 1;
    m.scale.setScalar(0.25 + ph * 1.9); m.material.opacity = (1 - ph) * (1 - ph) * 0.7;
  });

  // scanner sweeps the full height of the stack
  {
    const top = layers[4].group.position.y + 0.5, ph = ((t - 1.5) / 5.5 % 1 + 1) % 1, on = t > 2.6 ? Math.sin(ph * Math.PI) : 0;
    scan.g.position.y = lerp(-0.1, top, ph);
    scan.line.material.opacity = 0.85 * on; scan.sheet.material.opacity = 0.07 * on;
    scan.g.visible = on > 0.01;
  }

  // data streams spiral upward and converge on the model
  {
    const yTop = layers[4].group.position.y, grow = reduce ? 1 : Math.min(1, Math.max(0, (t - 1.6) / 1.2));
    for (let s = 0; s < NS; s++) for (let k = 0; k < NB; k++) {
      const u = ((k / NB + t * 0.06 + s / NS) % 1 + 1) % 1;
      const r = lerp(1.55, 0.12, Math.pow(u, 1.35)), ang = s * 2.094 + u * 6.283 * 1.6 + t * 0.25;
      const pulse = Math.pow(0.5 + 0.5 * Math.sin(k * 0.55 - t * 5 + s), 6);
      const sz = Math.sin(u * Math.PI) * (0.45 + 1.1 * pulse) * grow;
      streams.setMatrixAt(s * NB + k, M.compose(pv.set(Math.cos(ang) * r, lerp(0.2, yTop, u), Math.sin(ang) * r), q, sv.set(sz, sz, sz)));
    }
    streams.instanceMatrix.needsUpdate = true;
  }

  // debris orbits and tumbles; mist drifts
  debris.items.forEach((d, i) => {
    const a = d.a + t * d.w;
    tmp.set(d.rx + t * 0.3, d.ry + t * 0.2, 0); q.setFromEuler(eu.set(tmp.x, tmp.y, 0));
    debris.mesh.setMatrixAt(i, M.compose(pv.set(Math.cos(a) * d.r, d.y + Math.sin(t * 0.8 + d.ph) * 0.07, Math.sin(a) * d.r), q, sv.set(d.s, d.s, d.s)));
  });
  debris.mesh.instanceMatrix.needsUpdate = true; q.identity();
  mist.forEach((m, k) => {
    const a = m.a + t * 0.04;
    m.s.position.set(Math.cos(a) * m.r, m.y + Math.sin(t * 0.3 + k) * 0.08, Math.sin(a) * m.r);
    m.s.material.opacity = 0.55 + 0.25 * Math.sin(t * 0.25 + k * 1.7);
  });

  // particles rise through the stack
  if (!reduce) {
    for (let i = 0; i < NP; i++) { pPos[i * 3 + 1] += pSpd[i] * dt; if (pPos[i * 3 + 1] > 3.4) spawn(i, false); }
    pGeo.attributes.position.needsUpdate = true;
  }

  // camera with gentle mouse parallax
  smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
  const az = 0.78 + smx * 0.12, el = 0.36 - smy * 0.06;
  camera.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(camDist).add(target);
  camera.lookAt(target);
  camera.updateMatrixWorld();

  renderer.render(scene, camera);
  placeCallouts(active, intro);

  if (first) { first = false; canvas.classList.add('ready'); }
}

function placeCallouts(active, intro) {
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  right.setFromMatrixColumn(camera.matrixWorld, 0);
  const sides = narrow ? [1, 1, 1, 1, 1] : [-1, 1, -1, 1, 1];
  const items = callouts.map((c, i) => {
    const L = layers[i];
    L.group.getWorldPosition(tmp);
    tmp.addScaledVector(right, sides[i] * L.radius * (i === 0 ? 0.85 : 1));
    if (i === 0) tmp.y += 0.05;
    tmp.project(camera);
    return { c, i, side: sides[i], ax: (tmp.x + 1) / 2 * W, ay: (1 - tmp.y) / 2 * H };
  });
  // vertical de-overlap per side
  for (const s of [-1, 1]) {
    const col = items.filter(o => o.side === s).sort((a, b) => a.ay - b.ay);
    let prev = -Infinity;
    col.forEach(o => { o.ly = Math.max(o.ay, prev + o.c.h + 10); prev = o.ly; });
  }
  const show = intro > 0.85;
  svg.classList.toggle('ready', show); box.classList.toggle('ready', show);
  items.forEach(({ c, i, side, ax, ay, ly }) => {
    const gap = narrow ? 26 : 70;
    let lx = side > 0 ? ax + gap : ax - gap - c.w;
    lx = Math.max(8, Math.min(W - c.w - 8, lx));
    const top = Math.max(8, Math.min(H - c.h - 8, ly - c.h / 2));
    c.el.style.transform = `translate(${lx.toFixed(1)}px, ${top.toFixed(1)}px)`;
    const ex = side > 0 ? lx : lx + c.w, ey = top + c.h / 2;
    const kx = ex - side * 18;
    c.line.setAttribute('points', `${ax.toFixed(1)},${ay.toFixed(1)} ${kx.toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
    c.dot.setAttribute('x', (ax - 2.5).toFixed(1)); c.dot.setAttribute('y', (ay - 2.5).toFixed(1));
    const on = active === i;
    c.el.classList.toggle('on', on); c.line.classList.toggle('on', on);
  });
}

// adaptive resolution: if a device can't keep up, quietly lower the render resolution
let acc = 0, cnt = 0, last = performance.now();
const libEl = document.getElementById('library'), libOpen = () => libEl && !libEl.hidden;
function loop(now) {
  if (visible && !document.hidden && !libOpen()) {
    frame();
    const ft = now - last; if (ft < 200) { acc += ft; cnt++; }
    if (cnt === 90) {
      if (acc / cnt > 24 && dpr > 0.75) { dpr = Math.max(0.75, dpr - 0.25); renderer.setPixelRatio(dpr); resize(); }
      acc = cnt = 0;
    }
  }
  last = now;
  requestAnimationFrame(loop);
}

new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
resize();
if (document.fonts) document.fonts.ready.then(resize);
if (reduce) { frame(); addEventListener('resize', () => frame()); } else requestAnimationFrame(loop);

if (new URLSearchParams(location.search).has('debug')) window.__hero = { renderer, scene };
