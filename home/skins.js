/* 节日皮肤：到日子自动换上，过完自动换回平时的样子。平时的场景在 scenes.js，这里不改动它。

   加一套皮肤：在 SKINS 里加一项
     from / to  生效日期（月-日，含首尾，按访客手机的日期）
     scenes     把哪个场景换成哪个，例如 { attic: 'christmasAttic' }
     banner     场景里横幅上的字，可以按日期变
     wreath     门上的装饰；garland  门框上的装饰。都可以不写

   想提前看某套皮肤：网址后面加 ?skin=christmas；看平时的样子：?skin=normal
   想手动固定：把 index.html 里的 USE_SKIN 改成皮肤的名字                      */

// 松枝：沿着一串点长出针叶。点的格式 [x, y]
const pine = (pts, len = 13, w = 2.4) => {
  const g = ['', '', ''];
  pts.forEach(([x, y], i) => times(7, k => { const a = (i * 47 + k * 51.4 + (k % 2) * 13) * Math.PI / 180, l = len * (.72 + ((i * 5 + k * 3) % 7) / 16); g[(i + k) % 3] += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; }));
  return `<g fill="none" stroke-linecap="round" stroke-width="${w}"><path stroke="#1f5a3c" d="${g[0]}"/><path stroke="#2f7d4f" d="${g[1]}"/><path stroke="#5aa269" d="${g[2]}"/></g>`;
};
const bulbs = (pts, r = 3.4) => pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 3.4}" fill="url(#glow)" opacity=".7"/><circle class="tw" style="--d:${-(i % 5) * .55}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${['#ffd76a', '#ff6b5e', '#8fd3ff', '#fff3cf', '#7fd694'][i % 5]}"/>`).join('');
const berries = (x, y, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><circle cx="-4" cy="1" r="4.200" fill="#c92f36"/><circle cx="4" cy="2" r="4.200" fill="#b5252d"/><circle cy="-4" r="4.200" fill="#dd4a4d"/><g fill="#fff" opacity=".8"><circle cx="-5" cy="-.5" r="1"/><circle cx="-1" cy="-5.500" r="1"/></g></g>`;
const bow = (x, y, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><path fill="#a8202a" d="M-3 2l-13 30 9-3 5 8 6-33zM3 2l13 30-9-3-5 8-6-33z"/><path fill="#d5333b" d="M0 0Q-26-24-30-6T0 2zM0 0q26-24 30-6T0 2z"/><path fill="#8f1822" d="M-4-1q-12-9-18-5 6 7 18 7zM4-1q12-9 18-5-6 7-18 7z"/><ellipse rx="6" ry="6.500" fill="#e8555a"/></g>`;
const line = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
const present = (x, y, w, h, c, r) => `<path fill="${c}" d="M${x} ${y - h}h${w}v${h}h-${w}z"/><path fill="url(#round)" d="M${x} ${y - h}h${w}v${h}h-${w}z"/><path fill="${r}" d="M${x + w * .42} ${y - h}h${w * .16}v${h}h-${w * .16}zM${x} ${y - h * .62}h${w}v${h * .16}h-${w}z"/><path fill="${r}" d="M${x + w / 2} ${y - h}q-${w * .34}-${w * .3}-${w * .32}-${w * .06}t${w * .32} ${w * .06}q${w * .34}-${w * .3} ${w * .32}-${w * .06}t-${w * .32} ${w * .06}z"/>`;
const stocking = (x, y, c, letter) => `<g class="swing" style="transform-origin:${x + 9}px ${y}px"><path fill="${c}" d="M${x} ${y + 8}h20v24q0 8 8 11 9 4 6 11-3 7-14 5-18-4-20-20z"/><path fill="url(#round)" d="M${x} ${y + 8}h20v24q0 8 8 11 9 4 6 11-3 7-14 5-18-4-20-20z"/><path fill="#fffaf3" d="M${x - 3} ${y}h26v11h-26z"/>${star(x + 10, y + 25, 6, '#ffe2a0')}</g>`;

const TREE = [[172, 224, 36], [200, 264, 53], [236, 306, 69], [276, 350, 84], [316, 396, 97]];
const tree = x => TREE.slice().reverse().map(([t, b, w]) => {
  const n = 6, d = 2 * w / n;
  return `<path fill="url(#xt)" d="M${x} ${t}Q${x - w * .3} ${b - (b - t) * .4} ${x - w} ${b}${times(n, () => `q${d / 2} 11 ${d} 0`)}Q${x + w * .3} ${b - (b - t) * .4} ${x} ${t}z"/><path fill="none" stroke="#9fd0a0" stroke-opacity=".35" stroke-width="2" d="M${x - w} ${b}${times(n, () => `q${d / 2} 11 ${d} 0`)}"/><path fill="none" stroke="url(#foil)" stroke-width="2.600" d="M${x - w * .62} ${b - 15}q${w * .62} 24 ${w * 1.2}-3"/>`;
}).join('') + TREE.flatMap(([t, b, w], r) => line(3 + (r > 1), k => [x - w * .72 + k * w * 1.44, b - 5 + (r % 2 ? -4 : 0)])).map(([a, b], i) => { const c = ['#d5333b', '#e6cc93', '#8fb9e0', '#e58fa0'][i % 4]; return `<path stroke="#b08a4f" stroke-width="1" d="M${a} ${b - 9}v5"/><circle cx="${a}" cy="${b + 2}" r="6.500" fill="${c}"/><circle cx="${a}" cy="${b + 2}" r="6.500" fill="url(#ball)"/>`; }).join('')
  + bulbs(TREE.flatMap(([t, b, w], r) => line(3 + r, k => [x - w * .5 + k * w, b - 17 - (r + Math.round(k * 9)) % 3 * 6])), 2.800);

SCENES.christmasAttic = () => {
  const L = line(17, k => [232 - k * 206, 22 + k * 240]), R = line(17, k => [248 + k * 206, 22 + k * 240]);
  return `
    <defs>
      <linearGradient id="xw" x2="0" y2="1"><stop stop-color="#c58d60"/><stop offset="1" stop-color="#a5683f"/></linearGradient>
      <linearGradient id="xr" x2="0" y2="1"><stop stop-color="#4d2a20"/><stop offset="1" stop-color="#6d4029"/></linearGradient>
      <linearGradient id="xn" x2="0" y2="1"><stop stop-color="#0e1742"/><stop offset="1" stop-color="#46558f"/></linearGradient>
      <linearGradient id="xt" x2="0" y2="1"><stop stop-color="#3f8f5c"/><stop offset="1" stop-color="#154a33"/></linearGradient>
      <linearGradient id="xb" x2="0" y2="1"><stop stop-color="#a04a3c"/><stop offset="1" stop-color="#7d3329"/></linearGradient>
      <radialGradient id="xf"><stop stop-color="#ffcf7a" stop-opacity=".75"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></radialGradient>
      <clipPath id="xc"><circle cx="240" cy="134" r="52"/></clipPath>
    </defs>
    <path fill="url(#xw)" d="M0 0h480v370H0z"/><g stroke="#8a5434" stroke-opacity=".5" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g>
    <circle cx="240" cy="134" r="60" fill="#7a4a30"/><g clip-path="url(#xc)"><path fill="url(#xn)" d="M180 80h120v110H180z"/><circle cx="264" cy="112" r="20" fill="url(#glow)" opacity=".8"/><circle cx="264" cy="112" r="11" fill="#fff6d8"/>
      <g class="sleigh" fill="#ffe2a0"><path d="M0 0q2 9 12 9h12q6 0 7-8l-5 1q-1 3-5 3H9Q5 5 4-1zM12-1q4-8 9 0l1 4H11z"/><path d="M31 3q9 2 15-2" fill="none" stroke="#ffe2a0"/>${[46, 60].map(x => `<path d="M${x} 0q6-3 9 0l3-6 1 0-1 7-2 7h-1l-1-6h-4l-3 6h-1z"/><path fill="none" stroke="#ffe2a0" d="M${x + 12}-6l-2-5M${x + 13}-6l4-4"/>`).join('')}</g>
      <path fill="#dfe8f7" d="M180 172q20-16 40-6t38-4 44 6v30H180z"/><path fill="#26406b" d="M200 170l7-20 7 20zM274 168l8-24 8 24z"/><path fill="#fff" d="M203 161l4-11 4 11zM278 156l4-12 4 12z"/>
      <g class="snow" fill="#fff">${times(16, i => `<circle style="--x:${186 + (i * 37) % 110}px;--d:${-i * .7}s;--t:${5 + i % 4}s" r="${1.200 + (i % 3) * .5}"/>`)}</g></g>
    <path stroke="#7a4a30" stroke-width="6" d="M240 82v104M188 134h104"/>
    <path fill="#b0584a" d="M78 186L170 78v190H78z"/><g stroke="#8d3f34" stroke-width="1.500">${times(9, i => `<path d="M${Math.max(78, 160 - i * 18)} ${88 + i * 20}H170"/>`)}</g>
    <path fill="url(#xr)" d="M0 0h226L-30 300V0zM480 0H254l256 300V0z"/><g stroke="#38190f" stroke-width="2" stroke-opacity=".7">${times(5, i => `<path d="M${190 - i * 40} 0L-30 ${256 - i * 48}M${290 + i * 40} 0l${220 - i * 40} ${256 - i * 48}"/>`)}</g>
    <path fill="none" stroke="#8f5a38" stroke-width="15" stroke-linejoin="round" d="M-24 306L240-6l264 312"/>
    ${pine([...L, ...R])}${bulbs([...L, ...R].filter((_, i) => i % 2))}${[3, 7, 11].map(i => berries(...L[i]) + berries(...R[i])).join('')}
    <g id="flagline"><path fill="none" stroke="#e6cc93" stroke-width="1.500" d="M168 214q68 26 130 0"/><path fill="#c22f37" d="M172 209q62 22 122 0v27q-60 22-122 0z"/><path fill="none" stroke="#ffe2a0" stroke-width="1.400" d="M175 214q58 20 116 0M175 232q58 20 116 0"/><path id="bp" fill="none" d="M176 233q57 20 114 0"/><text fill="#fff6df" font-family="Site Serif,Songti SC,serif" font-weight="600" font-size="17" text-anchor="middle" letter-spacing="3"><textPath href="#bp" startOffset="51%">{{banner}}</textPath></text></g>
    <path fill="#5f3320" d="M0 356h480v14H0z"/><path fill="#9c6543" d="M0 370h480v110H0z"/><g stroke="#754428" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
    <path fill="url(#xb)" d="M64 272h120v102H64z"/><g stroke="#5f241c" stroke-opacity=".6" stroke-width="1.500">${times(5, i => `<path d="M64 ${290 + i * 17}h120"/>`)}${times(6, i => times(4, k => `<path d="M${80 + k * 30 + (i % 2) * 15} ${273 + i * 17}v17"/>`))}</g>
    <path fill="#1c0d10" d="M88 374v-44a36 34 0 0 1 72 0v44z"/><circle class="tw" cx="124" cy="352" r="66" fill="url(#xf)"/>
    <g><path class="flame" fill="#f2622e" d="M104 370q-14-20 4-38 0 10 6 12 0-20 14-34 0 16 10 24 4-4 4-10 14 20 2 46z"/><path class="flame" fill="#ffae3d" d="M110 370q-8-14 4-25 1 8 5 8 0-12 7-20 2 10 8 15 8 12 2 22z"/><path class="flame" fill="#fff0b0" d="M117 370q-4-8 3-14 3 5 4-2 8 8 4 16z"/></g><path fill="#5a3020" d="M94 366h60v7H94z"/><circle cx="95" cy="369" r="5" fill="#8a5639"/><circle cx="153" cy="369" r="5" fill="#8a5639"/>
    <path fill="#c9b8a8" d="M56 372h136v10H56z"/><path fill="#7a4a30" d="M52 260h144v13H52z"/><path fill="#a86d45" d="M52 260h144v4H52z"/>
    ${pine(line(15, k => [60 + k * 128, 268 + Math.sin(k * Math.PI * 3) ** 2 * 9]), 10, 2)}${bulbs(line(7, k => [66 + k * 116, 274]), 2.400)}${stocking(66, 274, '#c22f37')}${stocking(158, 274, '#2f7d4f')}
    <g class="clock" transform="translate(124 226) scale(.72)"><circle r="30" fill="url(#foil)"/><circle r="25" fill="#fffaf0"/><g stroke="#6b4a2c" stroke-width="2">${times(12, i => `<path transform="rotate(${i * 30})" d="M0-22v4"/>`)}</g><path id="hh" stroke="#3b302d" stroke-width="3.500" stroke-linecap="round" d="M0 3v-15"/><path id="mm" stroke="#3b302d" stroke-width="2.500" stroke-linecap="round" d="M0 4v-22"/><circle r="2.500" fill="#b04a5c"/></g>
    ${[72, 176].map(x => `<path fill="#fffaf0" d="M${x - 4} 242h8v19h-8z"/>${fire(x, 228, .7)}`).join('')}
    <ellipse cx="250" cy="432" rx="176" ry="34" fill="#a8202a"/><ellipse cx="250" cy="432" rx="158" ry="28" fill="none" stroke="#ffe2a0" stroke-width="3" stroke-dasharray="8 6"/><ellipse cx="128" cy="400" rx="96" ry="22" fill="#ffb35c" opacity=".2"/>
    <ellipse cx="326" cy="418" rx="84" ry="10" fill="#2a0d0d" opacity=".35"/><path fill="#6b3f2c" d="M317 384h18v24h-18z"/><path fill="#c22f37" d="M296 398h60l-8 24h-44z"/><path fill="url(#round)" d="M296 398h60l-8 24h-44z"/><path fill="#ffe2a0" d="M294 396h64v6h-64z"/>
    ${tree(326)}<circle cx="326" cy="164" r="34" fill="url(#glow)"/>${star(326, 162, 20, '#c98a2b')}${star(326, 161, 17, '#ffe08a')}
    ${present(238, 412, 42, 34, '#2f6f9a', '#fff3cf')}${present(268, 422, 32, 23, '#e6b7c0', '#a8202a')}${present(366, 420, 46, 38, '#d9b26a', '#a8202a')}${present(350, 427, 28, 20, '#3f8f5c', '#fff3cf')}
    <g transform="translate(210 408)"><ellipse cy="-14" rx="17" ry="18" fill="#a8744a"/><circle cx="-13" cy="-46" r="6.500" fill="#a8744a"/><circle cx="13" cy="-46" r="6.500" fill="#a8744a"/><circle cx="-13" cy="-46" r="3.200" fill="#dba97a"/><circle cx="13" cy="-46" r="3.200" fill="#dba97a"/><circle cy="-36" r="16" fill="#b98154"/><ellipse cy="-31" rx="7.500" ry="6" fill="#e8c39a"/><circle cx="-6" cy="-39" r="1.900" fill="#2a1a14"/><circle cx="6" cy="-39" r="1.900" fill="#2a1a14"/><ellipse cy="-33.500" rx="2.600" ry="1.900" fill="#2a1a14"/><path fill="#c22f37" d="M-14-24q14 9 28 0v6q-14 8-28 0zM5-19l9 15-7 2-6-14z"/><ellipse cx="-17" cy="-14" rx="6" ry="10" transform="rotate(24 -17 -14)" fill="#b98154"/><ellipse cx="17" cy="-14" rx="6" ry="10" transform="rotate(-24 17 -14)" fill="#b98154"/><ellipse cx="-10" cy="1" rx="8" ry="6" fill="#b98154"/><ellipse cx="10" cy="1" rx="8" ry="6" fill="#b98154"/></g>`;
};

// 门上的半个花环，两扇门合起来是一整个
const halfWreath = () => { const p = line(17, k => { const a = Math.PI * (.5 + k); return [200 + Math.cos(a) * 78, 252 + Math.sin(a) * 78]; }); return pine(p, 24, 3.4) + bulbs(p.filter((_, i) => i % 3 === 1), 4.200) + [2, 6, 10, 14].map(i => berries(p[i][0], p[i][1], 1.400)).join('') + bow(200, 330, 1.500); };
// 门框上的松枝，按门的实际宽度画
const garlandFor = w => {
  const half = w / 2 - 30, swag = (x0, x1) => line(Math.round(half / 10), k => [x0 + (x1 - x0) * k, 12 + Math.sin(k * Math.PI) * 17]), side = x => line(9, k => [x + Math.sin(k * 7) * 3, 14 + k * 84]);
  const a = swag(8, half), b = swag(w - 8, w - half), c = side(7), d = side(w - 7);
  return `<svg width="${w}" height="130" viewBox="0 0 ${w} 130">${pine([...c, ...d, ...a, ...b], 13)}${bulbs([...a, ...b, ...c, ...d].filter((_, i) => i % 3 === 1))}${[a, b].map(s => berries(...s[Math.round(s.length * .35)]) + berries(...s[Math.round(s.length * .7)])).join('')}${bow(12, 16, .95)}${bow(w - 12, 16, .95)}</svg>`;
};

const SKINS = {
  normal: {},
  christmas: {
    from: '12-20', to: '12-26',
    scenes: { attic: 'christmasAttic' },
    banner: md => md === '12-24' ? '平安夜快乐' : '圣诞快乐',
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
