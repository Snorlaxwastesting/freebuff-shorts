/* ------------------------------------------------------------------ */
/*  The alley                                                          */
/* ------------------------------------------------------------------ */
const wetMat = new THREE.MeshStandardMaterial({ map: wetTex, color: 0xb8c4e8, roughness: 0.3, metalness: 0.22 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(8, 20), wetMat);
ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -3); ground.receiveShadow = true; scene.add(ground);

// alley walls
const wallL = box(0.6, 11, 20, brickMat(1.2, 9, 0xbfd0ff), -2.6, 5.5, -3);
const wallR = box(0.6, 11, 20, brickMat(1.2, 9, 0xd0b8f0), 2.6, 5.5, -3);
scene.add(wallL, wallR);
const backW = box(6.4, 11, 0.5, brickMat(2, 4, 0x9fb0e0), 0, 5.5, -10.35); scene.add(backW);

// ledges, pipes, vents on the walls
const ledgeL = box(0.18, 0.16, 20, concreteMat, -2.2, 2.25, -3); const ledgeR = box(0.18, 0.16, 20, concreteMat, 2.2, 2.25, -3);
scene.add(ledgeL, ledgeR);
for (const [px, pz] of [[-2.24, -0.6], [-2.24, -4.9], [2.24, -0.2], [2.24, -6.9]]) {
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 9, 6), ironMat); pipe.position.set(px, 4.5, pz); scene.add(pipe);
}
for (const [ax, ay, az] of [[-2.1, 3.4, -5.6], [2.1, 3.2, -1.9], [-2.12, 4.4, -1.6]]) {
  const ac = box(0.36, 0.5, 0.7, new THREE.MeshStandardMaterial({ color: 0x25314e, roughness: 0.6, metalness: 0.3 }), ax, ay, az, true); scene.add(ac);
  const grille = box(0.04, 0.32, 0.5, ironMat, ax + (ax < 0 ? 0.19 : -0.19), ay, az); scene.add(grille);
}
// dark windows on the upper walls with a hint of cold light
for (const [wx, wy, wz] of [[-2.28, 5.4, -3.6], [-2.28, 5.4, -1.2], [2.28, 5.6, -5.6], [2.28, 5.6, -2.8], [2.28, 5.6, -8.0], [-2.28, 5.4, -6.4]]) {
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.25), new THREE.MeshStandardMaterial({ color: 0x0c1630, emissive: 0x1a3a6a, emissiveIntensity: 0.55, roughness: 0.4 }));
  win.position.set(wx, wy, wz); win.rotation.y = wx < 0 ? Math.PI / 2 : -Math.PI / 2; scene.add(win);
  const sill = box(0.12, 0.08, 1.06, concreteMat, wx + (wx < 0 ? 0.04 : -0.04), wy - 0.68, wz); scene.add(sill);
}

// neon signs
function neon(color, x, y, z, w, h, d, sx, sy) {
  const mat = new THREE.MeshBasicMaterial({ color, fog: false });
  const m = box(w, h, d, mat, x, y, z); scene.add(m);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0.55 }));
  s.position.set(x + (x < 0 ? 0.15 : -0.15), y, z); s.scale.set(sx, sy, 1); scene.add(s);
  return { m, mat, s };
}
const neonCyan = [
  neon(0x3de0ff, -2.25, 3.55, -2.2, 0.07, 1.7, 0.07, 2.2, 3.2),
  neon(0x3de0ff, -2.25, 4.36, -2.55, 0.07, 0.07, 0.8, 2.0, 1.6),
  neon(0x3de0ff, -2.25, 2.78, -2.2, 0.07, 0.07, 0.7, 1.8, 1.4),
  neon(0x59f0ff, -2.25, 3.55, -2.2, 0.05, 1.2, 0.05, 1.4, 2.2)
];
const neonPink = [
  neon(0xff3f9e, 2.25, 4.15, -4.3, 0.07, 0.07, 1.7, 3.0, 2.0),
  neon(0xff3f9e, 2.25, 3.82, -3.55, 0.07, 0.62, 0.07, 2.0, 2.2),
  neon(0xff6ac0, 2.25, 4.15, -4.3, 0.05, 0.05, 1.2, 2.0, 1.2)
];

