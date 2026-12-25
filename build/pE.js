/* ------------------------------------------------------------------ */
/*  Runtime                                                            */
/* ------------------------------------------------------------------ */
const el = id => document.getElementById(id);
const cardEl = el('card'), subEl = el('subtitle'), bannerEl = el('banner'), endEl = el('endcard'), fadeEl = el('fade'), flashEl = el('flash'), blinkEl = el('blink'), soundEl = el('sound'), vo = el('vo');

function sample(tr, t) {
  const n = tr.length;
  if (t <= tr[0].t) return { p: tr[0].pose, raw: t };
  if (t >= tr[n - 1].t) return { p: tr[n - 1].pose, raw: t };
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (tr[m].t <= t) lo = m; else hi = m; }
  const a = tr[lo], b = tr[hi], k = (t - a.t) / (b.t - a.t), p = {};
  for (const key in a.pose) p[key] = a.pose[key] + (b.pose[key] - a.pose[key]) * k;
  return { p, raw: t };
}
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const smooth = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
const ramp = (t, a, b) => smooth((t - a) / (b - a));
const fl = (s, a) => 0.82 + 0.18 * Math.sin(T * 12.3 + s) + 0.08 * Math.sin(T * 29 + a);

function applyKid(k, p, raw) {
  k.root.position.set(p.x, p.y, p.z); k.root.rotation.y = p.ry;
  k.torso.rotation.x = p.lean; k.head.rotation.x = p.head;
  k.armL.rotation.x = p.lA; k.armL.rotation.z = p.lAz;
  k.armR.rotation.x = p.rA; k.armR.rotation.z = p.rAz;
  let lL = p.lL, rL = p.rL;
  if (p.walk > 0.02) {
    const s = Math.sin(raw * 10) * 0.6 * p.walk;
    lL += s; rL -= s;
    k.torso.position.y = 0.48 + Math.abs(Math.sin(raw * 10)) * 0.03 * p.walk;
    k.armL.rotation.x += -s * 0.5;
  } else k.torso.position.y = 0.48;
  k.legL.rotation.x = lL; k.legR.rotation.x = rL;
}
function applyShadow(s, p, raw) {
  s.root.position.set(p.x, p.y, p.z); s.root.rotation.y = p.ry;
  s.torso.rotation.x = p.lean; s.head.rotation.x = p.head; s.head.rotation.y = p.headY;
  s.armL.a.rotation.x = p.lA; s.armL.a.rotation.z = p.lAz; s.armL.fore.rotation.x = p.fL;
  s.armR.a.rotation.x = p.rA; s.armR.a.rotation.z = p.rAz; s.armR.fore.rotation.x = p.fR;
  if (p.walk > 0.02) {
    s.body.position.y = Math.abs(Math.sin(raw * 4.4)) * 0.05 * p.walk;
    s.skirt.rotation.z = Math.sin(raw * 4.4) * 0.1 * p.walk;
    s.torso.rotation.z = Math.sin(raw * 2.2) * 0.04 * p.walk;
  } else {
    s.body.position.y = 0;
    s.skirt.rotation.z = Math.sin(T * 1.4) * 0.035;
    s.torso.rotation.z = 0;
  }
}

let T = 0, lastT = 0, hitT = -99, flashV = 0, emitAcc = 0, curCard = -2, curSub = -2, audioOn = false;
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3();

function fire(e) {
  e.fired = true;
  if (e.type === 'snatch') {
    const L = alleyLanterns[e.i];
    sparks.emit(2.04, 2.56, L.z, 14, 0xffb45a, 1.5, 0.9, 0.55, 0.35, 0.15);
    puff.emit(2.02, 2.56, L.z, 6, 0x4a4270, 0.7, -0.3, 1.6, 0.3, 0.25);
    flashV = Math.max(flashV, 0.26); hitLight.position.set(2.0, 2.5, L.z + 0.5); hitT = T;
  } else if (e.type === 'hang') {
    sparks.emit(1.32, 1.8, shedZ + 0.3, 24, 0xffd27a, 1.15, -0.35, 1.25, 0.5, 0.35);
    flashV = Math.max(flashV, 0.38); hitLight.position.set(0.2, 1.95, -9.0); hitT = T;
  } else if (e.type === 'hangKid') {
    sparks.emit(-1.28, 1.86, shedZ + 0.3, 28, 0xffd27a, 1.15, -0.35, 1.35, 0.5, 0.35);
    flashV = Math.max(flashV, 0.45); hitLight.position.set(0.0, 1.95, -9.0); hitT = T;
  } else if (e.type === 'banner') {
    bannerEl.classList.remove('show'); void bannerEl.offsetWidth; bannerEl.classList.add('show');
  } else if (e.type === 'bannerOff') {
    bannerEl.classList.remove('show');
  }
}
function resetTransient() {
  EVENTS.forEach(e => e.fired = false); sparks.clear(); puff.clear();
  curCard = -2; curSub = -2; emitAcc = 0; flashV = 0; hitT = -99;
  bannerEl.classList.remove('show');
}

