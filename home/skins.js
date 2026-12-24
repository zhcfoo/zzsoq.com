/* 节日皮肤：到日子自动换上，过完自动换回平时的样子。平时的场景在 scenes.js，这里不改动它。

   加一套皮肤：在 SKINS 里加一项
     from / to  生效日期（月-日，含首尾，按访客手机的日期）
     scenes     把哪个场景换成哪个，例如 { attic: 'christmasAttic' }
     banner     场景里横幅上的字
     wreath     门上的装饰；garland  门框上的装饰。都可以不写

   想提前看某套皮肤：网址后面加 ?skin=christmas；看平时的样子：?skin=normal
   想手动固定：把 index.html 里的 USE_SKIN 改成皮肤的名字                      */

// ---------- 圣诞的零件：红、绿、木头色、金色 ----------
const line = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
const n1 = v => v.toFixed(1);
// 松枝：沿着一串点铺满小叶片，深浅三层
const fir = (pts, len = 15, fat = 4.6) => {
  const d = ['', '', ''];
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(pts.length - 1, i + 1)], dir = Math.atan2(by - ay, bx - ax);
    [[1.15, 1, 0], [-1.15, 1, 0], [.75, .95, 1], [-.75, .95, 1], [.3, .8, 2], [-.35, .8, 2]].forEach(([a, l, tone], k) => {
      const t = dir + a + ((i * 7 + k * 3) % 5 - 2) * .09, L = len * l * (.86 + ((i * 5 + k) % 4) * .09), tx = x + Math.cos(t) * L, ty = y + Math.sin(t) * L, nx = -Math.sin(t) * fat, ny = Math.cos(t) * fat, mx = x + Math.cos(t) * L * .45, my = y + Math.sin(t) * L * .45;
      d[tone] += `M${n1(x)} ${n1(y)}Q${n1(mx + nx)} ${n1(my + ny)} ${n1(tx)} ${n1(ty)}Q${n1(mx - nx)} ${n1(my - ny)} ${n1(x)} ${n1(y)}z`;
    });
  });
  return `<path fill="#1f5c3d" d="${d[0]}"/><path fill="#2f7f52" d="${d[1]}"/><path fill="#58a56f" d="${d[2]}"/>`;
};
const lamps = (pts, r = 3) => pts.map(([x, y], i) => `<g class="tw" style="--d:${-(i % 6) * .47}s"><circle cx="${n1(x)}" cy="${n1(y)}" r="${r * 2.6}" fill="url(#glow)"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="#ffe9a6"/></g>`).join('');
const berry = (x, y, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path fill="#2f7f52" d="M0 0q-6-12-17-10 1 9 17 10zM0 0q6-12 17-10-1 9-17 10z"/><circle cx="-4.500" cy="2" r="4.600" fill="#c3202f"/><circle cx="4.500" cy="2" r="4.600" fill="#c3202f"/><circle cy="-4" r="4.600" fill="#dc3a42"/><g fill="#fff" opacity=".75"><circle cx="-6" cy=".5" r="1.200"/><circle cx="3" cy=".5" r="1.200"/><circle cx="-1.500" cy="-5.500" r="1.200"/></g></g>`;
const ribbon = (x, y, k = 1) => { const half = `<path fill="url(#xr1)" d="M-1 2C-8 18-19 30-30 41l13 0 5 11C-5 36 1 20 3 4z"/><path fill="url(#xr1)" d="M0 0C-12-24-42-30-46-11S-20 14 0 0z"/><path fill="#8e1420" d="M-7-2C-17-13-33-16-35-8S-18 5-7-2z"/><path fill="none" stroke="#ff9a94" stroke-opacity=".7" stroke-width="1.600" stroke-linecap="round" d="M-14-16q-14-7-24-1"/>`; return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})">${half}<g transform="scale(-1 1)">${half}</g><rect x="-7.500" y="-8" width="15" height="15" rx="6" fill="#d92f3a"/><path fill="#ff9a94" opacity=".6" d="M-4-5q4-2 8 0-4 2-8 0z"/></g>`; };
const jingle = (x, y, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><g class="jingle"><path fill="url(#foil)" d="M-9 8C-8 0-8-10 0-10S8 0 9 8z"/><path fill="#8f6a33" d="M-10 7h20v3h-20z"/><circle cy="12" r="3" fill="#8f6a33"/><path stroke="#fff" stroke-opacity=".6" stroke-width="1.500" stroke-linecap="round" d="M-4-4q-1 4-1 8"/></g></g>`;
const bauble = (x, y, r, c) => `<rect x="${n1(x - 2)}" y="${n1(y - r - 3)}" width="4" height="4" fill="url(#foil)"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="url(#ball)"/>`;
const parcel = (x, y, w, h, c, r) => `<path fill="${c}" d="M${x} ${y - h}h${w}v${h}h-${w}z"/><path fill="url(#round)" d="M${x} ${y - h}h${w}v${h}h-${w}z"/><path fill="${r}" d="M${x + w * .42} ${y - h}h${w * .16}v${h}h-${w * .16}z"/><path fill="${c}" d="M${x - 3} ${y - h - 2}h${w + 6}v${h * .24}h-${w + 6}z"/><path fill="#fff" opacity=".18" d="M${x - 3} ${y - h - 2}h${w + 6}v3h-${w + 6}z"/><path fill="#000" opacity=".16" d="M${x} ${y - h - 2 + h * .24}h${w}v3h-${w}z"/><path fill="${r}" d="M${x + w * .42} ${y - h - 2}h${w * .16}v${h * .24}h-${w * .16}z"/><g transform="translate(${x + w / 2} ${y - h - 2}) scale(${w / 62})"><path fill="${r}" d="M0 0C-8-16-26-20-28-8S-10 6 0 0zM0 0C8-16 26-20 28-8S10 6 0 0z"/><path fill="#000" opacity=".22" d="M-5-2C-11-9-20-10-21-5S-10 2-5-2zM5-2C11-9 20-10 21-5S10 2 5-2z"/><circle cy="-2" r="4.500" fill="${r}"/></g>`;
const sock = (x, y, c, d) => `<g class="swing" style="transform-origin:${x + 11}px ${y}px"><path fill="none" stroke="url(#foil)" stroke-width="2" d="M${x + 11} ${y - 7}v8"/><path fill="${c}" d="M${x + 1} ${y + 9}h20v21c0 6 3 8 9 10 9 3 9 15-1 16-15 2-28-3-28-17z"/><path fill="${d}" d="M${x + 1} ${y + 38}c5-2 10 2 9 8s-3 7-5 6c-3-3-4-7-4-14zM${x + 27} ${y + 39}c9 2 11 15 2 17-5-3-6-12-2-17z"/><path fill="url(#round)" d="M${x + 1} ${y + 9}h20v21c0 6 3 8 9 10 9 3 9 15-1 16-15 2-28-3-28-17z"/><rect x="${x - 2}" y="${y}" width="26" height="12" rx="5" fill="#fffaf3"/></g>`;

// 圣诞树：五层，从下往上叠，每层的影子落在下一层上
const xtree = (x, base, R) => {
  const T = [[1, 16, 62, 7], [.83, 44, 56, 6], [.66, 71, 50, 5], [.48, 96, 45, 4], [.29, 119, 38, 3]];
  const edge = (w, b, n) => { const d = 2 * w / n; return times(n, i => { const y0 = -7 * Math.abs(2 * i / n - 1), y1 = -7 * Math.abs(2 * (i + 1) / n - 1), dy = y1 - y0; return `q${n1(d * .2)} ${n1(12 + dy * .2)} ${n1(d * .5)} ${n1(12 + dy * .5)}t${n1(d * .5)} ${n1(-12 + dy * .5)}`; }); };
  let g = '';
  T.forEach(([k, up, h, n], r) => {
    const w = R * k, b = base - up, t = b - h, skirt = `M${x} ${n1(t)}C${n1(x - w * .2)} ${n1(t + h * .45)} ${n1(x - w * .62)} ${n1(b - h * .22)} ${n1(x - w)} ${n1(b - 7)}${edge(w, b, n)}C${n1(x + w * .62)} ${n1(b - h * .22)} ${n1(x + w * .2)} ${n1(t + h * .45)} ${x} ${n1(t)}z`;
    if (r) g += `<path fill="#0f3a26" opacity=".4" transform="translate(0 7)" d="${skirt}"/>`;
    g += `<path fill="url(#xt)" d="${skirt}"/><path fill="none" stroke="#a5dcae" stroke-opacity=".5" stroke-width="1.500" stroke-linecap="round" d="${line(n, q => { const c = x + (q * 2 - 1) * w * (1 - 1 / n), y = b - 7 * Math.abs(q * 2 - 1) + 6; return `M${n1(c)} ${n1(y)}V${n1(y - 14)}M${n1(c)} ${n1(y - 5)}l5-4M${n1(c)} ${n1(y - 5)}l-5-4M${n1(c)} ${n1(y - 11)}l4-3M${n1(c)} ${n1(y - 11)}l-4-3`; }).join('')}"/>`;
    if (r < 4) g += `<path fill="none" stroke="#6e4f1f" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" d="M${n1(x - w * .66)} ${n1(b - 17)}Q${x} ${n1(b + 3)} ${n1(x + w * .66)} ${n1(b - 17)}"/><path fill="none" stroke="url(#foil)" stroke-width="3.400" stroke-linecap="round" d="M${n1(x - w * .66)} ${n1(b - 19)}Q${x} ${n1(b + 1)} ${n1(x + w * .66)} ${n1(b - 19)}"/>`;
  });
  T.forEach(([k, up, h, n], r) => { const w = R * k, b = base - up; g += line(n - 1, q => q).map((q, i) => { const u = (2 * (i + 1) / n - 1); return bauble(x + u * w, b - 7 * Math.abs(u) + 5, 6.8 - r * .5, ['#d3222f', '#e8bd66', '#fff4e6'][(i + r) % 3]); }).join(''); });
  return g + lamps(T.flatMap(([k, up, h, n], r) => line(Math.max(2, 5 - r), q => [x + (q * 2 - 1) * R * k * .56, base - up - 24 + (1 - Math.abs(q * 2 - 1)) * 5])), 2.5);
};

