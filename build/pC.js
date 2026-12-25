/* ------------------------------------------------------------------ */
/*  Particles                                                          */
/* ------------------------------------------------------------------ */
class ParticlePool {
  constructor(count, size, tex, blending, opacity) {
    this.count = count; this.head = 0;
    this.pos = new Float32Array(count * 3); this.col = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3); this.life = new Float32Array(count);
    this.max = new Float32Array(count); this.grav = new Float32Array(count);
    for (let i = 0; i < count; i++) { this.pos[i * 3 + 1] = -999; this.col[i * 3] = this.col[i * 3 + 1] = this.col[i * 3 + 2] = 1; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const m = new THREE.PointsMaterial({ size, map: tex, vertexColors: true, transparent: true, opacity, blending, depthWrite: false, sizeAttenuation: true, fog: false });
    this.points = new THREE.Points(g, m); this.points.frustumCulled = false; this.geo = g; scene.add(this.points);
    this.c = new THREE.Color();
  }
  emit(x, y, z, n, color, speed, grav = 2, life = 1.2, spread = 0.4, up = 0.3) {
    const c = this.c.set(color);
    for (let i = 0; i < n; i++) {
      const j = this.head; this.head = (this.head + 1) % this.count;
      const a = Math.random() * Math.PI * 2, b = Math.random() * Math.PI * 2;
      const s = speed * (0.35 + Math.random() * 0.9);
      this.pos[j * 3] = x + (Math.random() - 0.5) * spread;
      this.pos[j * 3 + 1] = y + (Math.random() - 0.5) * spread;
      this.pos[j * 3 + 2] = z + (Math.random() - 0.5) * spread;
      this.vel[j * 3] = Math.cos(a) * Math.cos(b) * s;
      this.vel[j * 3 + 1] = Math.sin(b) * s * 0.8 + speed * up;
      this.vel[j * 3 + 2] = Math.sin(a) * Math.cos(b) * s * 0.6;
      const k = 0.7 + Math.random() * 0.5;
      this.col[j * 3] = Math.min(1, c.r * k); this.col[j * 3 + 1] = Math.min(1, c.g * k); this.col[j * 3 + 2] = Math.min(1, c.b * k);
      this.max[j] = life * (0.6 + Math.random() * 0.7); this.life[j] = this.max[j]; this.grav[j] = grav;
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.color.needsUpdate = true;
  }
  update(dt) {
    let any = false;
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] <= 0) continue;
      any = true; this.life[i] -= dt;
      if (this.life[i] <= 0) { this.pos[i * 3 + 1] = -999; continue; }
      this.vel[i * 3 + 1] -= this.grav[i] * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
    }
    if (any) this.geo.attributes.position.needsUpdate = true;
  }
  clear() { for (let i = 0; i < this.count; i++) { this.life[i] = 0; this.pos[i * 3 + 1] = -999; } this.geo.attributes.position.needsUpdate = true; }
}
const sparks = new ParticlePool(180, 0.11, dotTex, THREE.AdditiveBlending, 1);
const puff = new ParticlePool(70, 0.42, dotTex, THREE.NormalBlending, 0.36);

/* ------------------------------------------------------------------ */
/*  Milo (the kid)                                                     */
/* ------------------------------------------------------------------ */
function makeKid() {
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 0 });
  const bm = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; return m; };
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const coat = M(0xffd23a, { r: 0.55 }), coatD = M(0xc9991e, { r: 0.6 }), skin = M(0xe8b890), pants = M(0x2a3350), boot = M(0x1a2030), hair = M(0x2e1b12);
  const legL = new THREE.Group(); legL.position.set(-0.11, 0.48, 0); body.add(legL);
  legL.add(bm(0.15, 0.46, 0.17, pants, 0, -0.23, 0)); legL.add(bm(0.17, 0.11, 0.26, boot, 0, -0.42, 0.04));
  const legR = legL.clone(); legR.position.x = 0.11; body.add(legR);
  const torso = new THREE.Group(); torso.position.y = 0.48; body.add(torso);
  torso.add(bm(0.42, 0.56, 0.3, coat, 0, 0.28, 0));
  torso.add(bm(0.5, 0.2, 0.34, coat, 0, 0.06, 0));
  torso.add(bm(0.04, 0.46, 0.02, coatD, 0, 0.28, 0.155));
  for (const by of [0.18, 0.32, 0.46]) torso.add(bm(0.05, 0.05, 0.02, boot, 0.08, by, 0.158));
  torso.add(bm(0.2, 0.14, 0.03, coatD, -0.09, 0.16, 0.157));
  const armL = new THREE.Group(); armL.position.set(-0.26, 0.5, 0); torso.add(armL);
  armL.add(bm(0.13, 0.4, 0.15, coat, 0, -0.19, 0)); armL.add(bm(0.11, 0.1, 0.11, skin, 0, -0.43, 0));
  const armR = new THREE.Group(); armR.position.set(0.26, 0.5, 0); torso.add(armR);
  armR.add(bm(0.13, 0.4, 0.15, coat, 0, -0.19, 0)); armR.add(bm(0.11, 0.1, 0.11, skin, 0, -0.43, 0));
  const head = new THREE.Group(); head.position.y = 0.56; torso.add(head);
  head.add(bm(0.3, 0.28, 0.28, skin, 0, 0.16, 0.01));
  head.add(bm(0.4, 0.14, 0.38, coat, 0, 0.36, -0.01));
  head.add(bm(0.4, 0.32, 0.1, coat, 0, 0.2, -0.19));
  head.add(bm(0.05, 0.3, 0.34, coat, -0.19, 0.2, -0.01)); head.add(bm(0.05, 0.3, 0.34, coat, 0.19, 0.2, -0.01));
  head.add(bm(0.3, 0.07, 0.05, hair, 0, 0.29, 0.145));
  const darkEye = new THREE.MeshBasicMaterial({ color: 0x141018 });
  for (const ex of [-0.07, 0.07]) head.add(bm(0.045, 0.06, 0.02, darkEye, ex, 0.16, 0.155));
  // tiny lantern in his right hand
  const lan = new THREE.Group(); lan.position.set(0, -0.5, 0.05); armR.add(lan);
  lan.add(bm(0.02, 0.1, 0.02, ironMat, 0, 0.1, 0));
  lan.add(bm(0.14, 0.04, 0.14, ironMat, 0, 0.05, 0));
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, fog: false });
  lan.add(bm(0.11, 0.15, 0.11, coreMat, 0, -0.05, 0));
  lan.add(bm(0.15, 0.04, 0.15, ironMat, 0, -0.14, 0));
  for (const [dx, dz] of [[-0.065, -0.065], [0.065, -0.065], [-0.065, 0.065], [0.065, 0.065]]) lan.add(bm(0.02, 0.15, 0.02, ironMat, dx, -0.05, dz));
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffb45a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0.9 });
  const glow = new THREE.Sprite(glowMat); glow.position.set(0, -0.05, 0.06); glow.scale.set(0.8, 0.8, 1); lan.add(glow);
  root.scale.setScalar(0.86);
  scene.add(root);
  return { root, body, torso, head, armL, armR, legL, legR, lan, coreMat, glowMat };
}
const kid = makeKid();

