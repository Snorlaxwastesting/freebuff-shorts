/* ------------------------------------------------------------------ */
/*  Choreography data                                                  */
/* ------------------------------------------------------------------ */
const KR = Math.PI / 2, KB = Math.PI;
const KD = { x: -1.05, z: -4.95, y: 0, ry: KR, walk: 0, lean: 0, head: 0, lA: 0.05, lAz: -0.2, rA: -0.5, rAz: 0.2, lL: 0, rL: 0 };
const KP = o => ({ ...KD, ...o });
const KK = (t, x, z, ry, o) => ({ t, pose: KP({ ...o, x, z, ry }) });
const KH = {
  hide:    { y: -0.3, lean: 0.5, lA: -0.6, lAz: 0.25, rA: -0.95, rAz: 0.3, lL: -0.95, rL: 0.9, head: -0.05 },
  peek:    { y: -0.3, lean: 0.42, lA: -0.6, lAz: 0.25, rA: -0.95, rAz: 0.3, lL: -0.95, rL: 0.9, head: -0.2 },
  holdOut: { y: 0, lean: 0.05, lA: -0.25, lAz: -0.25, rA: -1.5, rAz: 0.1, lL: -0.12, rL: 0.14, head: 0.02 },
  holdW:   { y: 0, lean: 0.08, lA: 0.2, lAz: -0.2, rA: -1.3, rAz: 0.12, lL: 0, rL: 0, head: 0, walk: 1 },
  watch:   { y: 0, lean: 0.02, lA: -0.15, lAz: -0.2, rA: -0.6, rAz: 0.2, lL: -0.06, rL: 0.08, head: -0.05 },
  upWatch: { y: 0, lean: -0.05, lA: -0.15, lAz: -0.2, rA: -0.65, rAz: 0.2, lL: -0.04, rL: 0.06, head: -0.3 },
  walkK:   { y: 0, lean: 0.08, lA: 0.2, lAz: -0.2, rA: 0.1, rAz: 0.2, lL: 0, rL: 0, head: 0, walk: 1 },
  stand:   { y: 0, lean: 0.04, lA: -0.12, lAz: -0.2, rA: -0.45, rAz: 0.2, lL: -0.05, rL: 0.06, head: 0 },
  upIdle:  { y: 0.42, lean: 0.02, lA: -0.15, lAz: -0.2, rA: -0.5, rAz: 0.2, lL: 0, rL: 0, head: 0.02 },
  reach:   { y: 0.42, lean: -0.06, lA: -0.2, lAz: -0.15, rA: -2.72, rAz: 0.1, lL: -0.05, rL: 0.08, head: -0.3 }
};
const kidTrack = [
  KK(0.0, -1.05, -4.95, KR, KH.hide),
  KK(5.3, -1.05, -4.95, KR, KH.hide),
  KK(6.9, -1.05, -4.95, KR, KH.peek),
  KK(7.6, -1.05, -4.95, KR, KH.hide),
  KK(9.1, -1.05, -4.95, KR, KH.peek),
  KK(9.42, -1.05, -4.95, KR, KH.peek),
  KK(9.62, -0.62, -5.25, KR, KH.holdOut),
  KK(11.1, -0.62, -5.25, KR, KH.holdOut),
  KK(12.5, -0.62, -5.25, KR, { ...KH.holdOut, head: 0.12 }),
  KK(13.8, -0.62, -5.25, KR, KH.holdOut),
  KK(14.1, -0.58, -5.4, KR, KH.holdW),
  KK(14.6, -0.5, -5.8, KB, KH.holdW),
  KK(16.9, -0.35, -7.0, KB, KH.watch),
  KK(17.4, -0.35, -7.05, KB, KH.upWatch),
  KK(20.4, -0.35, -7.05, KB, KH.upWatch),
  KK(21.3, -0.35, -7.05, KB, { ...KH.watch, head: -0.15 }),
  KK(24.9, -0.35, -7.05, KB, { ...KH.watch, head: -0.12 }),
  KK(25.1, -0.4, -7.2, KB, KH.walkK),
  KK(26.6, -1.1, -8.95, KB, KH.stand),
  KK(26.78, -1.05, -9.05, KB, KH.upIdle),
  KK(26.95, -1.05, -9.05, KB, KH.reach),
  KK(27.3, -1.05, -9.05, KB, KH.reach),
  KK(27.45, -1.05, -9.05, KB, KH.reach),
  KK(27.7, -1.05, -9.05, KB, KH.upIdle),
  KK(27.86, -1.03, -9.05, KB, KH.upIdle),
  KK(28.06, -1.12, -8.85, KB, KH.stand),
  KK(37.6, -1.12, -8.85, KB, KH.stand)
];