// hanging lanterns along the right wall
function makeLantern(scale = 1) {
  const g = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({ color: 0x2a1a10, emissive: 0xffb450, emissiveIntensity: 0, roughness: 0.4 });
  g.add(box(0.22, 0.05, 0.22, ironMat, 0, 0.17, 0));
  g.add(box(0.13, 0.07, 0.13, ironMat, 0, 0.23, 0));
  g.add(box(0.16, 0.24, 0.16, coreMat, 0, 0, 0));
  for (const [dx, dz] of [[-0.09, -0.09], [0.09, -0.09], [-0.09, 0.09], [0.09, 0.09]]) g.add(box(0.035, 0.3, 0.035, ironMat, dx, 0, dz));
  g.add(box(0.22, 0.05, 0.22, ironMat, 0, -0.17, 0));
  g.add(box(0.05, 0.1, 0.05, ironMat, 0, 0.3, 0));
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffb45a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0.85 });
  const glow = new THREE.Sprite(glowMat); glow.position.set(0, 0, 0.05); glow.scale.set(1.15, 1.15, 1); g.add(glow);
  g.scale.setScalar(scale);
  return { group: g, coreMat, glowMat, glow };
}
const alleyLanterns = [];
const laneZ = [-1.4, -2.9, -4.4, -5.9, -7.4];
const laneTake = [1.1, 2.4, 3.35, 4.3, 9.95];
for (let i = 0; i < laneZ.length; i++) {
  const z = laneZ[i];
  const hook = box(0.42, 0.055, 0.055, ironMat, 2.1, 2.98, z); scene.add(hook);
  scene.add(box(0.055, 0.14, 0.055, ironMat, 1.9, 2.92, z));
  const L = makeLantern(1);
  L.group.position.set(2.04, 2.56, z); scene.add(L.group);
  // warm light pool on the wet ground below
  const puddleMat = new THREE.MeshBasicMaterial({ map: glowTex, color: 0xffb060, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const puddle = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.5), puddleMat);
  puddle.rotation.x = -Math.PI / 2; puddle.position.set(1.55, 0.015, z); scene.add(puddle);
  alleyLanterns.push({ ...L, hook, puddleMat, take: laneTake[i], z, phase: i * 1.9 });
  scene.add(L.group);
}
// cold neon reflections in the puddles
function coldPuddle(x, z, sx, sz, color, op) {
  const mat = new THREE.MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), mat); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.012, z); scene.add(m);
  return mat;
}
const pCyan = coldPuddle(-1.35, -2.2, 2.0, 2.6, 0x2bb8e8, 0.42);
const pCyan2 = coldPuddle(-1.5, 0.2, 1.8, 1.6, 0x2bb8e8, 0.28);
const pPink = coldPuddle(1.35, -4.2, 2.0, 2.6, 0xe83a92, 0.4);
const pPink2 = coldPuddle(1.2, -1.5, 1.5, 1.4, 0xe83a92, 0.22);

// trash bin where the kid hides
const bin = new THREE.Group();
{
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.29, 0.74, 9), new THREE.MeshStandardMaterial({ color: 0x2a3550, roughness: 0.55, metalness: 0.45 }));
  b.position.y = 0.37; b.castShadow = true; bin.add(b);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.07, 9), ironMat); lid.position.y = 0.77; bin.add(lid);
  const handle = box(0.2, 0.05, 0.06, ironMat, 0, 0.84, 0); bin.add(handle);
  bin.position.set(-1.72, 0, -4.75); bin.rotation.y = 0.4; scene.add(bin);
  // a few scraps by the bin
  const scrap = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.24), new THREE.MeshStandardMaterial({ color: 0x8a94b0, roughness: 0.9 }));
  scrap.rotation.x = -Math.PI / 2; scrap.rotation.z = 0.5; scrap.position.set(-1.2, 0.016, -4.5); scene.add(scrap);
}