const clock = new THREE.Clock();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.25), dtv = Math.min(dt, 0.1);
  T += dt;
  if (T >= LOOP) { T -= LOOP; resetTransient(); if (vo) { try { vo.currentTime = 0; } catch (err) { } if (audioOn) vo.play().catch(() => { }); } }
  lastT = T;
  const tv = T;

  // events
  for (const e of EVENTS) if (!e.fired && tv >= e.t && tv < e.t + 1.5) fire(e);
  // loop start kick for the banner when seeking
  if (tv >= 29.95 && tv < 34.45 && !bannerEl.classList.contains('show') && !EVENTS[7].fired) { EVENTS[7].fired = true; bannerEl.classList.add('show'); }

  // ---- camera
  {
    let a = CAM[0], b = CAM[CAM.length - 1];
    for (let i = 0; i < CAM.length - 1; i++) if (tv >= CAM[i].t && tv <= CAM[i + 1].t) { a = CAM[i]; b = CAM[i + 1]; break; }
    const k = b.t === a.t ? 0 : smooth((tv - a.t) / (b.t - a.t));
    camera.position.set(a.pos[0] + (b.pos[0] - a.pos[0]) * k, a.pos[1] + (b.pos[1] - a.pos[1]) * k, a.pos[2] + (b.pos[2] - a.pos[2]) * k);
    const lx = a.look[0] + (b.look[0] - a.look[0]) * k, ly = a.look[1] + (b.look[1] - a.look[1]) * k, lz = a.look[2] + (b.look[2] - a.look[2]) * k;
    camera.lookAt(lx, ly + Math.sin(tv * 1.1) * 0.015, lz);
  }

  // ---- kid
  {
    const k = sample(kidTrack, tv);
    applyKid(kid, k.p, tv);
    const fk = fl(1.3, 0.4);
    kidLight.position.copy(kid.lan.getWorldPosition(_v));
    kidLight.intensity = (tv > 5.2 && tv < 28.2 ? 7.0 : 3.0) * fk;
    kid.coreMat.color.setRGB(1.0 * fk + 0.2, 0.82 * fk + 0.1, 0.48 * fk);
    kid.glowMat.opacity = 0.85 * fk;
    kid.lan.visible = tv < 27.35;
  }

  // ---- shadow
  {
    const s = sample(shadowTrack, tv);
    applyShadow(shadow, s.p, tv);
    shadow.root.visible = tv > 7.32;
    const pulse = 0.8 + 0.2 * Math.sin(tv * 6.0) + (tv > 27.6 ? 0.25 : 0);
    shadow.eyeMat.color.setRGB(0.42 * pulse, 0.9 * pulse, 1.0 * pulse);
    shadow.armR.hand.getWorldPosition(_v); shadow.armL.hand.getWorldPosition(_v2);
    carryGlow.position.copy(_v).add(_v2).multiplyScalar(0.5); carryGlow.position.z += 0.42; carryGlow.position.y += 0.04;
    const carrying = ramp(tv, 10.6, 11.0) * (1 - ramp(tv, 18.85, 19.1));
    const fk = fl(2.1, 1.2);
    carryGlowMat.opacity = 0.95 * carrying * fk;
    carryGlow.scale.setScalar(1.55 + 0.12 * Math.sin(tv * 9));
    carryLight.position.copy(carryGlow.position);
    carryLight.intensity = 9.5 * carrying * fk;
    if (tv >= 17.6 && tv < 19.05) sparkDrip(tv, 1.1, 2.1, -8.95, dtv);
  }

  // ---- claw
  {
    const c = sample(clawTrack, tv);
    const ext = Math.max(c.p.ext, 0.06);
    claw.g.position.set(c.p.x, c.p.y, c.p.z);
    claw.arm.scale.x = ext; claw.arm.position.x = -ext / 2;
    claw.hand.position.x = -ext - 0.02;
    claw.hand.rotation.z = Math.sin(tv * 22) * 0.06 * c.p.ext;
    claw.g.rotation.z = -0.07 * c.p.ext;
    claw.g.visible = c.p.ext > 0.03 || c.p.carry > 0.55;
    claw.glow.material.opacity = c.p.carry * 0.95 * (0.8 + 0.2 * Math.sin(tv * 24));
  }

  // ---- alley lanterns
  for (let i = 0; i < alleyLanterns.length; i++) {
    const L = alleyLanterns[i], taken = tv >= L.take;
    if (taken) {
      L.group.visible = false; L.puddleMat.opacity = 0;
      const d = tv - L.take;
      L.hook.rotation.z = Math.exp(-d * 1.5) * Math.sin(d * 11) * 0.38;
    } else {
      L.group.visible = true;
      const fk = fl(L.phase, i * 0.7);
      L.group.rotation.z = Math.sin(tv * 1.3 + L.phase) * 0.07;
      L.coreMat.emissiveIntensity = 3.4 * fk;
      L.glowMat.opacity = 0.55 + 0.35 * fk;
      L.puddleMat.opacity = 0.5 * fk;
      L.hook.rotation.z = 0;
    }
  }
  lastLight.intensity = tv < 9.95 ? 15 * fl(3.3, 2.2) : 0;

  // ---- the little house lights up
  {
    const r1 = ramp(tv, WIN_RISE[0], WIN_RISE[1]), r2 = ramp(tv, WIN_RISE2[0], WIN_RISE2[1]);
    const amt = Math.min(1, r1 * 0.72 + r2 * 0.28);
    const fk = fl(4.1, 3.1);
    const lit = tv >= WIN_RISE[0];
    shedA.group.visible = tv >= 19.05;
    shedB.group.visible = tv >= 27.35;
    const aF = tv >= 19.05 ? 0.85 + 0.15 * Math.sin(tv * 6.3) : 0;
    const bF = tv >= 27.35 ? 0.85 + 0.15 * Math.sin(tv * 6.9 + 1) : 0;
    shedA.coreMat.emissiveIntensity = 3.6 * aF; shedA.glowMat.opacity = 0.9 * aF;
    shedB.coreMat.emissiveIntensity = 3.8 * bF; shedB.glowMat.opacity = 0.95 * bF;
    houseLight.intensity = lit ? (1.5 + 13.5 * amt) * fk : 0;
    const w = lit ? 0.05 + 0.95 * amt : 0.045;
    windowMat.color.setRGB(w * 1.0 * (0.9 + 0.1 * fk), w * 0.94 * (0.9 + 0.1 * fk), w * 0.86);
    windowGlowMat.opacity = 0.38 * amt * fk;
    shedPuddleMat.opacity = 0.6 * amt * fk;
    windowGlow.scale.set(2.7 + 0.4 * amt, 2.3 + 0.3 * amt, 1);
    if (tv >= WIN_RISE[0] && tv < 30.5) sparkDrip(tv, -0.16, 1.9, shedZ + 0.25, dtv);
  }

  // ---- gold flecks during the finale
  if (tv > 29.9 && tv < 34.7) {
    emitAcc += dtv;
    while (emitAcc > 0.06) {
      emitAcc -= 0.06;
      sparks.emit(-1.9 + Math.random() * 3.8, 0.9 + Math.random() * 2.8, -9.3 + Math.random() * 4.0, 1, Math.random() < 0.3 ? 0xfff0c8 : 0xffd27a, 0.22, -0.16, 3.2, 0.5, 0.3);
    }
  } else if (tv >= 0.5 && tv < 8.0) {
    emitAcc += dtv;
    while (emitAcc > 0.16) {
      emitAcc -= 0.16;
      sparks.emit(-1.9 + Math.random() * 3.8, 2.6 + Math.random() * 2.2, -8.5 + Math.random() * 7.0, 1, 0xffc070, 0.2, -0.3, 1.8, 0.4, 0.1);
    }
  }
  sparks.update(dtv); puff.update(dtv);

  // ---- rain
  {
    const p = rainGeo.attributes.position.array;
    for (let i = 0; i < RAIN; i++) {
      const r = rainSeed[i], o = i * 6;
      r.y -= r.sp * dtv; r.x -= 0.5 * dtv;
      if (r.y < 0) { r.y += 7.2; r.x = -2.3 + Math.random() * 4.6; }
      p[o] = r.x; p[o + 1] = r.y; p[o + 2] = r.z; p[o + 3] = r.x - 0.035; p[o + 4] = r.y + r.len; p[o + 5] = r.z;
    }
    rainGeo.attributes.position.needsUpdate = true;
  }

  // ---- neon hum
  { const h = 0.86 + 0.14 * Math.sin(tv * 40) * Math.sin(tv * 3.1); cyanL.intensity = 7 * h; pinkL.intensity = 8 * (0.88 + 0.12 * Math.sin(tv * 33 + 1)); }

  // ---- overlays
  flashV *= Math.exp(-dt * 8);
  if (flashV < 0.004) flashV = 0;
  flashEl.style.opacity = Math.min(0.65, flashV).toFixed(3);
  hitLight.intensity = 14 * Math.exp(-(tv - hitT) * 7);
  if (tv - hitT > 1.5) hitLight.intensity = 0;
  {
    let bl = 0;
    for (const n of NIGHTS) { const d = tv - n; const v = clamp01(1 - Math.abs(d) / 0.085); if (v > bl) bl = v; }
    blinkEl.style.opacity = (bl * 0.8).toFixed(3);
  }
  {
    const fin = 1 - clamp01(tv / 0.45), fout = clamp01((tv - 34.7) / 0.7);
    fadeEl.style.opacity = Math.max(fin * fin, fout).toFixed(3);
  }
  {
    let c = null, ci = -1;
    for (let i = 0; i < CARDS.length; i++) { const k = CARDS[i]; if (tv >= k.a && tv < k.b) { c = k; ci = i; break; } }
    if (ci !== curCard) {
      curCard = ci;
      if (c) { cardEl.innerHTML = c.text; cardEl.classList.toggle('hot', !!c.hot); cardEl.classList.add('show'); }
      else cardEl.classList.remove('show');
    }
  }
  {
    let s = null, si = -1;
    for (let i = 0; i < SUBS.length; i++) { const k = SUBS[i]; if (tv >= k.a && tv < k.b) { s = k; si = i; break; } }
    if (si !== curSub) {
      curSub = si;
      if (s) { subEl.innerHTML = '<div class="line">' + s.text + '</div>'; subEl.classList.add('show'); }
      else subEl.classList.remove('show');
    }
  }
  {
    const eo = clamp01((tv - 35.3) / 0.45) * (1 - clamp01((tv - 37.1) / 0.35));
    endEl.style.opacity = eo.toFixed(3);
  }

  // ---- voice sync
  if (vo) {
    soundEl.classList.toggle('on', !audioOn);
    if (audioOn && !vo.paused && tv < LOOP - 0.1 && Math.abs(vo.currentTime - tv) > 0.45) { try { vo.currentTime = tv; } catch (err) { } }
  }

  renderer.render(scene, camera);
}
let dripAcc = 0;
function sparkDrip(tv, x, y, z, dtv) {
  dripAcc += dtv;
  while (dripAcc > 0.09) { dripAcc -= 0.09; sparks.emit(x + (Math.random() - 0.5) * 1.3, y - 0.2 + Math.random() * 0.7, z, 1, Math.random() < 0.5 ? 0xffd27a : 0xfff0c8, 0.35, -0.55, 1.7, 0.3, 0.4); }
}