const SD = { x: 0.5, z: -9.55, y: 0, ry: 0, walk: 0, lean: 0.05, head: 0, headY: 0, rA: 0.05, rAz: 0.18, fR: 0.1, lA: 0.05, lAz: -0.18, fL: 0.1 };
const SP = o => ({ ...SD, ...o });
const SK = (t, x, z, ry, o) => ({ t, pose: SP({ ...o, x, z, ry }) });
const SH = {
  walk:    { lean: 0.06, rA: 0.1, rAz: 0.2, fR: 0.15, lA: 0.1, lAz: -0.2, fL: 0.15, walk: 1 },
  reach:   { lean: 0.1, rA: 1.9, rAz: 0.06, fR: 0.35, lA: 0.05, lAz: -0.2, fL: 0.1, head: -0.15 },
  cradle:  { lean: 0.08, rA: -1.05, rAz: 0.28, fR: -1.0, lA: -1.0, lAz: -0.34, fL: -1.0, head: 0.3 },
  cradleW: { lean: 0.08, rA: -1.05, rAz: 0.28, fR: -1.0, lA: -1.0, lAz: -0.34, fL: -1.0, head: 0.3, walk: 1 },
  hang:    { lean: 0.04, rA: -2.0, rAz: 0.05, fR: -0.05, lA: -0.3, lAz: -0.3, fL: -0.4, head: -0.2 },
  lowArm:  { lean: 0.06, rA: -0.9, rAz: 0.22, fR: -0.5, lA: -0.2, lAz: -0.22, fL: 0.2, head: -0.05, walk: 1 },
  sit:     { y: -0.55, lean: 0.16, rA: -0.35, rAz: 0.3, fR: -0.5, lA: -0.35, lAz: -0.3, fL: -0.5, head: 0.12 }
};
const shadowTrack = [
  SK(0.0, 0.5, -9.55, 0, {}),
  SK(7.3, 0.5, -9.55, 0, { ...SH.walk }),
  SK(7.5, 0.5, -9.35, 0, { ...SH.walk }),
  SK(9.5, 1.15, -6.35, 0, { ...SH.walk }),
  SK(9.62, 1.15, -6.3, 0, { ...SH.reach }),
  SK(10.1, 1.15, -6.3, 0, { ...SH.reach }),
  SK(10.9, 1.12, -6.55, 0, { ...SH.cradle }),
  SK(12.2, 1.12, -6.55, 0, { ...SH.cradle, headY: -0.45 }),
  SK(13.2, 1.12, -6.55, 0, { ...SH.cradle, headY: -0.45 }),
  SK(13.6, 1.12, -6.55, 0, { ...SH.cradle }),
  SK(14.0, 1.08, -6.8, 0, { ...SH.cradleW }),
  SK(14.5, 1.05, -7.45, KB, { ...SH.cradleW }),
  SK(15.0, 1.03, -7.95, KB, { ...SH.cradleW, headY: 0.95 }),
  SK(15.4, 1.02, -8.2, KB, { ...SH.cradleW, headY: 0.95 }),
  SK(15.9, 1.0, -8.5, KB, { ...SH.cradleW, headY: 0 }),
  SK(17.0, 1.0, -8.55, KB, { ...SH.cradle }),
  SK(17.5, 1.15, -8.15, KB, { ...SH.cradle }),
  SK(18.2, 1.78, -8.05, KB, { ...SH.hang }),
  SK(19.05, 1.78, -8.05, KB, { ...SH.hang }),
  SK(19.4, 1.78, -8.05, KB, { ...SH.hang }),
  SK(20.2, 1.5, -8.3, KB, { ...SH.lowArm, headY: 0 }),
  SK(21.0, 1.25, -8.45, KB, { ...SH.lowArm }),
  SK(21.6, 1.08, -8.55, KB, { ...SH.sit }),
  SK(24.2, 1.08, -8.55, KB, { ...SH.sit }),
  SK(25.4, 1.08, -8.55, KB * 0.93, { ...SH.sit, headY: -0.6 }),
  SK(26.6, 1.08, -8.55, KB * 0.93, { ...SH.sit, headY: -0.6 }),
  SK(27.1, 1.08, -8.55, KB * 0.93, { ...SH.sit, head: -0.22 }),
  SK(28.6, 1.08, -8.55, KB * 0.93, { ...SH.sit, head: -0.22 }),
  SK(29.4, 1.08, -8.55, KB * 0.93, { ...SH.sit }),
  SK(37.6, 1.08, -8.55, KB * 0.93, { ...SH.sit })
];

