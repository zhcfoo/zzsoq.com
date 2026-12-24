/* 圣诞彩蛋：在顶楼一直点壁炉，圣诞老人会从烟囱下来送礼物。
   只在圣诞皮肤里有（场景里要有 id="hearth" 的壁炉）。礼物的样子在 GIFTS 里。 */

// ---------- 圣诞老人，原点在两脚中间 ----------
const santaArt = () => `
  <g class="sack"><path fill="#9a6a3c" d="M-26-20C-62-14-66-62-46-80C-40-86-30-84-26-76z"/><path fill="url(#round)" d="M-26-20C-62-14-66-62-46-80C-40-86-30-84-26-76z"/><path fill="#7a4f2a" d="M-50-82q10-8 22 2l-4 7q-8-6-16-2z"/><path fill="none" stroke="#7a4f2a" stroke-width="1.500" stroke-dasharray="3 3" d="M-52-34q12 6 22 4"/></g>
  <path fill="#a61524" d="M-19-28h16v18h-16zM3-28h16v18H3z"/><path fill="#fffaf3" d="M-22-14h21v7h-21zM1-14h21v7H1z"/><path fill="#2a1f24" d="M-21-8h19V1h-25q-1-7 6-9zM21-8H2V1h25q1-7-6-9z"/><path fill="#fff" opacity=".18" d="M-19-6h6v4h-8zM13-6h6l2 4h-8z"/>
  <path fill="url(#xr1)" d="M-31-25C-36-52-28-77-13-83H13C28-77 36-52 31-25Q0-14-31-25z"/><path fill="url(#round)" d="M-31-25C-36-52-28-77-13-83H13C28-77 36-52 31-25Q0-14-31-25z"/>
  <path fill="#fffaf3" d="M-5-80H5l1 60q-6 2-12 0z"/><path fill="#fffaf3" d="M-33-29Q0-17 33-29q4 9-1 11Q0-7-32-18q-5-2-1-11z"/><path fill="#2a1f24" d="M-33-49Q0-38 33-49l1 10Q0-28-34-39z"/><rect x="-9" y="-45.500" width="18" height="13" rx="2" fill="url(#foil)"/><rect x="-5" y="-42" width="10" height="6" fill="#2a1f24"/>
  <g class="arm l"><path fill="none" stroke="#c8202f" stroke-width="15" stroke-linecap="round" d="M-25-68Q-38-60-34-48"/><path fill="none" stroke="#fffaf3" stroke-width="16" d="M-35.500-51l1.500 5"/><circle cx="-33" cy="-41" r="7.500" fill="#2f7f52"/></g>
  <g class="arm r"><path fill="none" stroke="#d3262f" stroke-width="15" stroke-linecap="round" d="M25-68Q40-62 42-49"/><path fill="none" stroke="#fffaf3" stroke-width="16" d="M41.500-52l.8 5"/><circle cx="43" cy="-41" r="7.500" fill="#2f7f52"/><circle cx="37.500" cy="-43" r="3.400" fill="#2f7f52"/></g>
  <path fill="#f7cba9" d="M-17-103a17 16 0 0 1 34 0v8h-34z"/><circle cx="-10" cy="-95" r="4" fill="#ef8f86" opacity=".7"/><circle cx="10" cy="-95" r="4" fill="#ef8f86" opacity=".7"/>
  <path fill="#fffaf3" d="M-19-101C-26-80-16-62 0-57C16-62 26-80 19-101C15-91 9-90 0-90S-15-91-19-101z"/><path fill="#e4dcd6" d="M-12-78q5 9 12 15 7-6 12-15-3 14-12 19-9-5-12-19z"/><path fill="#b5404a" d="M-4.500-85q4.500 5 9 0-1 5-4.500 5t-4.500-5z"/><path fill="#fff" d="M0-91C-5-95-13-92-17-86C-10-82-3-85 0-88C3-85 10-82 17-86C13-92 5-95 0-91z"/>
  <circle cy="-95" r="3.600" fill="#ee9a86"/><g class="eyes"><circle cx="-6.500" cy="-101" r="1.900" fill="#2a1a14"/><circle cx="6.500" cy="-101" r="1.900" fill="#2a1a14"/></g><path fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" d="M-10.500-106q4-2.500 7 0M3.500-106q3-2.500 7 0"/>
  <path fill="url(#xr1)" d="M-18-108C-15-128-1-138 14-134C28-130 33-117 31-107C25-112 20-114 17-108z"/><path fill="#8e1420" opacity=".5" d="M14-134c8 6 10 16 5 24 4-3 8-1 12 3 2-10-3-23-17-27z"/><circle cx="31" cy="-104" r="6.500" fill="#fffaf3"/><rect x="-21" y="-114" width="42" height="11" rx="5.500" fill="#fffaf3"/>`;