/* ------------------------------------------------------------------ */
/*  The shadow                                                         */
/* ------------------------------------------------------------------ */
function makeShadowRig() {
  const dark = new THREE.MeshStandardMaterial({ color: 0x120a22, roughness: 0.9, emissive: 0x1a0a2e, emissiveIntensity: 0.6 });
  const dark2 = new THREE.MeshStandardMaterial({ color: 0x0d0718, roughness: 0.95, emissive: 0x12071f, emissiveIntensity: 0.5 });
  const bm = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; return m; };
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.3, 7, 1, true), dark2); skirt.position.y = 0.65; skirt.castShadow = true; body.add(skirt);
  const torso = new THREE.Group(); torso.position.y = 1.15; body.add(torso);
  torso.add(bm(0.72, 0.82, 0.42, dark, 0, 0.38, 0));
  const head = new THREE.Group(); head.position.y = 0.8; torso.add(head);
  head.add(bm(0.56, 0.52, 0.5, dark, 0, 0.24, 0));
  head.add(bm(0.66, 0.2, 0.58, dark2, 0, 0.08, -0.02));
  head.add(bm(0.6, 0.16, 0.56, dark2, 0, 0.52, -0.03));
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x7df2ff, fog: false });
  const eyes = [];
  for (const ex of [-0.14, 0.14]) { const e = bm(0.11, 0.07, 0.03, eyeMat, ex, 0.27, 0.26); head.add(e); eyes.push(e); }
  const mkArm = (sx) => {
    const a = new THREE.Group(); a.position.set(sx * 0.46, 0.62, 0); torso.add(a);
    a.add(bm(0.2, 0.62, 0.22, dark, 0, -0.3, 0));
    const fore = new THREE.Group(); fore.position.y = -0.6; a.add(fore);
    fore.add(bm(0.19, 0.56, 0.2, dark, 0, -0.27, 0));
    const hand = new THREE.Group(); hand.position.y = -0.54; fore.add(hand);
    hand.add(bm(0.26, 0.26, 0.24, dark2, 0, -0.1, 0));
    for (let f = -1; f <= 1; f++) hand.add(bm(0.06, 0.22, 0.07, dark2, f * 0.09, -0.3, 0.04));
    return { a, fore, hand };
  };
  const armL = mkArm(-1), armR = mkArm(1);
  root.scale.setScalar(1.12);
  scene.add(root);
  return { root, body, torso, head, armL, armR, skirt, eyeMat };
}
const shadow = makeShadowRig();
// glow carried in the shadow's hand
const carryGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffb45a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0 });
const carryGlow = new THREE.Sprite(carryGlowMat); carryGlow.scale.set(1.25, 1.25, 1); scene.add(carryGlow);

/* ------------------------------------------------------------------ */
/*  The claw that steals the lights                                    */
/* ------------------------------------------------------------------ */
function makeClaw() {
  const dark = new THREE.MeshStandardMaterial({ color: 0x120a22, roughness: 0.9, emissive: 0x1a0a2e, emissiveIntensity: 0.6 });
  const dark2 = new THREE.MeshStandardMaterial({ color: 0x0d0718, roughness: 0.95, emissive: 0x12071f, emissiveIntensity: 0.5 });
  const g = new THREE.Group();
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1, 0.22, 0.26), dark); arm.castShadow = true; g.add(arm);
  const hand = new THREE.Group(); g.add(hand);
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.34, 0.26), dark2); palm.castShadow = true; hand.add(palm);
  for (let f = -1; f <= 1; f++) { const fg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.08), dark2); fg.position.set(0, -0.24, (f - 0.5) * 0.09); fg.rotation.z = 0.25; hand.add(fg); }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb45a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0 }));
  glow.scale.set(0.95, 0.95, 1); hand.add(glow);
  scene.add(g);
  return { g, arm, hand, glow };
}
const claw = makeClaw();