// ---- audio unlock
function unlock() { if (audioOn) return; audioOn = true; soundEl.classList.remove('on'); try { vo.currentTime = T; } catch (err) { } const p = vo.play(); if (p && p.catch) p.catch(() => { }); }
window.addEventListener('pointerdown', unlock);
window.addEventListener('keydown', ev => {
  if (ev.key === 'r' || ev.key === 'R') { T = 0; resetTransient(); if (vo) { try { vo.currentTime = 0; } catch (err) { } if (audioOn) vo.play().catch(() => { }); } }
  else unlock();
});
if (vo) { const p = vo.play(); if (p && p.then) p.then(() => { audioOn = true; soundEl.classList.remove('on'); }).catch(() => { soundEl.classList.add('on'); }); }

// test hooks
window.__seek = t => {
  T = t; EVENTS.forEach(e => e.fired = e.t <= t); sparks.clear(); puff.clear(); curCard = -2; curSub = -2; flashV = 0; hitT = -99; dripAcc = 0;
  bannerEl.classList.toggle('show', t >= 29.95 && t < 34.45);
  if (vo) { try { vo.currentTime = t; } catch (err) { } }
};
window.__t = () => T;
window.__audio = () => ({ on: audioOn, paused: vo ? vo.paused : true, ct: vo ? vo.currentTime : -1, dur: vo ? vo.duration : -1 });

await document.fonts.ready;
frame();