// ---------- 礼物一：粉色礼盒和礼袋 ----------
const parisArt = `
  <path fill="#f3a7c3" d="M0 0h200v140H0z"/><path fill="#f8c4d6" d="M0 0h200L120 60 0 90z" opacity=".6"/>
  <g fill="none" stroke="#c0457a" stroke-width="1.100" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 96L33 22l13 74M24 74h18M27 56h12M20 96q13-18 26 0M29 40h8M33 22v-9"/><path d="M27 56l12 18M39 56L27 74M24 74l20 20M42 74L22 94" stroke-width=".7"/>
    <path d="M58 60a17 17 0 0 1 34 0M58 60h34M61 60v18M89 60v18M75 43v-10M72 37h6M66 60v18M72 60v18M78 60v18M84 60v18M56 78h38"/><path d="M63 50q5-6 12-6M69 58q0-10 6-14M81 58q0-10-6-14" stroke-width=".7"/>
    ${[[14, 14], [112, 12], [186, 22], [150, 8]].map(([x, y]) => times(9, i => { const a = i * .698; return `<path stroke-width=".8" d="M${(x + Math.cos(a) * 3).toFixed(1)} ${(y + Math.sin(a) * 3).toFixed(1)}L${(x + Math.cos(a) * 8).toFixed(1)} ${(y + Math.sin(a) * 8).toFixed(1)}"/>`; })).join('')}
  </g>
  <g transform="rotate(11 120 90)">
    <path fill="#e58bb0" d="M72 62l14-24h92l14 24z"/><path fill="none" stroke="#b83a6e" stroke-width=".7" d="${times(6, i => `M${84 - i * 2} ${42 + i * 4}h${96 + i * 4}`)}"/><path fill="#fbd9e4" stroke="#c0457a" d="M70 62h124v74H70z"/>
    ${times(5, i => `<g transform="translate(${90 + i * 19} 44)"><path fill="#fbd9e4" stroke="#b83a6e" d="M0 14V6a5.500 5.500 0 0 1 11 0v8z"/><path fill="#ffe3a3" stroke="#d9a441" stroke-width=".8" d="M2.500 13V7a3 3 0 0 1 6 0v6z"/></g>`)}
    <path fill="#c0457a" d="M68 60h128v4H68zM70 88h124v3H70z"/>${times(8, i => `<path fill="#ffe3a3" stroke="#b83a6e" stroke-width=".8" d="M${76 + i * 14.600} 68h8v18h-8z"/><path stroke="#b83a6e" stroke-width=".7" d="M${80 + i * 14.600} 68v18M${74 + i * 14.600} 82h12M${75 + i * 14.600} 82v5M${78 + i * 14.600} 82v5M${82 + i * 14.600} 82v5M${85 + i * 14.600} 82v5"/>`)}
    ${times(5, i => `<path fill="#8f1c44" d="M${76 + i * 24} 106a9 9 0 0 1 18 0z"/><path fill="none" stroke="#f8c4d6" stroke-width=".7" d="M${85 + i * 24} 97v9M${80 + i * 24} 99l-1 7M${90 + i * 24} 99l1 7"/><path fill="#ffe9bd" stroke="#b83a6e" stroke-width=".9" d="M${78 + i * 24} 106h14v28h-14z"/>`)}</g>
  <g fill="none" stroke="#dba63c" stroke-width="2" stroke-linecap="round"><circle cx="20" cy="112" r="8"/><circle cx="20" cy="112" r="3.500"/><path d="M28 112h34M54 112v8M60 112v6"/><path d="M12 112q-8 8-4 18M8 130l-3 9M8 130v9M8 130l3 9" stroke-width="1.500"/><path d="M48 34V18a9 9 0 0 1 18 0v16zM51 34V14M57 34V9M63 34V14M46 34h22M57 9V4" stroke-width="1.300"/></g>
  ${[[106, 26], [178, 40], [96, 104], [44, 70], [190, 118], [140, 24]].map(([x, y]) => star(x, y, 3.500, '#e5b34a')).join('')}`;