const CK = (t, x, z, y, ext, carry) => ({ t, pose: { x, z, y, ext, carry } });
const clawTrack = [
  CK(0.2, 3.04, -1.4, 2.66, 0, 0), CK(0.5, 3.04, -1.4, 2.66, 0, 0),
  CK(0.98, 2.98, -1.4, 2.58, 1, 0), CK(1.1, 2.98, -1.4, 2.58, 1, 1),
  CK(1.3, 3.03, -1.4, 2.66, 0.15, 1), CK(1.44, 3.06, -1.4, 2.72, 0, 1), CK(1.5, 3.06, -1.4, 2.72, 0, 0),
  CK(2.15, 3.04, -2.9, 2.66, 0, 0), CK(2.28, 2.98, -2.9, 2.58, 1, 0), CK(2.4, 2.98, -2.9, 2.58, 1, 1),
  CK(2.58, 3.03, -2.9, 2.66, 0.15, 1), CK(2.72, 3.06, -2.9, 2.72, 0, 1), CK(2.78, 3.06, -2.9, 2.72, 0, 0),
  CK(3.1, 3.04, -4.4, 2.66, 0, 0), CK(3.23, 2.98, -4.4, 2.58, 1, 0), CK(3.35, 2.98, -4.4, 2.58, 1, 1),
  CK(3.53, 3.03, -4.4, 2.66, 0.15, 1), CK(3.67, 3.06, -4.4, 2.72, 0, 1), CK(3.73, 3.06, -4.4, 2.72, 0, 0),
  CK(4.05, 3.04, -5.9, 2.66, 0, 0), CK(4.18, 2.98, -5.9, 2.58, 1, 0), CK(4.3, 2.98, -5.9, 2.58, 1, 1),
  CK(4.48, 3.03, -5.9, 2.66, 0.15, 1), CK(4.62, 3.06, -5.9, 2.72, 0, 1), CK(4.8, 3.06, -5.9, 2.72, 0, 0),
  CK(37.6, 3.06, -5.9, 2.72, 0, 0)
];

const CAM = [
  { t: 0.0,  pos: [0.75, 2.55, 2.1],  look: [1.9, 2.62, -1.5] },
  { t: 1.7,  pos: [0.55, 2.5, 1.9],   look: [1.85, 2.55, -1.6] },
  { t: 1.82, pos: [0.15, 2.25, 5.5],  look: [0.55, 2.2, -4.6] },
  { t: 5.05, pos: [0.1, 2.2, 5.3],    look: [0.5, 2.1, -4.6] },
  { t: 5.25, pos: [-0.2, 1.5, -0.8],  look: [-0.5, 1.3, -5.2] },
  { t: 7.4,  pos: [-0.15, 1.45, -1.0],look: [-0.45, 1.3, -5.3] },
  { t: 8.2,  pos: [0.1, 1.9, 0.5],    look: [0.25, 1.8, -6.0] },
  { t: 9.9,  pos: [0.15, 1.95, 0.3],  look: [0.3, 1.85, -6.2] },
  { t: 11.0, pos: [0.1, 1.9, 0.2],    look: [0.28, 1.8, -6.3] },
  { t: 14.0, pos: [0.08, 1.9, 0.0],   look: [0.25, 1.78, -6.5] },
  { t: 15.6, pos: [0.05, 1.95, -0.6], look: [0.42, 1.75, -7.8] },
  { t: 17.2, pos: [0.0, 2.0, -2.2], look: [0.2, 1.7, -9.6] },
  { t: 19.4, pos: [-0.2, 2.05, -3.2], look: [0.1, 1.75, -9.7] },
  { t: 21.3, pos: [-0.1, 1.95, -4.0], look: [0.3, 1.65, -9.8] },
  { t: 24.2, pos: [-0.1, 1.9, -4.2],  look: [0.25, 1.65, -9.8] },
  { t: 25.6, pos: [-0.3, 1.85, -4.5], look: [-0.05, 1.7, -9.8] },
  { t: 26.9, pos: [-0.5, 1.9, -4.9],  look: [-0.6, 1.85, -9.8] },
  { t: 28.6, pos: [-0.5, 1.9, -4.9],  look: [-0.55, 1.85, -9.8] },
  { t: 29.8, pos: [0.15, 2.6, 2.4],   look: [0.15, 2.0, -5.6] },
  { t: 33.5, pos: [0.15, 3.0, 4.4],   look: [0.15, 2.0, -5.2] },
  { t: 37.6, pos: [0.15, 3.15, 5.2],  look: [0.15, 2.0, -5.0] }
];