// the broken little house at the end of the alley
const shedZ = -9.72;
const roomTex = texFrom(256, (g, s) => {
  const gr = g.createLinearGradient(0, 0, 0, s);
  gr.addColorStop(0, '#2a1808'); gr.addColorStop(0.55, '#8a4a1c'); gr.addColorStop(1, '#ffb45a');
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
  // warm central glow
  const gl = g.createRadialGradient(128, 128, 10, 128, 128, 150);
  gl.addColorStop(0, 'rgba(255,220,150,.95)'); gl.addColorStop(0.5, 'rgba(255,170,80,.35)'); gl.addColorStop(1, 'rgba(255,150,60,0)');
  g.fillStyle = gl; g.fillRect(0, 0, s, s);
  // floor
  g.fillStyle = '#5a3418'; g.fillRect(0, 196, s, 60);
  g.fillStyle = 'rgba(255,200,120,.25)'; g.fillRect(0, 196, s, 5);
  // row of old lanterns on the back wall
  for (let i = 0; i < 5; i++) {
    const lx = 26 + i * 34, ly = 46;
    g.strokeStyle = '#3a2410'; g.lineWidth = 3; g.beginPath(); g.moveTo(lx, ly - 16); g.lineTo(lx, ly - 10); g.stroke();
    g.fillStyle = '#3a2410'; g.fillRect(lx - 7, ly - 10, 14, 4);
    g.fillStyle = i < 3 ? '#ffd27a' : '#c98a3a'; g.fillRect(lx - 5, ly - 6, 10, 13);
    g.fillStyle = '#3a2410'; g.fillRect(lx - 7, ly + 7, 14, 3);
  }
  // little shadows sitting together (heads + small bodies + bright eyes)
  const kid = (kx, ky, sc, tilt) => {
    g.save(); g.translate(kx, ky); g.rotate(tilt); g.scale(sc, sc);
    g.fillStyle = '#170c26'; g.beginPath(); g.ellipse(0, 34, 24, 34, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(0, -6, 20, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8ff4ff'; g.fillRect(-10, -9, 6, 6); g.fillRect(5, -9, 6, 6);
    g.restore();
  };
  kid(172, 150, 0.85, -0.12); kid(208, 152, 0.95, 0.05); kid(242, 156, 0.72, 0.16);
  // toys on the floor
  g.fillStyle = '#e8a03a'; g.beginPath(); g.arc(58, 210, 11, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#3a7ad8'; g.fillRect(92, 198, 18, 18); g.fillStyle = '#d8483e'; g.fillRect(114, 204, 14, 12);
  g.fillStyle = '#6a4a2a'; g.fillRect(150, 202, 26, 14); g.fillStyle = '#c8c0b8'; g.fillRect(156, 190, 12, 12);
});
const shed = new THREE.Group(); scene.add(shed);
let windowMesh;
{
  const wallM = new THREE.MeshStandardMaterial({ color: 0x141c34, roughness: 0.9 });
  const wx0 = -0.95, wx1 = 0.62, wy0 = 1.3, wy1 = 2.45; // window hole
  const fz = shedZ;
  shed.add(box(wx0 - (-1.9), 3.3, 0.3, wallM, (-1.9 + wx0) / 2, 1.65, fz - 0.15));
  shed.add(box(1.75 - wx1, 3.3, 0.3, wallM, (wx1 + 1.75) / 2, 1.65, fz - 0.15));
  shed.add(box(wx1 - wx0, wy0, 0.3, wallM, (wx0 + wx1) / 2, wy0 / 2, fz - 0.15));
  shed.add(box(wx1 - wx0, 3.3 - wy1, 0.3, wallM, (wx0 + wx1) / 2, (wy1 + 3.3) / 2, fz - 0.15));
  // roof strip
  const roof = box(4.0, 0.16, 0.8, new THREE.MeshStandardMaterial({ color: 0x2a3350, roughness: 0.8, metalness: 0.2 }), -0.05, 3.36, fz - 0.1); roof.rotation.x = 0.1; shed.add(roof);
  // window pane with the room picture
  const wm = new THREE.MeshBasicMaterial({ map: roomTex, color: 0x101418, fog: true });
  const wc = new THREE.Mesh(new THREE.PlaneGeometry(wx1 - wx0, wy1 - wy0), wm);
  wc.position.set((wx0 + wx1) / 2, (wy0 + wy1) / 2, fz - 0.02); shed.add(wc);
  windowMesh = wc;
  // window frame + cross bars
  const fr = new THREE.MeshStandardMaterial({ color: 0x2c3858, roughness: 0.8 });
  shed.add(box(wx1 - wx0 + 0.16, 0.09, 0.2, fr, (wx0 + wx1) / 2, wy0 - 0.04, fz + 0.06));
  shed.add(box(wx1 - wx0 + 0.16, 0.09, 0.2, fr, (wx0 + wx1) / 2, wy1 + 0.04, fz + 0.06));
  shed.add(box(0.07, wy1 - wy0, 0.14, fr, (wx0 + wx1) / 2, (wy0 + wy1) / 2, fz + 0.05));
  shed.add(box(wx1 - wx0, 0.06, 0.14, fr, (wx0 + wx1) / 2, (wy0 + wy1) / 2 + 0.08, fz + 0.05));
  // hooks for the two lanterns that will be given
  for (const hx of [1.32, -1.28]) {
    shed.add(box(0.05, 0.24, 0.05, ironMat, hx, 2.16, fz + 0.04));
    shed.add(box(0.05, 0.05, 0.16, ironMat, hx, 2.27, fz + 0.11));
  }
  const sign = box(1.5, 0.34, 0.06, woodMat, -0.16, 3.0, fz + 0.05); shed.add(sign);
}
const windowMat = windowMesh.material;
// additive bloom in front of the window (lights up with the room)
const windowGlowMat = new THREE.MeshBasicMaterial({ map: glowTex, color: 0xffb45a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const windowGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.0), windowGlowMat);
windowGlow.position.set(-0.16, 1.86, shedZ + 0.12); shed.add(windowGlow);
const shedPuddleMat = new THREE.MeshBasicMaterial({ map: glowTex, color: 0xffb45a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const shedPuddle = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.4), shedPuddleMat);
shedPuddle.rotation.x = -Math.PI / 2; shedPuddle.position.set(-0.1, 0.018, -8.8); scene.add(shedPuddle);
// lanterns of the house
const shedA = makeLantern(0.95); shedA.group.position.set(1.32, 1.82, shedZ + 0.14); shedA.group.visible = false; scene.add(shedA.group);
const shedB = makeLantern(0.78); shedB.group.position.set(-1.28, 1.86, shedZ + 0.14); shedB.group.visible = false; scene.add(shedB.group);
// crate the kid steps on
const crate = box(0.56, 0.42, 0.56, woodMat, -1.2, 0.21, -9.05, true); scene.add(crate);
scene.add(box(0.6, 0.05, 0.6, woodMat, -1.2, 0.44, -9.05));

// rain
const RAIN = 300;
const rainPos = new Float32Array(RAIN * 6);
const rainSeed = [];
for (let i = 0; i < RAIN; i++) {
  const x = -2.3 + Math.random() * 4.6, y = Math.random() * 7, z = -10 + Math.random() * 16.5, len = 0.22 + Math.random() * 0.18;
  rainSeed.push({ x, y, z, len, sp: 9 + Math.random() * 4 });
  const o = i * 6; rainPos[o] = x; rainPos[o + 1] = y; rainPos[o + 2] = z; rainPos[o + 3] = x - 0.03; rainPos[o + 4] = y + len; rainPos[o + 5] = z;
}
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xa8c8ff, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
rain.frustumCulled = false; scene.add(rain);