const brand = (x, y, size) => `<text x="${x}" y="${y}" font-family="Cormorant Garamond,Georgia,serif" font-weight="500" font-size="${size}" letter-spacing="${size * .07}" text-anchor="middle" fill="#ffe9ae" stroke="#8c4a1e" stroke-width="${size * .06}" paint-order="stroke">LANCÔME</text>`;
// 立体的盒子：同一个俯视角度，各自绕竖轴转一点，每个面都由投影算出来
const solid = (cx, cy, yaw, W, H, D) => {
  const a = yaw * Math.PI / 180, p = 14 * Math.PI / 180;
  const P = (X, Y, Z) => [cx + X * Math.cos(a) + Z * Math.sin(a), cy - Y * Math.cos(p) + (Z * Math.cos(a) - X * Math.sin(a)) * Math.sin(p)];
  const face = (o, u, v, w, h) => `matrix(${[(u[0] - o[0]) / w, (u[1] - o[1]) / w, (v[0] - o[0]) / h, (v[1] - o[1]) / h, o[0], o[1]].map(n => n.toFixed(4)).join(' ')})`;
  const x = W / 2, z = D / 2;
  return {
    front: face(P(-x, H, z), P(x, H, z), P(-x, 0, z), W, H), back: face(P(-x, H, -z), P(x, H, -z), P(-x, 0, -z), W, H),
    left: face(P(-x, H, -z), P(-x, H, z), P(-x, 0, -z), D, H), right: face(P(x, H, z), P(x, H, -z), P(x, 0, z), D, H),
    top: face(P(-x, H, -z), P(x, H, -z), P(-x, H, z), W, D),
    foot: grow => [P(-x - grow, 0, z + grow), P(x + grow, 0, z + grow), P(x + grow, 0, -z - grow), P(-x - grow, 0, -z - grow)].map(q => q.map(n1).join(' ')).join('L'),
  };
};
const giftBox = () => {
  const B = { W: 178, H: 116, D: 62 }, b = solid(116, 250, 20, B.W, B.H, B.D), G = { W: 118, H: 172, D: 58 }, g = solid(226, 226, -28, G.W, G.H, G.D);
  const art = (w, h, crop) => `<svg width="${w}" height="${h}" viewBox="${crop}" preserveAspectRatio="xMidYMid slice"><use href="#gp" width="200" height="140"/></svg>`;
  return `<svg viewBox="0 0 320 290" aria-hidden="true"><defs><symbol id="gp" viewBox="0 0 200 140">${parisArt}</symbol></defs>
  <path fill="#000" opacity=".2" d="M${g.foot(9)}z"/><path fill="#000" opacity=".2" d="M${g.foot(3)}z"/>
  <g transform="${g.top}"><path fill="#7d2f52" d="M0 0h${G.W}v${G.D}H0z"/></g>
  <g transform="${g.back}"><path fill="#c4678f" d="M2 0h${G.W - 4}v30H2z"/><path fill="none" stroke="#5e0f28" stroke-width="7" d="M34 8C34-34 84-34 84 8"/><path fill="#5e0f28" d="M29 6h10v9H29zM79 6h10v9H79z"/></g>
  <g transform="${g.right}"><path fill="#cf7ba0" d="M0 0h${G.D}v${G.H}H0z"/><path fill="#b8608a" d="M${G.D / 2} 0h${G.D / 2}v${G.H}H${G.D / 2}z"/><path fill="#a94f7b" d="M0 ${G.H}L${G.D / 2} ${G.H - 30}L${G.D} ${G.H}z" opacity=".55"/><path stroke="#f0b6cd" stroke-width="1" d="M${G.D / 2} 0v${G.H - 30}" opacity=".6"/></g>
  <g transform="${g.front}">${art(G.W, G.H, '66 0 96 140')}<path fill="none" stroke="#fbd9e4" stroke-width="1.600" d="M.8.8h${G.W - 1.600}v${G.H - 1.600}H.8z"/>${brand(G.W / 2, 64, 17)}
    <path fill="none" stroke="#000" stroke-opacity=".16" stroke-width="9" d="M37 11C33 66 44 101 62 101S91 66 87 11"/><path fill="none" stroke="#7a1636" stroke-width="8.500" d="M34 6C30 62 41 97 59 97S88 62 84 6"/><path fill="none" stroke="#b23a62" stroke-width="2" d="M32 8C28 60 38 94 58 94.500"/><path fill="#5e0f28" d="M28 2h12v9H28zM78 2h12v9H78z"/></g>
  <path fill="#000" opacity=".2" d="M${b.foot(9)}z"/><path fill="#000" opacity=".22" d="M${b.foot(3)}z"/>
  <g transform="${b.left}"><path fill="#c96a93" d="M0 0h${B.D}v${B.H}H0z"/><path fill="#a84673" opacity=".35" d="M0 0h${B.D}v${B.H}H0z"/><path fill="#e08fb1" d="M${B.D - 5} 0h5v${B.H}h-5z"/><path stroke="#8f3a60" stroke-width="1" d="M${B.D - 5} 0v${B.H}"/></g>
  <g transform="${b.top}"><path fill="#f7c6d8" d="M0 0h${B.W}v${B.D}H0z"/><path fill="#fff" opacity=".28" d="M0 0h${B.W * .7}L${B.W * .4} ${B.D}H0z"/><path stroke="#dc93b2" stroke-width="1.200" d="M0 ${B.D - 5}h${B.W}"/></g>
  <g transform="${b.front}">${art(B.W, B.H, '0 0 200 140')}<path fill="none" stroke="#fbd9e4" stroke-width="1.600" d="M.8.8h${B.W - 1.600}v${B.H - 1.600}H.8z"/>${brand(B.W / 2, 69, 28)}<path fill="#fff" opacity=".13" d="M0 0h${B.W * .62}L${B.W * .2} ${B.H}H0z"/></g></svg>`;
};