SCENES.christmasAttic = () => {
  const L = line(48, k => [230 - k * 214, 18 + k * 253]), R = line(48, k => [250 + k * 214, 18 + k * 253]), beams = [...L, ...R];
  return `
    <defs>
      <linearGradient id="aw" x2="0" y2="1"><stop stop-color="#e2b987"/><stop offset="1" stop-color="#c98f5f"/></linearGradient>
      <linearGradient id="ar" x2="0" y2="1"><stop stop-color="#6b3f2c"/><stop offset="1" stop-color="#8a5639"/></linearGradient>
      <linearGradient id="xn" x2="0" y2="1"><stop stop-color="#16225c"/><stop offset="1" stop-color="#5a6bb0"/></linearGradient>
      <linearGradient id="xt" x2="0" y2="1"><stop stop-color="#185236"/><stop offset=".5" stop-color="#2b7a4d"/><stop offset="1" stop-color="#4fae72"/></linearGradient>
      <linearGradient id="xr2"><stop stop-color="#9c1220"/><stop offset=".22" stop-color="#d42c37"/><stop offset=".5" stop-color="#c01f2d"/><stop offset=".78" stop-color="#d42c37"/><stop offset="1" stop-color="#9c1220"/></linearGradient>
      <clipPath id="xc"><circle cx="240" cy="134" r="52"/></clipPath>
    </defs>
    <path fill="url(#aw)" d="M0 0h480v370H0z"/><g stroke="#b07a4c" stroke-opacity=".55" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g>
    <circle cx="240" cy="134" r="60" fill="#8a5639"/>
    <g clip-path="url(#xc)"><path fill="url(#xn)" d="M180 80h120v110H180z"/><circle cx="262" cy="112" r="32" fill="url(#glow)" opacity=".75"/><circle cx="262" cy="112" r="17" fill="#fff3cf"/>
      <g class="sleigh" fill="#0d1540"><path d="M0 0q1 8 10 8h13q5 0 6-7l-4 1q-1 3-4 3H8Q4 4 3-1zM13 0q3-9 9 0z"/><path d="M29 3h12" stroke="#0d1540"/>${[41, 54].map(x => `<path d="M${x} 1q5-3 8 0l3-6 2 1-2 6-1 6h-1l-1-5h-4l-2 5h-1z"/><path fill="none" stroke="#0d1540" d="M${x + 12}-5l-2-5M${x + 13}-5l4-4"/>`).join('')}</g>
      <path fill="#c3cfee" d="M180 168q24-16 46-6t44-4 34 6v30H180z"/>${[[204, 172, 1], [220, 176, .7], [274, 172, 1.100]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path fill="#2b5b57" d="M0-32l10 14h-5l8 12H-13l8-12h-5z"/><path fill="#fff" d="M0-32l5 7-3 1-2-2-3 2-2-1z"/></g>`).join('')}<path fill="#fff" d="M180 178q30-12 60-4t64-2v26H180z"/>
      <g class="snow" fill="#fff">${times(16, i => `<circle style="--x:${186 + (i * 37) % 110}px;--d:${-i * .7}s;--t:${5 + i % 4}s" r="${1.300 + (i % 3) * .5}"/>`)}</g></g>
    <path stroke="#8a5639" stroke-width="6" d="M240 82v104M188 134h104"/>
    <path fill="url(#ar)" d="M0 0h226L-30 300V0zM480 0H254l256 300V0z"/><g stroke="#4f2c1e" stroke-width="2" stroke-opacity=".7">${times(5, i => `<path d="M${190 - i * 40} 0L-30 ${256 - i * 48}M${290 + i * 40} 0l${220 - i * 40} ${256 - i * 48}"/>`)}</g>
    <path fill="none" stroke="#a86d45" stroke-width="15" stroke-linejoin="round" d="M-24 306L240-6l264 312"/><path stroke="#a86d45" stroke-width="11" d="M112 146h56M312 146h56"/>
    <g transform="translate(112 152) scale(.8)">${sock(6, 0, '#c8202f', '#2f7f52')}${sock(38, 0, '#2f7f52', '#c8202f')}</g>
    ${fir(beams)}${lamps(beams.filter((_, i) => i % 6 === 2))}${[10, 22, 34].map(i => berry(...L[i]) + berry(...R[i])).join('')}${ribbon(240, 16, .72)}
    <g class="clock" transform="translate(98 282)"><circle r="30" fill="url(#foil)"/><circle r="25" fill="#fffaf0"/><g stroke="#6b4a2c" stroke-width="2">${times(12, i => `<path transform="rotate(${i * 30})" d="M0-22v4"/>`)}</g><path id="hh" stroke="#3b302d" stroke-width="3.500" stroke-linecap="round" d="M0 3v-15"/><path id="mm" stroke="#3b302d" stroke-width="2.500" stroke-linecap="round" d="M0 4v-22"/><circle r="2.500" fill="#b04a5c"/></g>
    <path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
    <ellipse cx="240" cy="432" rx="182" ry="36" fill="#a81a28"/><ellipse cx="240" cy="432" rx="164" ry="30" fill="none" stroke="#f2d9a6" stroke-width="3" stroke-dasharray="8 6"/><ellipse cx="240" cy="432" rx="140" ry="24" fill="none" stroke="#2f7f52" stroke-width="4"/>
    <g class="xbanner"><path fill="#8a0f1c" d="M138 206l-26 6 13 18-12 18 32-4zM342 206l26 6-13 18 12 18-32-4z"/><path fill="url(#xr2)" d="M128 199q112 24 224 0v42q-112 24-224 0z"/><path fill="none" stroke="url(#foil)" stroke-width="2.400" d="M129 204q111 24 222 0M129 236q111 24 222 0"/><path id="bp" fill="none" d="M130 233q110 23 220 0"/><text fill="#fff3d2" font-family="Great Vibes,cursive" font-size="36" text-anchor="middle"><textPath href="#bp" startOffset="50%">{{banner}}</textPath></text></g>
    <ellipse cx="342" cy="420" rx="88" ry="10" fill="#4a1a14" opacity=".35"/><path fill="#6b3f2c" d="M333 382h18v24h-18z"/><path fill="#a86d45" d="M312 392h60l-7 30h-46z"/><path fill="url(#round)" d="M312 392h60l-7 30h-46z"/><path fill="url(#foil)" d="M310 390h64v6h-64zM316 408h52v4h-52z"/>
    ${xtree(342, 412, 80)}<circle cx="342" cy="262" r="28" fill="url(#glow)"/>${star(342, 263, 16, '#c98a2b')}${star(342, 262, 13.500, '#ffdf85')}
    ${parcel(256, 418, 44, 34, '#c8202f', '#f0cf8a')}${parcel(290, 422, 30, 21, '#fff1dc', '#c8202f')}${parcel(382, 422, 40, 32, '#2f7f52', '#f0cf8a')}
    <ellipse cx="128" cy="420" rx="82" ry="8" fill="#4a1a14" opacity=".3"/>
    <g><path fill="none" stroke="#8a0f1c" stroke-width="5" stroke-linecap="round" d="M58 416h128q17 0 17-17 0-10-9-10"/><path stroke="#8a0f1c" stroke-width="5" d="M82 414v-18M118 414v-18M154 414v-18"/><path fill="#c98f5f" d="M56 386h128q10 0 12-10l5 2q-1 18-18 18H56z"/><path fill="none" stroke="#7a4a30" stroke-width="1.500" d="M58 391h126"/></g>
    ${parcel(66, 386, 46, 38, '#2f7f52', '#f0cf8a')}${parcel(116, 386, 40, 28, '#c8202f', '#fff1dc')}${parcel(74, 346, 30, 20, '#fff1dc', '#c8202f')}
    <g transform="translate(172 372) scale(.82)"><ellipse cy="-12" rx="17" ry="19" fill="#b07845"/><circle cx="-13" cy="-46" r="7" fill="#b07845"/><circle cx="13" cy="-46" r="7" fill="#b07845"/><circle cx="-13" cy="-46" r="3.600" fill="#e3b684"/><circle cx="13" cy="-46" r="3.600" fill="#e3b684"/><circle cy="-36" r="17" fill="#c28a56"/><ellipse cy="-30" rx="8.500" ry="6.500" fill="#f0d0a4"/><circle cx="-6.500" cy="-39" r="2.200" fill="#2a1a14"/><circle cx="6.500" cy="-39" r="2.200" fill="#2a1a14"/><ellipse cy="-33" rx="3" ry="2.200" fill="#2a1a14"/><path fill="none" stroke="#2a1a14" stroke-width="1.400" stroke-linecap="round" d="M-3-28q3 3 6 0"/><path fill="#c8202f" d="M-16-49q14-20 30-8l14 13q-6 2-12-3-14-9-32 1z"/><path fill="#fffaf3" d="M-18-50q17-9 35 0l-1 6q-16-8-33 0z"/><circle cx="28" cy="-43" r="4.500" fill="#fffaf3"/><path fill="#2f7f52" d="M-15-23q15 9 30 0v6q-15 9-30 0zM5-18l8 15-7 2-6-14z"/><ellipse cx="-17" cy="-12" rx="6.500" ry="11" transform="rotate(24 -17 -12)" fill="#c28a56"/><ellipse cx="17" cy="-12" rx="6.500" ry="11" transform="rotate(-24 17 -12)" fill="#c28a56"/><ellipse cx="-11" cy="5" rx="9" ry="6.500" fill="#c28a56"/><ellipse cx="11" cy="5" rx="9" ry="6.500" fill="#c28a56"/></g>`;
};

// 门上的半个花环，两扇门合起来是一整个
const halfWreath = () => { const p = line(46, k => { const a = Math.PI * (.5 + k); return [200 + Math.cos(a) * 82, 252 + Math.sin(a) * 82]; }); return fir(p, 25, 7.5) + lamps(p.filter((_, i) => i % 8 === 4), 3.6) + [12, 22, 33].map(i => berry(...p[i], 1.5)).join('') + [6, 28, 40].map(i => bauble(...p[i], 9, i === 28 ? '#c8202f' : '#e2b45c')).join('') + berry(200, 170, 1.5) + ribbon(200, 334, 1.45); };
// 门框上的松枝，按门的实际宽度画。蝴蝶结的红色渐变放在这里，因为它一直在页面上，换楼层也不会消失
const garlandFor = w => {
  const half = w / 2 - 30, swag = (x0, x1) => line(Math.round(half / 5), k => [x0 + (x1 - x0) * k, 10 + Math.sin(k * Math.PI) * 20]), side = x => line(17, k => [x + Math.sin(k * 6) * 2.5, 14 + k * 84]);
  const a = swag(8, half), b = swag(w - 8, w - half), c = side(8), d = side(w - 8), mid = s => s[Math.round(s.length / 2)];
  return `<svg width="${w}" height="140" viewBox="0 0 ${w} 140"><defs><linearGradient id="xr1" x2="0" y2="1"><stop stop-color="#e8474c"/><stop offset="1" stop-color="#a61524"/></linearGradient></defs>${fir([...c], 14)}${fir([...d], 14)}${fir(a)}${fir(b)}${lamps([a, b, c, d].flatMap(s => s.filter((_, i) => i % 6 === 3)))}${[a, b].map(s => jingle(mid(s)[0], mid(s)[1] + 10, 1.05) + berry(...s[Math.round(s.length * .27)]) + berry(...s[Math.round(s.length * .76)])).join('')}${ribbon(16, 14, .62)}${ribbon(w - 16, 14, .62)}</svg>`;
};

const SKINS = {
  normal: {},
  christmas: {
    from: '12-20', to: '12-26',
    scenes: { attic: 'christmasAttic' },
    banner: () => 'Merry Christmas',
    wreath: halfWreath, garland: garlandFor,
  },
};

const pickSkin = (now = new Date()) => {
  const md = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const ask = new URLSearchParams(location.search).get('skin') || (typeof USE_SKIN === 'string' ? USE_SKIN : 'auto');
  const within = s => s.from && (s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to);
  const id = Object.hasOwn(SKINS, ask) ? ask : Object.keys(SKINS).find(k => within(SKINS[k])) || 'normal';
  return { id, md, ...SKINS[id] };
};
