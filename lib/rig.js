// Faceless step-by-step figures for wudu and prayer. No dependencies.
// frame(scene, gender, t) -> list of {p, d, f}: part id, path, fill, viewBox 0 0 300 300. t runs 0..1 and loops.
// Path count and structure stay constant inside a scene, so frames can be morphed or exported.
const RIG = (() => {
  const C = { robe: '#1F6B68', dark: '#154E4C', far: '#195855', hair: '#4A3A30', skin: '#C99B73', shade: '#B08560', cap: '#F6EFDF', scarf: '#E4D3AE', scarfD: '#D3BE8E', water: '#5AA5B5', lite: '#BFE3E8', brass: '#C9A85C', brassD: '#A98739', stone: '#B3D5D1', stoneD: '#93BFBA' };
  const n = (v) => Math.round(v * 10) / 10;
  const mix = (a, b, k) => a + (b - a) * k;
  const mixP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
  const ease = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const span = (t, a, b) => ease((t - a) / (b - a));
  const flipX = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${n(300 - x)} ${y}`);
  const rad = (d) => (d * Math.PI) / 180;
  // ellipse as four curves, rotated
  function ell(cx, cy, rx, ry, rot = 0) {
    const k = 0.5523, c = Math.cos(rot), s = Math.sin(rot);
    const p = (x, y) => `${n(cx + x * rx * c - y * ry * s)} ${n(cy + x * rx * s + y * ry * c)}`;
    return `M${p(1, 0)}C${p(1, k)} ${p(k, 1)} ${p(0, 1)}C${p(-k, 1)} ${p(-1, k)} ${p(-1, 0)}C${p(-1, -k)} ${p(-k, -1)} ${p(0, -1)}C${p(k, -1)} ${p(1, -k)} ${p(1, 0)}Z`;
  }
  // tapered capsule between two circles
  function cap(a, b, r1, r2) {
    let dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L; const k = 1.33;
    const q = (o, r, u, v) => `${n(o[0] + r * (u * dx - v * dy))} ${n(o[1] + r * (u * dy + v * dx))}`;
    return `M${q(a, r1, 0, 1)}L${q(b, r2, 0, 1)}C${q(b, r2, k, 1)} ${q(b, r2, k, -1)} ${q(b, r2, 0, -1)}L${q(a, r1, 0, -1)}C${q(a, r1, -k, -1)} ${q(a, r1, -k, 1)} ${q(a, r1, 0, 1)}Z`;
  }
  // two-bone joint
  function joint(a, b, l1, l2, sign) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - 0.5), D = Math.hypot(dx, dy) || 1;
    const m = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - m * m)) * sign;
    return [a[0] + (dx / D) * m - (dy / D) * h, a[1] + (dy / D) * m + (dx / D) * h];
  }

  // ---------- prayer, side view, facing left ----------
  const P = {
    stand:  { leg: 58.2, hip: [210, 140], a: 0,   h: 4,   w: [204, 146], arm: 44, ank: [212, 256], toe: [192, 265] },
    takbir: { leg: 58.2, hip: [210, 140], a: 0,   h: 4,   w: [172, 64],  arm: 38, ank: [212, 256], toe: [192, 265] },
    qiyam:  { leg: 58.2, hip: [210, 140], a: 0,   h: 14,  w: [184, 88],  arm: 36, ank: [212, 256], toe: [192, 265] },
    ruku:   { leg: 58, hip: [217, 142], a: 90,  h: 92,  w: [204, 192], arm: 42, ank: [212, 256], toe: [192, 265] },
    sujood: { leg: 61, hip: [164, 196], a: 114, h: 142, w: [88, 262],  arm: 25, ank: [216, 250], toe: [216, 267] },
    sit:    { leg: 61, hip: [204, 226], a: 3,   h: 10,  w: [158, 224], arm: 44, ank: [214, 256], toe: [228, 265] },
  };
  function lerpPose(A, B, k) {
    const r = {}; for (const key in A) r[key] = Array.isArray(A[key]) ? mixP(A[key], B[key], k) : mix(A[key], B[key], k); return r;
  }
  function side(p, g, finger = 0) {
    const w = g === 'women', e = w ? 4 : 0, a = rad(p.a), h = rad(p.h);
    const sh = [p.hip[0] - 76 * Math.sin(a), p.hip[1] - 76 * Math.cos(a)];
    const hd = [sh[0] - 33 * Math.sin(h), sh[1] - 33 * Math.cos(h)];
    const up = [-Math.sin(h), -Math.cos(h)], fr = [-Math.cos(h), Math.sin(h)];
    const L = (x, y) => [hd[0] + fr[0] * x + up[0] * y, hd[1] + fr[1] * x + up[1] * y], s = (q) => `${n(q[0])} ${n(q[1])}`;
    const kn = joint(p.hip, p.ank, p.leg, p.leg, 1), hem = mixP(kn, p.ank, 0.8);
    const rot = -h;
    const armOf = (o, part, hand, col) => {
      const S = [sh[0] + o[0], sh[1] + o[1]], Wp = [p.w[0] + o[0], p.w[1] + o[1]], E = joint(S, Wp, p.arm, p.arm, -1), cuff = mixP(E, Wp, 0.78);
      const dir = [Wp[0] - E[0], Wp[1] - E[1]], dl = Math.hypot(...dir) || 1, tip = [Wp[0] + (dir[0] / dl) * 5, Wp[1] + (dir[1] / dl) * 5], fg = part === 'arm_r' ? finger : 0;
      return [{ p: hand, d: cap(Wp, tip, 7, 6), f: C.skin }, { p: hand, d: cap(tip, [tip[0] - 17 * fg, tip[1] - 4 * fg], 3.8, 3.2), f: C.skin },
        { p: part, d: cap(S, E, 12, 11), f: col }, { p: part, d: cap(E, cuff, 11, 9.5), f: col }];
    };
    const leg = (o, part, col) => { const m = (q) => [q[0] + o, q[1]]; return [{ p: part, d: cap(m(p.ank), m(p.toe), 7, 5), f: C.shade }, { p: part, d: cap(m(p.hip), m(kn), 26 + e, 23 + e), f: col }, { p: part, d: cap(m(kn), m(hem), 23 + e, 19 + e), f: col }]; };
    const out = [...armOf([-7, -2], 'arm_l', 'hand_l', C.far), ...leg(-5, 'leg_l', C.far), ...leg(0, 'leg_r', C.robe), { p: 'torso', d: cap(p.hip, sh, 27 + e, 21 + e), f: C.robe }];
    const H = (d, f) => out.push({ p: 'head', d, f });
    if (w) {
      const chest = [sh[0] + fr[0] * 4 * Math.cos(a), sh[1] + 8 * Math.cos(a)];
      H(cap(L(-5, -2), chest, 22, 27), C.scarf); H(ell(...L(8, -1), 12, 15, rot), C.skin);
      H(`M${s(L(0, 21))}C${s(L(14, 22))} ${s(L(20, 12))} ${s(L(19, 5))}C${s(L(14, 12))} ${s(L(6, 14))} ${s(L(0, 14))}Z`, C.scarfD);
    } else {
      H(cap(sh, mixP(sh, hd, 0.7), 9, 8), C.shade); H(ell(hd[0], hd[1], 16, 19, rot), C.skin);
      H(`M${s(L(17, 5))}C${s(L(17, 27))} ${s(L(-17, 27))} ${s(L(-18, 2))}C${s(L(-8, 7))} ${s(L(6, 7))} ${s(L(17, 5))}Z`, C.cap);
    }
    out.push(...armOf([0, 0], 'arm_r', 'hand_r', C.dark));
    return out.map((q) => ({ ...q, d: flipX(q.d) }));
  }
  // from -> to with holds, so each step loops on its own
  const move = (a, b, o) => (g, t) => side(lerpPose(P[a], P[b], span(t, 0.12, 0.55)), g, o ? o * span(t, 0.55, 0.68) : 0);
  const chain = (...ps) => (g, t) => { const m = ps.length - 1, x = Math.min(t / 0.86, 0.9999) * m, i = Math.floor(x); return side(lerpPose(P[ps[i]], P[ps[i + 1]], span(x - i, 0.1, 0.7)), g); };
  // ---------- front view ----------
  function headFront(g, q, cy, hat) {
    const o = [], add = (d, f) => o.push({ p: 'head', d, f }), m = Math.abs(q), y = cy;
    if (g === 'women') { add(cap([150, y - 2], [150, y + 56], 33, 42), C.scarf); add(ell(150 + q * 14, y, 21 - 5 * m, 26), C.skin); add(ell(150 + q * 11, y - 27, 20 - 4 * m, 6, q * 0.25), C.scarfD); return o; }
    add(cap([150, y + 46], [150, y + 14], 12, 12), C.shade); add(ell(150, y, 25, 30), C.skin);
    if (hat) {
      const sx = q < 0 ? 1 : -1; // hair and ear show on the side turned to the viewer
      add(ell(150 + sx * (25 - 7 * m), y - 3, 0.1 + 9 * m, 0.1 + 20 * m), C.hair); add(ell(150 + sx * (25 - 16 * m), y + 3, 0.1 + 4.5 * m, 0.1 + 7 * m), C.shade);
      add(`M123 ${y - 6}C121 ${y - 46} 179 ${y - 46} 177 ${y - 6}C164 ${y - 17} 136 ${y - 17} 123 ${y - 6}Z`, C.cap);
    } else add(`M124 ${y - 4}C118 ${y - 46} 182 ${y - 46} 176 ${y - 4}C170 ${y - 22} 130 ${y - 22} 124 ${y - 4}Z`, C.hair);
    return o;
  }
  // salam: sitting, seen from the front. The person's right is the viewer's left.
  function salam(g, t) {
    const q = -span(t, 0.08, 0.22) + span(t, 0.38, 0.48) + span(t, 0.52, 0.66) - span(t, 0.84, 0.94);
    return [{ p: 'torso', d: cap([150, 226], [150, 146], 46, 36), f: C.far }, { p: 'leg_l', d: ell(180, 240, 32, 27, 0.12), f: C.robe }, { p: 'leg_r', d: ell(120, 240, 32, 27, -0.12), f: C.robe },
      ...headFront(g, q, 84, true),
      { p: 'arm_r', d: cap([116, 144], [98, 200], 14, 12), f: C.dark }, { p: 'hand_r', d: cap([98, 208], [104, 234], 9, 8), f: C.skin },
      { p: 'arm_l', d: cap([184, 144], [202, 200], 14, 12), f: C.dark }, { p: 'hand_l', d: cap([202, 208], [196, 234], 9, 8), f: C.skin }];
  }
  const arm = (side, s, e, h, bare, open) => {
    const c = bare ? mixP(s, e, 0.62) : e, a = Math.atan2(h[0] - e[0], e[1] - h[1]), o = [];
    o.push({ p: 'arm_' + side, d: cap(e, h, bare ? 10 : 11, bare ? 8 : 10), f: bare ? C.skin : C.dark }, { p: 'arm_' + side, d: cap(s, c, 15, 13), f: C.dark });
    o.push({ p: 'hand_' + side, d: ell(h[0] + 6 * Math.sin(a), h[1] - 6 * Math.cos(a), 9 + (open || 0), 12 + (open || 0), a), f: bare ? C.shade : C.skin });
    return o;
  };
  const sR = [113, 152], sL = [187, 152];
  // standing, seen from the front, to the knees
  function upright(g, R, L, eR, eL, open) {
    return [{ p: 'torso', d: 'M150 130C190 130 206 142 210 172L224 300L76 300L90 172C94 142 110 130 150 130Z', f: C.robe }, ...headFront(g, 0, 84, true),
      ...arm('l', sL, eL, L, false, open), ...arm('r', sR, eR, R, false, open)];
  }
  function takbir(g, t) { const u = span(t, 0.1, 0.34) - span(t, 0.7, 0.94), h = mixP([82, 246], [90, 134], u), e = mixP([90, 204], [74, 198], u); const m = (q) => [300 - q[0], q[1]]; return upright(g, h, m(h), e, m(e), 2 * u); }
  function hands(g, t) { const a = span(t, 0.08, 0.36), b = span(t, 0.3, 0.6); return upright(g, mixP([82, 246], [160, 182], b), mixP([218, 246], [136, 194], a), mixP([90, 204], [92, 206], b), mixP([210, 204], [208, 208], a), 0); }

  // ---------- wudu ----------
  function washer(g, R, L, eR, eL, o = {}) {
    const out = [{ p: 'torso', d: 'M150 134C190 134 204 146 208 178L212 272L88 272L92 178C96 146 110 134 150 134Z', f: C.robe }, ...headFront(g, 0, 88, false), ...arm('l', sL, eL, L, true), ...arm('r', sR, eR, R, true)];
    const at = o.drops, k = o.k || 0;
    for (let i = 0; i < 3; i++) { const f = (k * 2 + i / 3) % 1, q = at || [150, 200]; out.push({ p: 'water', d: drop(q[0] + (i - 1) * 6, q[1] + f * 34, at ? 5 * Math.sin(Math.PI * f) + 0.1 : 0.1), f: C.water }); }
    if (o.ground) return out.filter((q) => q.p !== 'water').concat([{ p: 'ground', d: ell(150, 268, 118, 24), f: '#D8C195' }, { p: 'ground', d: ell(150, 264, 92, 14), f: '#E6D4AE' }], o.dip ? out.filter((q) => /^(arm|hand)/.test(q.p)).map((q) => ({ ...q, p: q.p })) : []);
    return out.concat(basin(o.flow || 0, o.tap));
  }
  const drop = (x, y, r) => `M${n(x)} ${n(y - 1.9 * r)}C${n(x + r)} ${n(y - 0.4 * r)} ${n(x + r)} ${n(y + r)} ${n(x)} ${n(y + r)}C${n(x - r)} ${n(y + r)} ${n(x - r)} ${n(y - 0.4 * r)} ${n(x)} ${n(y - 1.9 * r)}Z`;
  function basin(flow, tap) {
    const y = 197 + 42 * flow;
    const o = [
      { p: 'water', d: `M145 196L155 196L156 ${n(y)}L144 ${n(y)}Z`, f: C.water },
      { d: 'M262 250L262 186C262 168 250 160 234 160L166 160C150 160 142 168 142 184L142 196L158 196L158 186C158 180 162 178 168 178L230 178C238 178 242 182 242 190L242 250Z', f: C.brass },
      { d: 'M142 190L158 190L158 197L142 197Z', f: C.brassD },
      { d: 'M56 238L244 238C240 268 224 286 196 290L104 290C76 286 60 268 56 238Z', f: C.stone },
      { d: ell(150, 238, 94, 8), f: C.stoneD }, { d: ell(150, 239, 62 + 6 * flow, 4.5), f: C.water } ].map((q) => ({ p: 'basin', ...q }));
    return tap ? o : o.slice(3);
  }
  const rep = (t, m = 3) => (t * m) % 1, wave = (k) => (1 - Math.cos(2 * Math.PI * k)) / 2;
  const lowR = [90, 196], lowL = [210, 196], mir = (q) => [300 - q[0], q[1]];
  const cup = (tx, ty) => (g, t) => { const k = rep(t), u = span(k, 0.18, 0.45) - span(k, 0.72, 0.96); return washer(g, mixP([146, 218], [tx, ty], u), [190, 222], mixP(lowR, [88, 174], u), lowL, { tap: 1, flow: 1 - u, drops: u > 0.9 ? [tx + 6, ty + 18] : null, k }); };
  const W = {
    hands(g, t) { const s = Math.sin(t * 6 * Math.PI) * 7; return washer(g, [138 + s, 214 - s / 3], [162 - s, 218 + s / 3], lowR, lowL, { tap: 1, flow: 1, drops: [150, 222], k: rep(t) }); },
    mouth: cup(138, 118),
    nose: cup(142, 104),
    face(g, t) { const k = rep(t), y = mix(76, 116, span(k, 0.3, 0.8)), u = span(k, 0, 0.22) - span(k, 0.86, 1), R = mixP([138, 216], [138 - 3 * wave((y - 76) / 40), y], u), e = mixP(lowR, [90, 172], u); return washer(g, R, mir(R), e, mir(e), { tap: 1, flow: 1 - u, drops: u > 0.9 ? [150, 126] : null, k }); },
    rightArm(g, t) { const k = wave(rep(t)); return washer(g, [58, 132], mixP([66, 134], [80, 190], k), [76, 200], mixP([150, 196], [152, 214], k), { drops: [76, 206], k: rep(t) }); },
    leftArm(g, t) { const k = wave(rep(t)), o = washer(g, mixP([234, 134], [220, 190], k), [242, 132], mixP([150, 196], [148, 214], k), [224, 200], { drops: [224, 206], k: rep(t) }); return o; },
    head(g, t) { const k = wave(span(t, 0.12, 0.92)), R = [136 - 14 * k, 66 - 14 * Math.sin(Math.PI * k) + 10 * k], e = [84, 134]; return washer(g, R, mir(R), e, mir(e)); },
    ears(g, t) { const q = t * 4 * Math.PI, R = [115 - 2 * Math.cos(q), 100 + 5 * Math.sin(q)], e = [80, 156]; return washer(g, R, mir(R), e, mir(e)); },
    strike(g, t) { const u = span(t, 0.15, 0.4) - span(t, 0.62, 0.9), R = mixP([122, 200], [116, 252], u), e = mixP([90, 190], [92, 204], u); return washer(g, R, mir(R), e, mir(e), { ground: 1, dip: 1 }); },
    dustFace(g, t) { const y = mix(76, 116, span(t, 0.4, 0.75)), u = span(t, 0.05, 0.3) - span(t, 0.84, 1), R = mixP([122, 200], [138 - 3 * wave((y - 76) / 40), y], u), e = mixP([90, 190], [90, 172], u); return washer(g, R, mir(R), e, mir(e), { ground: 1 }); },
    dustHands(g, t) { const k = Math.sin(t * 4 * Math.PI) * 13; return washer(g, [138 + k, 196], [162 - k * 0.2, 204], [88, 200], [212, 200], { ground: 1 }); },
    foot: (flip) => (g, t) => {
      const k = wave(rep(t)), X = (x) => (flip ? 300 - x : x), pt = (x, y) => [X(x), y], hx = mix(92, 190, k), hy = mix(196, 158, k) + 8 * Math.sin(Math.PI * k);
      const F = (s) => s.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${n(X(+x))} ${y}`), q = rep(t);
      const o = [
        { d: 'M40 244L260 244C256 270 240 286 212 290L88 290C60 286 44 270 40 244Z', f: C.stone }, { d: ell(150, 244, 110, 9), f: C.stoneD }, { d: ell(150, 245, 84, 5.5), f: C.water },
        { d: cap(pt(210, 40), pt(208, 120), 34, 26), f: C.robe },
        { d: F('M190 124L226 124C226 160 230 186 234 206C238 224 228 232 212 232L84 232C64 232 62 212 80 206C122 194 176 184 190 124Z'), f: C.skin },
        { d: F('M84 232C64 232 62 212 80 206C84 214 84 222 84 232Z'), f: C.shade },
        { d: F('M120 40L134 40C136 90 136 140 134 188L118 188C120 140 120 90 120 40Z'), f: C.lite },
        { d: cap(pt(20, 70), pt(mix(20, hx, 0.62), mix(70, hy, 0.62)), 20, 14), f: C.dark }, { d: cap(pt(mix(20, hx, 0.62), mix(70, hy, 0.62)), pt(hx, hy), 11, 9), f: C.shade }, { d: ell(X(hx + 8), hy + 4, 18, 10, flip ? -0.5 : 0.5), f: C.shade } ];
      for (let i = 0; i < 3; i++) { const f = (q * 2 + i / 3) % 1; o.push({ d: drop(X(100 + i * 46), 214 + f * 26, 4.5 * Math.sin(Math.PI * f) + 0.1), f: C.water }); }
      return o.map((q, i) => ({ p: ['basin', 'basin', 'basin', 'leg', 'leg', 'leg', 'water', 'arm', 'hand', 'hand', 'water', 'water', 'water'][i].replace(/^(leg)$/, flip ? 'leg_l' : 'leg_r').replace(/^(arm|hand)$/, '$1_l'), ...q }));
    },
  };
  const S = {
    'wudu-hands': W.hands, 'wudu-mouth': W.mouth, 'wudu-nose': W.nose, 'wudu-face': W.face, 'wudu-right-arm': W.rightArm, 'wudu-left-arm': W.leftArm,
    'wudu-head': W.head, 'wudu-ears': W.ears, 'wudu-right-foot': W.foot(false), 'wudu-left-foot': W.foot(true),
    'tayammum-strike': W.strike, 'tayammum-face': W.dustFace, 'tayammum-hands': W.dustHands,
    'salah-stand': (g, t) => { const p = { ...P.stand }; p.h = 4 + Math.sin(t * 2 * Math.PI); return side(p, g); },
    'salah-takbir': takbir, 'salah-hands': hands, 'salah-qiyam': (g) => side(P.qiyam, g), 'salah-ruku': chain('qiyam', 'takbir', 'ruku', 'ruku'),
    'salah-rise': chain('ruku', 'takbir', 'stand', 'stand'), 'salah-sujood': move('stand', 'sujood'), 'salah-sit': move('sujood', 'sit'), 'salah-sujood-2': move('sit', 'sujood'),
    'salah-rise-2': move('sujood', 'qiyam'), 'salah-tashahhud': move('sujood', 'sit', 1), 'salah-salam': salam,
  };
  // moment that best explains the step, for people who turn motion off
  const still = { 'tayammum-strike': 0.5, 'tayammum-face': 0.35, 'wudu-mouth': 0.2, 'wudu-nose': 0.2, 'wudu-face': 0.18, 'wudu-right-arm': 0.08, 'wudu-left-arm': 0.08, 'wudu-head': 0.35, 'wudu-right-foot': 0.1, 'wudu-left-foot': 0.1, 'salah-takbir': 0.5, 'salah-salam': 0.3, 'salah-rise': 0.35 };
  return { scenes: Object.keys(S), frame: (id, g, t) => S[id](g, t), still: (id) => still[id] ?? (id.startsWith('salah') ? 0.8 : 0), C };
})();
if (typeof module !== 'undefined') module.exports = RIG;