// ---------- 礼物二：红玫瑰苹果花束 ----------
const bigRose = (x, y, r, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${r / 20})"><circle r="20" fill="#7d0d1b"/><path fill="#b01526" d="M-19-6C-16-20 2-24 12-16C20-10 21 2 16 9C10 2 0-8-19-6z"/><path fill="#c81c2e" d="M-18-3C-8-14 8-10 14 0C16 9 8 19-4 19C-15 18-21 8-18-3z"/><path fill="#a01222" d="M-13-2C-6-10 6-8 10 1C11 8 4 14-4 13C-11 11-15 5-13-2z"/><path fill="#d92b3b" d="M-9 0C-4-6 4-5 7 1C7 6 2 9-3 8C-7 7-10 4-9 0z"/><path fill="none" stroke="#7d0d1b" stroke-width="1.600" stroke-linecap="round" d="M-4 2q3-4 6 0t-4 3"/><path fill="none" stroke="#ff8a8f" stroke-opacity=".6" stroke-width="1.400" stroke-linecap="round" d="M-15-7Q-4-17 9-13M-15 6q4 9 12 10"/></g>`;
const apple = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 22})"><path fill="#c3161f" d="M0-15C-8-22-24-18-23 1C-22 17-10 24 0 20C10 24 22 17 23 1C24-18 8-22 0-15z"/><path fill="url(#ball)" d="M0-15C-8-22-24-18-23 1C-22 17-10 24 0 20C10 24 22 17 23 1C24-18 8-22 0-15z"/><path fill="#e8a04a" opacity=".35" d="M-8-14q8 6 16 0-2 12-8 14-6-2-8-14z"/><path fill="none" stroke="#5a3a20" stroke-width="2.600" stroke-linecap="round" d="M0-13q0-8 5-12"/></g>`;
const orange = (x, y, r, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${r / 16} ${r / 19})"><circle r="17" fill="#c9701c"/><circle r="14.500" fill="#f6c46a"/>${times(8, i => `<path fill="#e8912c" transform="rotate(${i * 45})" d="M0-2.500L-4.200-12.500Q0-14.500 4.200-12.500z"/>`)}</g>`;
const cotton = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 14})"><path fill="#7a5230" d="M-14 5l6 9 8-3 8 3 6-9z"/><circle cx="-7" cy="0" r="8.500" fill="#f3ede6"/><circle cx="7" cy="0" r="8.500" fill="#f3ede6"/><circle cy="-7" r="8.500" fill="#fff"/><circle cy="4" r="8" fill="#fffdf9"/></g>`;
const cone = (x, y, r, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${r / 16})"><ellipse rx="12" ry="16" fill="#6b4426"/>${times(5, k => times(4 - (k % 2), i => `<path fill="${(i + k) % 2 ? '#a87545' : '#8a5c33'}" d="M${(i - (3 - (k % 2)) / 2) * 7} ${-13 + k * 6}q5 1 4 7q-4 3-8 0q-1-6 4-7z"/>`))}</g>`;
const sprig = (x, y, l, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${fir(line(Math.max(4, Math.round(l / 6)), k => [k * l, 0]), 11, 3.200)}</g>`;
const nordic = (id, k) => `<pattern id="${id}" width="40" height="44" patternUnits="userSpaceOnUse" patternTransform="${k}"><path fill="#b3202c" d="M0 0h40v44H0z"/><path fill="#f7efe4" d="M0 2h40v2H0zM0 24h40v2H0z"/><path fill="#2f6b4c" d="M0 26h40v16H0z"/><path fill="#f7efe4" d="M12 21v-6h-2l-1-4 2-1-2-3h2l1 2 1-2h2l-2 3 1 2h9l2 2v7h-2v-5h-8v5zM31 21l3-5h-2l3-5 3 5h-2l3 5z"/><path fill="#f7efe4" d="M8 34l3-3 3 3-3 3zM19 34l3-3 3 3-3 3zM30 34l3-3 3 3-3 3zM0 41h40v1H0z"/></pattern>`;
const bouquetArt = () => `<svg viewBox="0 0 300 330" aria-hidden="true"><defs>${nordic('nd1', 'rotate(14)')}${nordic('nd2', 'rotate(-18)')}<linearGradient id="gw" x2="0" y2="1"><stop stop-color="#a81c2b"/><stop offset="1" stop-color="#6e0f1d"/></linearGradient><linearGradient id="gk" x2="1" y2="1"><stop stop-color="#d9b184"/><stop offset="1" stop-color="#a97b4a"/></linearGradient></defs>
  <ellipse cx="150" cy="316" rx="92" ry="11" fill="#000" opacity=".28"/>
  <path fill="url(#nd1)" d="M150 22l112 26 24 64-90 120z"/><path fill="none" stroke="#f7efe4" stroke-width="3" d="M150 22l112 26 24 64"/><path fill="url(#gw)" d="M12 84l58-46 70 24 20 160z"/><path fill="none" stroke="#d6545c" stroke-width="2" d="M12 84l58-46 70 24"/><path fill="url(#gk)" d="M84 40l66-24 72 40-70 170z"/><path fill="url(#gw)" d="M288 104l-34-28-96 40 10 110z"/>
  ${[[70, 78, 40, -120], [120, 52, 38, -95], [176, 48, 40, -80], [228, 74, 42, -50], [44, 112, 36, -165], [258, 108, 32, -20], [104, 150, 30, 160], [196, 152, 34, 30], [150, 176, 30, 80]].map(p => sprig(...p)).join('')}
  ${cone(150, 50, 15, 10)}${cone(238, 88, 14, 28)}${cotton(108, 66, 15)}${cotton(212, 104, 14)}${bigRose(70, 88, 20, 20)}${bigRose(196, 66, 20, -30)}${apple(112, 98, 27)}${bigRose(58, 126, 22, 80)}${bigRose(154, 92, 19, 140)}${apple(178, 126, 28)}${bigRose(232, 128, 19, 60)}
  ${orange(92, 130, 17, -20)}${orange(222, 154, 18, 24)}${cotton(118, 150, 17)}${cone(158, 152, 15, -20)}${bigRose(88, 160, 20, 200)}${bigRose(148, 180, 22, -10)}${bigRose(192, 176, 21, 100)}
  <g transform="rotate(19 176 78)"><path fill="#e9c796" d="M136 66q-9-9-13 0t5 17 10 1h72q8 0 8-9t-8-9z"/><path fill="none" stroke="#b98a52" stroke-width="1.200" d="M136 66q-9-9-13 0t5 17 10 1h72q8 0 8-9t-8-9z"/><circle cx="128" cy="75" r="4" fill="#a97b4a"/><text x="175" y="81" font-family="Great Vibes,cursive" font-size="17" text-anchor="middle" fill="#a3182a">Merry Christmas</text></g>
  <path fill="url(#gw)" d="M8 90Q36 178 132 244l14-30Q66 170 46 120z"/><path fill="url(#nd2)" d="M14 118Q48 196 138 246l4-26Q74 180 44 128z"/><path fill="url(#gw)" d="M290 110Q262 190 166 244l-12-28Q226 180 250 130z"/><path fill="url(#nd1)" d="M284 140Q246 204 162 246l-2-26Q220 194 246 150z"/><path fill="url(#gk)" d="M98 186Q122 214 146 246l10-2Q152 206 126 188z"/><path fill="#f7efe4" d="M206 192Q176 208 154 246l-8-2Q152 204 188 184z"/>
  <path fill="url(#gw)" d="M132 240h36l46 70q-64 18-128 0z"/><path fill="url(#nd2)" opacity=".9" d="M150 240h18l46 70q-24 8-52 9z"/><path fill="#fff" opacity=".1" d="M132 240h12l-30 76q-16-2-28-6z"/>
  <path fill="#8a1428" d="M150 240C120 204 66 214 72 238S122 256 150 242z"/><path fill="#8a1428" d="M150 240C180 204 234 214 228 238S178 256 150 242z"/><path fill="#b52a40" d="M150 240C130 220 92 218 90 234S128 248 150 241zM150 240C170 220 208 218 210 234S172 248 150 241z"/><path fill="#8a1428" d="M146 244C134 272 116 290 100 300l18 2 6 12C142 294 152 268 154 246zM154 244C166 272 184 290 200 300l-18 2-6 12C158 294 148 268 146 246z"/>
  <g fill="none" stroke="url(#foil)" stroke-width="4" stroke-linecap="round"><path d="M150 242C134 224 108 224 106 236S134 250 150 242C166 224 192 224 194 236S166 250 150 242M148 246Q142 276 126 296M152 246Q160 278 176 292"/></g><circle cx="150" cy="242" r="9" fill="#b52a40"/><circle cx="150" cy="242" r="9" fill="url(#ball)"/>
  <g fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round" opacity=".85">${[[116, 296, 6], [186, 300, 7], [152, 304, 5], [40, 150, 6], [262, 164, 6]].map(([x, y, r]) => times(3, i => `<path d="M${(x + Math.cos(i * 1.047) * r).toFixed(1)} ${(y + Math.sin(i * 1.047) * r).toFixed(1)}L${(x - Math.cos(i * 1.047) * r).toFixed(1)} ${(y - Math.sin(i * 1.047) * r).toFixed(1)}"/>`)).join('')}</g></svg>`;

const GIFTS = [giftBox, bouquetArt];

// ---------- 彩蛋的过程 ----------
const SANTA = (() => {
  const NEED = 7;                      // 点几下圣诞老人才下来
  const HX = 130, HY = 372;            // 壁炉口底部中点，场景坐标
  const $ = s => document.querySelector(s), view = () => $('#view');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  let n = 0, act = 0, cool = 0, got = false;

  const wait = ms => new Promise(r => setTimeout(r, ms));
  const put = (el, x, y, s = 1, r = 0) => el?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${(+s).toFixed(3)})`);
  const ease = { in: k => k * k, out: k => 1 - (1 - k) ** 3, both: k => k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, land: k => { const c = 1.9; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; } };
  // 一段补间；中途换楼层（act 变了）就停下
  const tween = (ms, f, e = 'both', id = act) => new Promise((ok, stop) => { const t0 = performance.now(); const go = t => { if (id !== act) return stop('left'); const k = Math.min(1, Math.max(0, (t - t0) / ms)); f(ease[e](k), k); k < 1 ? requestAnimationFrame(go) : ok(); }; requestAnimationFrame(go); });
  const pause = async (ms, id = act) => { await wait(ms); if (id !== act) throw 'left'; };

  const fire = v => { const f = $('#fire'); if (f) f.style.transform = `scale(${.35 + .65 * v},${v})`; const g = $('#fireglow'); if (g) g.style.opacity = v; $('#embers')?.style.setProperty('opacity', v < .06 ? 1 : 0); };
  // 冒一团烟灰或火星
  const puff = (kind, count) => {
    const box = $('#soot'); if (!box) return;
    for (let i = 0; i < count; i++) {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'), dark = kind === 'soot', a = Math.random() * 6.28, d = dark ? 14 + Math.random() * 34 : 26 + Math.random() * 40;
      c.setAttribute('r', dark ? 3 + Math.random() * 8 : 1.2 + Math.random() * 1.4); c.setAttribute('fill', dark ? ['#4b3f3f', '#6b5d5a', '#8a7b76'][i % 3] : ['#ffd76a', '#ff9a4a', '#fff0b8'][i % 3]); box.append(c);
      const x = HX + (Math.random() - .5) * 44, y = dark ? 316 + Math.random() * 50 : 350;
      c.animate([{ transform: `translate(${x}px,${y}px) scale(.4)`, opacity: dark ? .75 : 1 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + (dark ? Math.sin(a) * d * .5 - 8 : -Math.abs(Math.sin(a)) * d - 20)}px) scale(${dark ? 1.7 : .5})`, opacity: 0 }], { duration: dark ? 900 + Math.random() * 700 : 500 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => c.remove();
    }
  };
  const shake = px => $('#hearth')?.animate([{ transform: 'none' }, { transform: `translateX(${px}px)` }, { transform: `translateX(${-px}px)` }, { transform: `translateX(${px * .5}px)` }, { transform: 'none' }], { duration: 260 });

  // 火慢慢烧回来：点到一半停手时
  const relax = () => { clearTimeout(cool); cool = setTimeout(() => { if (n && n < NEED) { n = 0; fire(1); const f = $('#flue'); if (f) f.innerHTML = ''; } }, 9000); };

  const tap = () => {
    if (n >= NEED) return;
    n++; relax(); shake(.6 + n * .25); SOUND.knock(n);
    fire([1, .85, .66, .45, .22, 0, 0, 0][n]);
    puff(n < 4 ? 'spark' : 'soot', n < 4 ? 8 + n * 3 : 6 + n * 2);
    if (n === 5) { $('#flue').innerHTML = `<g id="inside">${santaArt()}</g>`; put($('#inside'), HX, HY - 54, .8); }   // 露出一双靴子
    if (n === 6) { const id = act; tween(900, (_, k) => put($('#inside'), HX + Math.sin(k * 26) * 3 * (1 - k), HY - 40 + Math.sin(k * 19) * 4, .8, Math.sin(k * 22) * 6 * (1 - k)), 'both', id).catch(() => { }); }
    if (n === NEED) { clearTimeout(cool); arrive().catch(e => { if (e !== 'left') throw e; }); }
  };

  const arrive = async () => {
    view().classList.add('busy-egg'); await pause(260);
    // 落进壁炉
    SOUND.land(); await tween(260, e => put($('#inside'), HX, HY - 40 + 40 * e, .8), 'in');
    puff('soot', 34); shake(4); await tween(240, (_, k) => put($('#inside'), HX, HY, .8 * (1 + .06 * Math.sin(k * 9) * (1 - k)), 0)); await pause(260);
    // 走出来，站到地毯上
    const s = $('#santa'); s.innerHTML = santaArt(); $('#flue').innerHTML = ''; put(s, HX, HY, .8);
    const to = [196, 426, 1.12]; SOUND.steps();
    await tween(1250, (e, k) => put(s, HX + (to[0] - HX) * e, HY + (to[1] - HY) * e - Math.abs(Math.sin(k * Math.PI * 4)) * 5, .8 + (to[2] - .8) * e, Math.sin(k * Math.PI * 4) * 4));
    s.classList.add('wave'); SOUND.hoho(); await pause(1350); s.classList.remove('wave');
    await give(); got = true;
  };

  // 送礼物：一份一份亮出来，最后放在一起
  const give = async () => {
    const box = document.createElement('div'); box.id = 'present';
    box.innerHTML = `<i class="rays"></i><p>Merry Christmas</p>${GIFTS.map((g, i) => `<div class="gift g${i + 1}">${g()}</div>`).join('')}<div class="glint">${times(18, i => `<b style="left:${(i * 53) % 96 + 2}%;top:${(i * 37) % 88 + 4}%;animation-delay:${-(i % 7) * .4}s"></b>`)}</div>`;
    view().append(box); const id = act; requestAnimationFrame(() => box.classList.add('in')); SOUND.gift(0);
    const next = ms => Promise.race([wait(ms), new Promise(r => box.addEventListener('click', r, { once: true }))]).then(() => { if (id !== act) throw 'left'; });
    await pause(250); box.classList.add('one'); await next(3200);
    box.classList.replace('one', 'two'); SOUND.gift(1); await next(3400);
    box.classList.replace('two', 'both'); SOUND.carol(); await pause(700);
    // 停在这里慢慢看，点一下收起
    box.classList.add('done'); await new Promise(r => box.addEventListener('click', r, { once: true })); if (id !== act) throw 'left';
    box.classList.remove('in'); leaveGifts(); await pause(500); box.remove(); await goHome();
  };
  const leaveGifts = () => { const g = $('#left'); if (g) g.innerHTML = `<g class="again"><svg x="132" y="370" width="68" height="62" viewBox="0 0 320 290">${giftBox().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><svg x="66" y="366" width="64" height="70" viewBox="0 0 300 330">${bouquetArt().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`; };

  // 圣诞老人从烟囱回去，火重新烧起来
  const goHome = async () => {
    const s = $('#santa'); s.classList.add('wave'); await pause(900); s.classList.remove('wave'); SOUND.steps();
    await tween(1100, (e, k) => put(s, 196 + (HX - 196) * e, 426 + (HY - 426) * e - Math.abs(Math.sin(k * Math.PI * 4)) * 5, 1.12 - .32 * e, Math.sin(k * Math.PI * 4) * -4));
    $('#flue').innerHTML = `<g id="inside">${santaArt()}</g>`; s.innerHTML = ''; put($('#inside'), HX, HY, .8); await pause(250);
    SOUND.whoosh(); puff('soot', 20); await tween(420, e => put($('#inside'), HX, HY - 190 * e, .8), 'in'); $('#flue').innerHTML = '';
    await pause(500); puff('spark', 16); SOUND.knock(1); await tween(900, e => fire(e), 'out'); n = 0; view().classList.remove('busy-egg');
  };

  return {
    // 每次画出一层楼时调用；离开这一层就全部停下
    enter() { act++; n = 0; clearTimeout(cool); view().classList.remove('busy-egg'); if (got) leaveGifts(); },
    click(e) {
      if (!e.target.closest('#view') || view().classList.contains('busy-egg')) return false;
      if (e.target.closest('#hearth')) { tap(); return true; }
      if (e.target.closest('.again')) { view().classList.add('busy-egg'); const id = ++act; again(id); return true; }
      return false;
    },
  };
  // 点留在地上的礼物，再看一次
  async function again(id) {
    const box = document.createElement('div'); box.id = 'present'; box.className = 'both done'; box.innerHTML = `<i class="rays"></i><p>Merry Christmas</p>${GIFTS.map((g, i) => `<div class="gift g${i + 1}">${g()}</div>`).join('')}`;
    view().append(box); requestAnimationFrame(() => box.classList.add('in')); SOUND.gift(1); await wait(300); await new Promise(r => box.addEventListener('click', r, { once: true })); if (id !== act) return; box.classList.remove('in'); await wait(450); box.remove(); view().classList.remove('busy-egg');
  }
})();
