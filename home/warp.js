/* 换年的时空隧道，还有烟花和彩纸。都画在画布上，用到时才建，放完就撤掉。
   WARP.run({ from, to, box, arrive })  从电梯门里开始，铺满屏幕，年份翻过去，闪白时调用 arrive() 换好装修
   WARP.sky(e)                          元旦阁楼里点窗户放烟花 */
const WARP = (() => {
  const TAU = Math.PI * 2, N = 24, SEG = 48, mid = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), part = (t, a, b) => clamp((t - a) / (b - a));
  const soft = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) ** 3, back = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), blend = (a, b, k) => `rgb(${mid(a[0], b[0], k) | 0},${mid(a[1], b[1], k) | 0},${mid(a[2], b[2], k) | 0})`;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  // 时间表（秒）：门开、铺满屏幕、年份出现、翻牌、冲过去、闪白、到达
  const AT = { full: 1, year: 2.1, roll: 3.5, rolled: 4.15, dive: 4.75, flash: 5.2, arrive: 5.75 };
  const XMAS = [['#7d1a28', '#9c2634'], ['#1c5539', '#286f4a'], ['#5f1322', '#7d1f2f'], ['#174a33', '#22623f']].map(p => p.map(hex)), NIGHT = [['#1a2058', '#262e78'], ['#331547', '#472060'], ['#131846', '#1f2766'], ['#541a3c', '#6e274e']].map(p => p.map(hex));
  const GOLD = hex('#e6bf72'), PALE = hex('#fff0c8'), ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

  // 飞行速度，和飞到某一刻一共走了多远（用来安排日历哪一刻从身边经过）
  const speedAt = t => t < 1 ? mid(2.2, 3.2, t) : t < AT.year ? mid(3.2, 8.5, soft(part(t, 1, AT.year))) : t < AT.rolled ? mid(8.5, 3.4, soft(part(t, AT.year, AT.roll))) : mid(3.4, 26, part(t, AT.rolled + .3, AT.arrive) ** 2);
  const wayTo = s => { let w = 0; for (let t = 0; t < s; t += .01) w += speedAt(t) * .01; return w; };
  const DAYS_AT = { d26: .95, d27: 1.5, d28: 1.95, d29: 2.35, d30: 2.8, d31: 3.45, d1: 4.75 };

  /* ---------- 飞过身边的东西 ---------- */
  let art = null;
  const load = () => art ||= (async () => {
    const defs = document.querySelector('svg defs').innerHTML + '<linearGradient id="xt" x2="0" y2="1"><stop stop-color="#185236"/><stop offset=".5" stop-color="#2b7a4d"/><stop offset="1" stop-color="#4fae72"/></linearGradient>';
    const flake = `<g fill="none" stroke="#eaf3ff" stroke-width="5" stroke-linecap="round">${times(6, i => `<path transform="rotate(${i * 60})" d="M0 0v-42M0-22l-10-9M0-22l10-9M0-33l-7-6M0-33l7-6"/>`)}</g>`, bare = s => s.replace(/^<ellipse[^>]*\/>/, '');
    const list = { bell: ['-24 -24 48 48', jingle(0, 0, 1.6)], red: ['-26 -34 52 60', bauble(0, 0, 22, '#d3222f')], green: ['-26 -34 52 60', bauble(0, 0, 22, '#2f8a57')], gold: ['-26 -34 52 60', bauble(0, 0, 22, '#e8bd66')], gift: ['-10 -30 84 84', parcel(0, 50, 62, 50, '#c8202f', '#f0cf8a')], gift2: ['-10 -30 84 84', parcel(0, 50, 62, 50, '#2f7f52', '#fff1dc')], tree: ['-80 -186 160 200', xtree(0, 0, 70)], bow: ['-60 -46 120 120', ribbon(0, 0, 1.1)], flake: ['-48 -48 96 96', flake], cake: ['0 0 220 260', bare(ART.gift()) && tier(170, 62, 44, '#f2a9b5') + tier(124, 45, 40, '#fff2ee') + tier(84, 29, 34, '#f2a9b5') + rose(64, 206, 8, '#e58fa0') + rose(152, 162, 7, '#e58fa0') + fire(99, 38) + fire(121, 38)], photo: ['20 0 180 260', bare(ART.photo())], star: ['-22 -22 44 44', star(0, 0, 20)] };
    const got = {}; await Promise.all(Object.entries(list).map(async ([k, [box, svg]]) => { const [, , w, h] = box.split(' ').map(Number), m = 260 / Math.max(w, h), im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * m}" height="${h * m}" viewBox="${box}"><defs>${defs}</defs>${svg}</svg>`); await im.decode().then(() => { got[k] = im; }).catch(() => { }); }));
    const page = (top, big, c) => { const s = document.createElement('canvas'); s.width = 200; s.height = 220; const x = s.getContext('2d'); x.fillStyle = 'rgba(20,6,16,.3)'; x.fillRect(12, 16, 184, 200); x.fillStyle = '#fffaf0'; x.fillRect(4, 6, 184, 204); x.fillStyle = c; x.fillRect(4, 6, 184, 52); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '600 32px "Site Serif",serif'; x.fillText(top, 96, 43); x.fillStyle = '#3b302d'; x.font = '112px Limelight,serif'; x.fillText(big, 96, 172); x.fillStyle = '#d9b877'; for (const v of [46, 146]) { x.beginPath(); x.arc(v, 6, 8, 0, TAU); x.fill(); } return s; };
    await Promise.all(['112px Limelight', '600 32px "Site Serif"'].map(f => document.fonts.load(f, '12月0123456789').catch(() => { })));
    for (let d = 26; d <= 31; d++) got['d' + d] = page('12月', d, d === 31 ? '#1b2150' : '#c8202f'); got.d1 = page('1月', 1, '#c99a4e'); return got;
  })();

  /* ---------- 画布 ---------- */
  const board = (w, h) => { const c = document.createElement('canvas'), k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (w * h))); c.width = w * k; c.height = h * k; const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.k = k; return [c, g]; };
  const PAPER = ['#e6bf72', '#e59aa8', '#fff4dc', '#2b3476', '#c4707f', '#f6dfae'];
  const paper = (n, W, H) => Array.from({ length: n }, (_, i) => { const l = i % 2, a = l ? -1.15 - Math.random() * .75 : -Math.PI + 1.15 + Math.random() * .75, v = (.75 + Math.random() * .75) * Math.max(H, 620) * 1.35; return { x: l ? -8 : W + 8, y: H * .86, vx: Math.cos(l ? -.35 - Math.random() * .95 : -Math.PI + .35 + Math.random() * .95) * v * .62, vy: Math.sin(a) * v, c: PAPER[i % 6], s: 5 + Math.random() * 6, r: Math.random() * TAU, w: (Math.random() - .5) * 11, f: Math.random() * TAU, long: i % 9 === 0 }; });
  const flutter = (g, bits, dt, age) => { const fade = 1 - part(age, 2.6, 3.6); for (const p of bits) { p.vx *= 1 - 1.5 * dt; p.vy = p.vy * (1 - 1.5 * dt) + 620 * dt; if (p.vy > 170) p.vy = 170; p.x += (p.vx + Math.sin(age * 3 + p.f) * 34) * dt; p.y += p.vy * dt; p.r += p.w * dt; g.save(); g.globalAlpha = fade; g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(age * 6 + p.f)); g.fillStyle = p.c; if (p.long) { g.strokeStyle = p.c; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 7; i++) g.lineTo((i - 3) * 6, i % 2 ? 5 : -5); g.stroke(); } else g.fillRect(-p.s, -p.s * .5, p.s * 2, p.s); g.restore(); } };

  /* ---------- 金色气球字的年份 ---------- */
  const digit = (g, d) => { const p = digit[d] ||= new Path2D(NY.glyph[d]); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#5a3710'; g.lineWidth = 17; g.stroke(p); g.strokeStyle = g.foil; g.lineWidth = 13.5; g.stroke(p); g.save(); g.translate(2.6, 3); g.strokeStyle = 'rgba(166,104,30,.5)'; g.lineWidth = 3.6; g.stroke(p); g.restore(); g.save(); g.translate(-3, -3); g.strokeStyle = '#fffaf0'; g.lineWidth = 2.6; g.setLineDash([17, 9, 5, 12]); g.stroke(p); g.restore(); };
  const year = (g, from, to, roll) => {   // 坐标：每个字 40×60，四个字中间隔 6；左上角是 (0,0)
    const a = String(from), b = String(to); if (!g.foil) { const f = g.createLinearGradient(0, 0, 14, 60); [[0, '#fff0c4'], [.3, '#f0c878'], [.62, '#d39d47'], [1, '#f3d38c']].forEach(s => f.addColorStop(...s)); g.foil = f; }
    [...b].forEach((d, i) => { g.save(); g.translate(i * 46, 0); if (a[i] === d) digit(g, d); else { g.beginPath(); g.rect(-8, -7, 56, 74); g.clip(); const k = roll <= 0 ? 0 : roll >= 1 ? 1 : back(roll); g.save(); g.translate(0, -76 * k); digit(g, a[i]); g.translate(0, 76); digit(g, d); g.restore(); } g.restore(); });
  };

  /* ---------- 隧道 ---------- */
  const run = async ({ from, to, view, box, arrive }) => {
    const pics = await load(), W = innerWidth, H = innerHeight, [c, g] = board(W, H); c.id = 'warp'; c.style.cssText = `width:${W}px;height:${H}px;left:${-box.left}px;top:${-box.top}px`; view.replaceChildren(c);
    const R0 = Math.max(W, H) * .6, path = u => [Math.sin(u * .21) * 1.5 + Math.sin(u * .09) * 1.1, Math.cos(u * .17) * 1.2]; seed = 7;
    const cos = [], sin = []; for (let i = 0; i <= SEG; i++) { cos.push(Math.cos(i / SEG * TAU)); sin.push(Math.sin(i / SEG * TAU)); }
    const dust = Array.from({ length: 120 }, (_, i) => ({ a: rnd() * TAU, r: .2 + rnd() * .74, d: rnd() * N, c: ['#fff4d0', '#f3c97c', '#ffc2cd', '#bcd2ff'][i % 4], w: .5 + rnd() }));
    const order = [...Object.keys(DAYS_AT), 'bell', 'red', 'gift', 'flake', 'tree', 'green', 'photo', 'gold', 'flake', 'cake', 'bow', 'gift2', 'star', 'flake', 'red', 'bell', 'gold', 'star', 'gift', 'star', 'gold', 'star', 'star'];
    const things = order.map((k, i) => { const day = k in DAYS_AT; return { im: pics[k], z: day ? wayTo(DAYS_AT[k]) + .75 : 3.4 + (i - 7) * 1.5, a: day ? (i % 2 ? .1 : Math.PI + .1) - (i % 2 ? 1 : -1) * (.35 + rnd() * .5) : i * 2.4 + rnd(), r: day ? .3 : .46 + rnd() * .22, s: day ? .42 : k === 'tree' || k === 'cake' || k === 'photo' ? .46 : k === 'flake' || k === 'star' ? .2 : .29, spin: day ? .14 : (rnd() - .5) * 1.5, r0: day ? (rnd() - .5) * .5 : rnd() * TAU * (k === 'tree' || k === 'cake' ? .08 : 1) }; }).filter(o => o.im).sort((p, q) => p.z - q.z);
    let travel = 0, t = 0, last = 0, stage = 0, sparks = [], bits = null, done; const end = new Promise(r => { done = r; });
    let whole = false; const skip = document.createElement('button'); skip.id = 'skip'; skip.type = 'button'; skip.textContent = '跳过'; skip.onclick = () => { if (t < AT.dive) t = AT.dive; skip.remove(); };
    const widen = () => { whole = true; const r = box; c.style.cssText = `width:${W}px;height:${H}px;clip-path:inset(${r.top}px ${W - r.right}px ${H - r.bottom}px ${r.left}px round 2px)`; document.body.append(c); c.getBoundingClientRect(); c.style.transition = 'clip-path .85s cubic-bezier(.6,0,.75,.35)'; c.style.clipPath = 'inset(0 0 0 0)'; document.body.append(skip); };

    const paint = dt => {
      const speed = speedAt(t); travel += speed * dt; const base = Math.floor(travel), frac = travel - base, here = path(travel), warm = part(t, 1.6, AT.dive), fog = [mid(128, 255, warm), mid(52, 196, warm), mid(110, 140, warm)];
      const spot = d => { const p = path(travel + d), k = R0 * .3 / d * Math.min(1, d * .35); return [W / 2 + (p[0] - here[0]) * k, H / 2 + (p[1] - here[1]) * k]; };
      const ring = d => { const [x, y] = spot(d), r = R0 / d, id = base + Math.round(d + frac), turn = id * .1 + Math.sin(travel * .05) * .8, ct = Math.cos(turn), st = Math.sin(turn), pts = []; for (let i = 0; i <= SEG; i++) pts.push(x + (cos[i] * ct - sin[i] * st) * r, y + (sin[i] * ct + cos[i] * st) * r); return { x, y, r, id, pts, d, turn }; };
      g.globalAlpha = 1; g.fillStyle = blend(fog, fog, 0); g.fillRect(0, 0, W, H);
      let far = ring(N - frac + 1);
      for (let k = N; k >= 1; k--) {
        const d = Math.max(.16, k - frac), near = ring(d), f = clamp((d / N) ** .82 * 1.12), pal = near.id < 15 ? XMAS : NIGHT, [a, b] = pal[near.id % 4], P = near.pts, Q = far.pts;
        g.fillStyle = blend(a, fog, f); g.beginPath(); g.moveTo(P[0], P[1]); for (let i = 1; i <= SEG; i++) g.lineTo(P[i * 2], P[i * 2 + 1]); for (let i = SEG; i >= 0; i--) g.lineTo(Q[i * 2], Q[i * 2 + 1]); g.fill();
        g.fillStyle = blend(b, fog, f); g.beginPath(); for (let i = near.id % 2; i < SEG; i += 2) { g.moveTo(P[i * 2], P[i * 2 + 1]); g.lineTo(P[i * 2 + 2], P[i * 2 + 3]); g.lineTo(Q[i * 2 + 2], Q[i * 2 + 3]); g.lineTo(Q[i * 2], Q[i * 2 + 1]); } g.fill();
        const { x, y, r } = near, gold = blend(GOLD, fog, f * .8), clock = near.id % 4 === 2;
        g.strokeStyle = blend(hex('#5a3710'), fog, f); g.lineWidth = Math.max(1, r * (clock ? .05 : .022)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.strokeStyle = gold; g.lineWidth = Math.max(.7, r * (clock ? .036 : .012)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
        if (clock && r > 26 && r < R0 * 2.6) {   // 钟面的一圈：刻度和罗马数字
          const turn = near.turn * (near.id % 8 === 2 ? 3 : -3) + t * (near.id % 8 === 2 ? .5 : -.5); g.strokeStyle = gold; g.lineWidth = Math.max(.6, r * .008); g.beginPath(); for (let i = 0; i < 60; i++) { const q = turn + i * TAU / 60, l = i % 5 ? .93 : .895; g.moveTo(x + Math.cos(q) * r * .965, y + Math.sin(q) * r * .965); g.lineTo(x + Math.cos(q) * r * l, y + Math.sin(q) * r * l); } g.stroke();
          if (r > 60) { g.fillStyle = blend(PALE, fog, f * .8); g.font = `${r * .115}px Limelight,serif`; g.textAlign = 'center'; for (let i = 0; i < 12; i++) { const q = turn + i * TAU / 12; g.save(); g.translate(x + Math.cos(q) * r * .81, y + Math.sin(q) * r * .81); g.rotate(q + Math.PI / 2); g.fillText(ROMAN[i], 0, r * .04); g.restore(); } }
        } else if (near.id % 2 && r > 20 && r < R0 * 3) { g.fillStyle = blend(PALE, fog, f * .6); g.beginPath(); for (let i = 0; i < 16; i++) { const q = near.turn + i * TAU / 16, s = r * (.013 + .006 * Math.sin(t * 7 + i * 2 + near.id)), X = x + Math.cos(q) * r * .975, Y = y + Math.sin(q) * r * .975; g.moveTo(X + s, Y); g.arc(X, Y, s, 0, TAU); } g.fill(); }
        far = near;
      }
      const [lx, ly] = spot(N * .8), glow = g.createRadialGradient(lx, ly, 0, lx, ly, R0 * mid(.2, .62, warm)); glow.addColorStop(0, `rgba(255,246,214,${mid(.75, 1, warm)})`); glow.addColorStop(.35, `rgba(255,220,150,${mid(.28, .55, warm)})`); glow.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = glow; g.fillRect(0, 0, W, H);
      g.lineCap = 'round'; for (const s of dust) { s.d -= speed * dt; if (s.d < .25) { s.d += N * .8; s.a = rnd() * TAU; } const d2 = s.d + .12 + speed * .035, [x, y] = spot(s.d), [u, v] = spot(d2), r = R0 / s.d * s.r, q = R0 / d2 * s.r, ca = Math.cos(s.a), sa = Math.sin(s.a); g.globalAlpha = clamp(1.3 - s.d / N * 1.4) * .85; g.strokeStyle = s.c; g.lineWidth = clamp(6 / s.d, .6, 4.5) * s.w; g.beginPath(); g.moveTo(x + ca * r, y + sa * r); g.lineTo(u + ca * q, v + sa * q); g.stroke(); }
      for (let i = things.length - 1; i >= 0; i--) { const o = things[i], d = o.z - travel; if (d < .3 || d > 15) continue; const [x, y] = spot(d), r = R0 / d, s = r * o.s * 1.15, m = s / 260; g.save(); g.globalAlpha = clamp((15 - d) / 4) * clamp((d - .3) * 4); g.translate(x + Math.cos(o.a) * r * o.r, y + Math.sin(o.a) * r * o.r); g.rotate(o.r0 + o.spin * t); g.drawImage(o.im, -o.im.width * m / 2, -o.im.height * m / 2, o.im.width * m, o.im.height * m); g.restore(); }
      g.globalAlpha = 1; const edge = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .56); edge.addColorStop(0, 'rgba(16,6,24,0)'); edge.addColorStop(1, 'rgba(16,6,24,.55)'); g.fillStyle = edge; g.fillRect(0, 0, W, H);
      // 年份：从隧道尽头飞近，翻牌，然后从“0”中间穿过去
      if (t > AT.year) {
        const k = out(part(t, AT.year, AT.year + 1.05)), dive = part(t, AT.dive, AT.arrive), unit = Math.min(W * .84, 560) / 178, z = unit * mid(.02, 1, k) * Math.exp(dive ** 1.6 * 4.6) * (1 + Math.sin(part(t, AT.rolled - .1, AT.rolled + .35) * Math.PI) * .09), [fx, fy] = spot(N * .8), ax = mid(89, 66, soft(part(t, AT.dive - .15, AT.dive + .45))), px = mid(fx, W / 2, k), py = mid(fy, H / 2, k) + Math.sin(t * 2.4) * 5 * (1 - dive);
        const halo = g.createRadialGradient(px, py, 0, px, py, z * 130); halo.addColorStop(0, 'rgba(255,244,206,.8)'); halo.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = halo; g.globalAlpha = k * (1 - dive); g.fillRect(0, 0, W, H); g.globalAlpha = 1;
        g.save(); g.translate(px, py); g.scale(z, z); g.translate(-ax, -30); g.shadowColor = 'rgba(30,8,20,.45)'; g.shadowOffsetY = dive ? 0 : 5 * g.k * unit * .3; year(g, from, to, part(t, AT.roll, AT.rolled)); g.restore();
      }
      if (stage < 2 && t > AT.rolled - .12) { stage = 2; for (let i = 0; i < 64; i++) { const a = i / 64 * TAU + rnd() * .2, v = 170 + rnd() * 460; sparks.push({ x: W / 2 + Math.min(W * .3, 200), y: H / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .55 + rnd() * .5, c: ['#fff6d8', '#f3c97c', '#ffb7c5'][i % 3] }); } }
      for (const s of sparks) { s.l -= dt; if (s.l <= 0) continue; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt; g.globalAlpha = clamp(s.l * 2.4); g.strokeStyle = s.c; g.lineWidth = 3; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * .035, s.y - s.vy * .035); g.stroke(); }
      const fl = part(t, AT.flash, AT.arrive - .05); if (fl) { g.globalAlpha = 1; const s = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) * mid(.1, .9, fl)); s.addColorStop(0, `rgba(255,253,244,${clamp(fl * 1.6)})`); s.addColorStop(1, `rgba(255,241,206,${fl ** 1.5})`); g.fillStyle = s; g.fillRect(0, 0, W, H); }
      g.globalAlpha = 1;
    };
    const loop = now => {
      const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; t += dt;
      if (!whole && t > AT.full) widen();
      if (t < AT.arrive) paint(dt);
      else {
        if (stage < 3) { stage = 3; c.style.pointerEvents = 'none'; if (!whole) widen(); skip.remove(); arrive(); bits = paper(Math.min(150, W * .3 + 30), W, H); }
        const age = t - AT.arrive; g.clearRect(0, 0, W, H); const v = 1 - soft(part(age, .1, 1)); if (v) { g.globalAlpha = v; g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); } g.globalAlpha = 1; if (age > .55) flutter(g, bits, dt, age - .55); if (age > 4.2) { c.remove(); return done(); }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop); return { end, now: () => t };
  };

  /* ---------- 点窗户放烟花 ---------- */
  let show = null, shots = 0;
  const sky = e => {
    if (!e.target.closest?.('.attic #sky')) return false;
    const view = document.querySelector('#view'), box = view.getBoundingClientRect(), W = box.width, H = box.height;
    if (!show || !show.c.isConnected) { const [c, g] = board(W, H); c.id = 'fw'; view.append(c); show = { c, g, live: [], glow: [], dark: 0, idle: 0, last: 0 }; shots = 0; requestAnimationFrame(tick); }
    shots++; const s = show, fly = (x, y, wait, kind) => s.live.push({ x0: W / 2 + (x - W / 2) * .3, x, y, y0: H * .98, t: -wait, kind, c: ['#ffd37a', '#ff9db2', '#9fd0ff', '#fff0c4', '#d3a6ff'][(shots + s.live.length) % 5] });
    if (shots % 6) { fly(W * (.22 + Math.random() * .56), H * (.2 + Math.random() * .26), 0, 'ball'); SOUND.firework(); }
    else { fly(W / 2, H * .36, 0, 'heart'); fly(W * .22, H * .24, .35, 'ball'); fly(W * .78, H * .26, .55, 'ball'); fly(W * .3, H * .5, .85, 'ball'); fly(W * .72, H * .5, 1.05, 'ball'); SOUND.firework(0); SOUND.firework(.35); SOUND.firework(.85); }
    return true;
    function tick(now) {
      const dt = Math.min(.05, show.last ? (now - show.last) / 1000 : .016), { c, g, live, glow } = show; show.last = now; if (!c.isConnected) return;
      const on = live.length || glow.length; show.idle = on ? 0 : show.idle + dt; show.dark = clamp(show.dark + (show.idle > .5 ? -dt * 1.6 : dt * 3)); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.fillStyle = `rgba(12,13,42,${show.dark * .66})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (let i = live.length - 1; i >= 0; i--) { const r = live[i]; r.t += dt; if (r.t < 0) continue; const k = out(clamp(r.t / .75)), x = mid(r.x0, r.x, k), y = mid(r.y0, r.y, k), q = out(clamp(r.t / .75 - .1)); g.strokeStyle = r.c; g.globalAlpha = .9 - k * .5; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, y); g.lineTo(mid(r.x0, r.x, q), mid(r.y0, r.y, q)); g.stroke(); if (r.t >= .75) { live.splice(i, 1); const heart = r.kind === 'heart', n = heart ? 150 : 130, z = Math.min(W, H) * (heart ? .62 : .5); for (let j = 0; j < n; j++) { const a = j / n * TAU * (heart ? 1 : 7) + (heart ? 0 : Math.random() * .2), two = !heart && j % 3 === 0, inner = heart && j % 3 === 0, v = heart ? [16 * Math.sin(a) ** 3 / 17, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17] : [Math.cos(a), Math.sin(a)], m = heart ? (inner ? .62 : 1) : two ? .2 + Math.random() * .4 : .62 + Math.sqrt(Math.random()) * .46; glow.push({ x, y, vx: v[0] * z * m * 1.9, vy: v[1] * z * m * 1.9, l: heart ? 2.1 : 1.35 + Math.random() * .35, c: heart ? (inner ? '#ffe2b0' : '#ff8fa9') : two ? '#fff6dc' : r.c, h: heart }); } } }
      for (let i = glow.length - 1; i >= 0; i--) { const p = glow[i]; p.l -= dt; if (p.l <= 0) { glow.splice(i, 1); continue; } const drag = Math.exp(-3.4 * dt), ox = p.x, oy = p.y; p.vx *= drag; p.vy = p.vy * drag + (p.h ? 14 : 46) * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = clamp(p.l * 1.6) * (p.l < .7 ? .55 + .45 * Math.random() : 1); g.strokeStyle = p.c; g.lineWidth = p.h ? 3.2 : 2.3; g.beginPath(); g.moveTo(p.x + .01, p.y); const sp = Math.hypot(p.vx, p.vy) || 1, tl = Math.max(p.h ? 3 : 7, sp * .085) / sp; g.lineTo(ox - p.vx * tl, oy - p.vy * tl); g.stroke(); }
      g.globalAlpha = 1; if (!on && show.dark <= 0) { c.remove(); show = null; return; } requestAnimationFrame(tick);
    }
  };
  return { load, run, sky, AT };
})();