const CARDS = [
  { a: 0.15, b: 1.95, text: 'IT TAKES ONE LIGHT<br>EVERY NIGHT' },
  { a: 1.97, b: 2.85, text: 'NIGHT 1', hot: true },
  { a: 2.95, b: 3.8,  text: 'NIGHT 2', hot: true },
  { a: 3.9,  b: 4.82, text: 'NIGHT 3', hot: true },
  { a: 6.2,  b: 8.25, text: 'Tonight, I waited.' },
  { a: 9.45, b: 10.6, text: 'HEY!', hot: true },
  { a: 11.7, b: 14.15,text: "It didn't look<br>like a monster." },
  { a: 14.6, b: 16.9, text: 'So I followed it.' },
  { a: 17.3, b: 20.45,text: "It wasn't stealing<br>the light." },
  { a: 21.45,b: 24.4, text: 'It was sharing it.', hot: true },
  { a: 26.3, b: 28.9, text: 'So I gave mine too.' }
];
const SUBS = [
  { a: 0.3,  b: 4.5,  text: 'Every night, something takes <b>one light</b> from our alley.' },
  { a: 4.6,  b: 6.0,  text: '<b>Nobody</b> saw who.' },
  { a: 6.1,  b: 8.4,  text: '<b>Tonight, I waited.</b>' },
  { a: 9.55, b: 11.5, text: '<b>I said, hey.</b>' },
  { a: 11.6, b: 14.35,text: "It didn't look <b>like a monster.</b>" },
  { a: 14.5, b: 16.75,text: '<b>So I followed it.</b>' },
  { a: 17.1, b: 19.85,text: "<b>It wasn't stealing</b> the light." },
  { a: 21.35,b: 23.55,text: '<b>It was sharing it.</b>' },
  { a: 26.15,b: 28.8, text: '<b>So I gave mine too.</b>' },
  { a: 29.9, b: 33.65,text: 'So now, we leave one out. <b>Every night.</b>' }
];
const VO = [
  { t: 0.30, i: 1 }, { t: 4.65, i: 2 }, { t: 6.15, i: 3 }, { t: 9.60, i: 4 }, { t: 11.6, i: 5 },
  { t: 14.55, i: 6 }, { t: 17.15, i: 7 }, { t: 21.4, i: 8 }, { t: 26.2, i: 9 }, { t: 29.95, i: 10 }
];
const EVENTS = [
  { t: 1.1, type: 'snatch', i: 0 }, { t: 2.4, type: 'snatch', i: 1 }, { t: 3.35, type: 'snatch', i: 2 }, { t: 4.3, type: 'snatch', i: 3 },
  { t: 9.95, type: 'snatch', i: 4 },
  { t: 19.05, type: 'hang' },
  { t: 27.35, type: 'hangKid' },
  { t: 29.95, type: 'banner' },
  { t: 34.45, type: 'bannerOff' }
];
EVENTS.forEach(e => e.fired = false);
const NIGHTS = [2.06, 3.01, 3.96];
const WIN_RISE = [19.05, 20.4], WIN_RISE2 = [27.35, 28.35];
const LOOP = 37.6;
