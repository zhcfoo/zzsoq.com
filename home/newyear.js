/* 元旦皮肤：奶白 + 香槟金做底，红色点缀，横幅写中文「元旦快乐」；彩旗、星星、香槟塔、礼物、停在十二点的钟。
   红色不要铺满，也不要堆气球；英文 Happy New Year 不配中国红。
   不要蓝紫、粉色、折纸扇、放射条纹（看着像日本风格）；也不要灯笼、中国结、福字（那是春节的）。
   年份自动算：12 月用下一年，1 月用当年，以后每年都能接着用 */
const NY = {
  year: (d = new Date()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0),
  // 气球字：每个数字一笔画成，框是 40×60
  glyph: ['M20 9a12.500 21 0 0 1 0 42a12.500 21 0 0 1 0-42z', 'M11 17L22 9V51', 'M8 20C8 4 33 4 32 21C31 33 12 38 9 51H33', 'M9 14C18 4 33 9 31 20C30 28 22 29 18 29C26 29 34 33 32 43C30 54 14 54 8 45', 'M27 51V9L7 38H35', 'M31 9H12L10 28C20 22 33 27 32 39C31 53 14 54 8 45', 'M29 11C14 12 8 28 9 39C10 54 32 54 32 39C32 26 14 25 10 36', 'M8 10H33C24 22 18 36 17 51', 'M20 29C8 27 8 9 20 9S32 27 20 29C6 31 6 51 20 51S34 31 20 29z', 'M30 23C28 35 10 34 10 21C10 6 31 6 31 21C32 36 27 48 13 50'],
};
{
  // 配色：底子是奶白和香槟金，红色只点缀（横幅、蝴蝶结、一部分彩旗、钟的指针、一只礼物）
  const T = { text: '元旦快乐', font: 'Site Serif,serif', fs: 27, base: 236, sp: 9, ink: '#ffe9ad', band: ['#9c1220', '#d42c34', '#c01c26', '#d42c34', '#9c1220'], tail: '#8a0f1c', door: ['#dcc08c', '#fbf1db', '#f4e4c1', '#d8bb84'], pin: '#c99a4e', hand: '#c01c26', win: '#8a5639', rug: '#f1dcae', ring: '#c23038', ring2: '#c99a4e',
    cloth: '#fdf2da', fold: '#c9a566', top: '#fffaf0', trim: '#c23038', flags: ['#d42c34', '#f0c256', '#fffaf0'], bow: ['#e2393e', '#b3141f', '#7d0d17'], ball: '#fff6e6', bits: ['#f0c763', '#fffaf0', '#d9b877', '#d42c34', '#c99a4e'], box: [['#d42c34', '#f3cf82'], ['#fff3d6', '#d9a94a']], label: '#c01c26' };
  const P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(n1).join(' ');
  // 缎带蝴蝶结
  const bow = (x, y, k = 1) => { const [a, b, c] = T.bow, half = `<path fill="${b}" stroke="${c}" stroke-width="1" d="M-1 3C-7 18-14 30-23 44l11-2 5 10C-3 36 1 20 3 4z"/><path fill="${a}" stroke="${c}" stroke-width="1" d="M0 0C-10-20-36-27-40-9S-18 13 0 0z"/><path fill="${b}" d="M-6-1C-15-10-28-13-30-6S-16 5-6-1z"/>`; return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})">${half}<g transform="scale(-1 1)">${half}</g><rect x="-7" y="-8" width="14" height="15" rx="5.500" fill="${a}" stroke="${c}" stroke-width="1"/></g>`; };
  const balloonDigit = (d, x, y, k, i) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><g class="puff" style="--d:${-i * .55}s"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#7a3d10" stroke-width="16.500" d="${NY.glyph[d]}"/><path stroke="url(#ng)" stroke-width="13.500" d="${NY.glyph[d]}"/><path stroke="#b67a2c" stroke-opacity=".55" stroke-width="3.500" transform="translate(3 3.200)" d="${NY.glyph[d]}"/><path stroke="#fff8e2" stroke-width="2.600" stroke-dasharray="17 9 5 12" transform="translate(-3 -3)" d="${NY.glyph[d]}"/></g></g></g>`;
  // 烟花：一朵用一圈光丝加光点，靠 CSS 从小开到大
  const burst = (x, y, r, c, d, c2 = '#fff6d8') => `<g transform="translate(${x} ${y})"><g class="burst" style="--d:${d}s"><g fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round">${times(14, i => { const a = i * Math.PI / 7; return `<path d="M${P(r * .34, a)}L${P(r * .86, a)}"/>`; })}</g><g fill="${c2}">${times(14, i => `<circle cx="${n1(Math.cos(i * Math.PI / 7) * r)}" cy="${n1(Math.sin(i * Math.PI / 7) * r)}" r="1.500"/>`)}</g></g></g>`;
  const coupe = (x, y, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path fill="#fff" opacity=".4" d="M-9-22h18q0 10-7.500 11.500v8.500l5 2h-13l5-2v-8.500Q-9-12-9-22z"/><path fill="#f3b93f" d="M-8-18.500h16q-1 6.500-8 7t-8-7z"/><ellipse cy="-18.500" rx="8" ry="1.500" fill="#ffe08e"/><path fill="none" stroke="#fff" stroke-width="1" d="M-9-22h18q0 10-7.500 11.500v8.500l5 2h-13l5-2v-8.500Q-9-12-9-22z"/></g>`;

  SCENES.newyearAttic = () => {
    const y = String(NY.year()), L = line(9, k => [214 - k * 196, 36 + k * 232]), R = L.map(([x, v]) => [480 - x, v]);
    const chain = s => line(30, k => { const q = k * 8, i = Math.min(7, Math.floor(q)), f = q - i, a = s[i], b = s[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(f * Math.PI) * 9]; });
    // 沿着房梁的彩旗：红、金、奶白三种小三角
    const flags = s => { const p = chain(s), at = k => p[Math.min(p.length - 1, Math.round(k))]; return `<g>${times(12, i => { const a = at(1 + i * 2.35), b = at(2.7 + i * 2.35), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return `<path fill="${T.flags[i % 3]}" stroke="#7a4a14" stroke-opacity=".25" stroke-width=".8" d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}L${n1(mx)} ${n1(my + 30)}z"/>`; })}</g><path fill="none" stroke="#fff3dc" stroke-width="2.200" d="M${p.map(q => q.map(n1).join(' ')).join('L')}"/>` + lamps(p.filter((_, i) => i % 5 === 1), 2.500); };
    const tower = [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1], [1, 2]].map(([a, b]) => coupe(348 + a * 17.500, 352 - b * 22)).join('');
    const clock = `<g transform="translate(76 226) scale(.78)"><ellipse cx="33" cy="206" rx="44" ry="6" fill="#3a160f" opacity=".35"/>
      <path fill="#4f2016" d="M2 194h62v12H2zM6 176h54v20H6z"/><path fill="#7d3a26" d="M10 72h46v106H10z"/><path fill="url(#round)" d="M10 72h46v106H10z"/><path fill="#33120d" d="M17 84h32v82H17z"/><path fill="#451b13" d="M20 87h26v76H20z"/>
      <g class="pend"><path stroke="#e6bf72" stroke-width="2.400" d="M33 78v62"/><circle cx="33" cy="146" r="10" fill="url(#foil)"/><circle cx="33" cy="146" r="10" fill="url(#ball)"/></g><path fill="#fff" opacity=".12" d="M20 87h9l-9 40zM46 120v43H34z"/><path fill="none" stroke="url(#foil)" stroke-width="2" d="M17 84h32v82H17z"/>
      <path fill="#66291b" d="M2 14Q4-8 33-14 62-8 64 14v56H2z"/><path fill="url(#round)" d="M2 14Q4-8 33-14 62-8 64 14v56H2z"/><path fill="none" stroke="url(#foil)" stroke-width="2.200" d="M6 16Q8-4 33-10 58-4 60 16v50H6z"/><circle cx="33" cy="-18" r="5" fill="url(#foil)"/><path fill="#4f2016" d="M-2 68h70v7H-2z"/><path fill="url(#foil)" d="M-2 68h70v2H-2z"/>
      <g class="clock" transform="translate(33 36) scale(.86)"><circle r="30" fill="url(#foil)"/><circle r="25.500" fill="#fffaf0"/><g stroke="#6b2a1c" stroke-width="2.200">${times(12, i => `<path transform="rotate(${i * 30})" d="M0-22.500v${i % 3 ? 3.500 : 6}"/>`)}</g><path id="hh" stroke="#3b1a14" stroke-width="3.800" stroke-linecap="round" d="M0 3v-15"/><path id="mm" stroke="#3b1a14" stroke-width="2.600" stroke-linecap="round" d="M0 4v-21"/><circle r="2.800" fill="#c8161f"/></g>
      <path fill="url(#foil)" d="M6 180h54v3H6z"/></g>`;
    const bits = T.bits;
    return `
    <defs>
      <linearGradient id="aw" x2="0" y2="1"><stop stop-color="#e9c08c"/><stop offset="1" stop-color="#cf9560"/></linearGradient>
      <linearGradient id="ar" x2="0" y2="1"><stop stop-color="#6b3f2c"/><stop offset="1" stop-color="#8a5639"/></linearGradient>
      <linearGradient id="nn" x2="0" y2="1"><stop stop-color="#141c48"/><stop offset=".7" stop-color="#36406f"/><stop offset="1" stop-color="#b5714e"/></linearGradient>
      <linearGradient id="ng" x2=".5" y2="1"><stop stop-color="#fff0c4"/><stop offset=".3" stop-color="#f4c869"/><stop offset=".62" stop-color="#d99b35"/><stop offset="1" stop-color="#f6d380"/></linearGradient>
      <linearGradient id="nr">${T.band.map((c, i) => `<stop offset="${[0, .22, .5, .78, 1][i]}" stop-color="${c}"/>`).join('')}</linearGradient>
      <radialGradient id="nl" cx=".5" cy=".28" r=".75"><stop stop-color="#ffe6ae" stop-opacity=".6"/><stop offset="1" stop-color="#ffe2a6" stop-opacity="0"/></radialGradient>
      <clipPath id="nc"><circle cx="240" cy="136" r="56"/></clipPath>
    </defs>
    <path fill="url(#aw)" d="M0 0h480v370H0z"/><g stroke="#b07a4c" stroke-opacity=".55" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g><path fill="url(#nl)" d="M0 0h480v370H0z"/>
    <g id="sky"><circle cx="240" cy="136" r="65" fill="${T.win}"/><circle cx="240" cy="136" r="60" fill="none" stroke="url(#foil)" stroke-width="2.500"/>
    <g clip-path="url(#nc)"><path fill="url(#nn)" d="M180 76h120v120H180z"/><g fill="#fff">${times(14, i => `<circle class="${i % 3 ? '' : 'tw'}" style="--d:${-i * .5}s" cx="${188 + (i * 47) % 106}" cy="${84 + (i * 29) % 52}" r="${.7 + (i % 3) * .3}"/>`)}</g>
      ${burst(214, 112, 21, '#ffd37a', 0)}${burst(264, 104, 25, '#fff1c4', -1.300)}${burst(240, 128, 17, '#ffb347', -2.400)}${burst(284, 132, 14, '#ffe9ae', -3.200)}${burst(196, 138, 13, '#ffd37a', -3.900)}
      <path fill="#262c55" d="M180 172h10v-14h9v8h8v-20h11v14h7v-9h9v21h6v-30l5-9 5 9v30h7v-17h10v10h7v-24h10v18h8v-8h9v50H180z"/><path fill="#171b3c" d="M180 184h13v-9h12v13h9v-16h13v11h12v-7h10v13h12v-19h11v12h9v-7h12v28H180z"/>
      <g fill="#ffd98c">${times(26, i => `<path opacity="${.55 + (i % 4) * .15}" d="M${184 + (i * 23) % 112} ${163 + (i * 11) % 24}h2v2.500h-2z"/>`)}</g></g>
    <path stroke="${T.win}" stroke-width="5" d="M240 80v112M184 136h112"/><path fill="#fff" opacity=".1" d="M200 98l40-18-46 78q-8-34 6-60z"/></g>
    <path fill="url(#ar)" d="M0 0h226L-30 300V0zM480 0H254l256 300V0z"/><g stroke="#4f2c1e" stroke-width="2" stroke-opacity=".7">${times(5, i => `<path d="M${190 - i * 40} 0L-30 ${256 - i * 48}M${290 + i * 40} 0l${220 - i * 40} ${256 - i * 48}"/>`)}</g>
    <path fill="none" stroke="#a86d45" stroke-width="15" stroke-linejoin="round" d="M-24 306L240-6l264 312"/>
    ${flags(L)}${flags(R)}${star(240, 37, 25, '#a8701f')}${star(240, 35, 22, '#f3c75c')}${star(240, 35, 12, '#ffe9ae')}<circle class="tw" cx="240" cy="35" r="34" fill="url(#glow)" opacity=".7"/>

    {{board:240,302}}<path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
    <ellipse cx="240" cy="434" rx="186" ry="37" fill="${T.rug}"/><ellipse cx="240" cy="434" rx="168" ry="31" fill="none" stroke="${T.ring}" stroke-width="3.500"/><ellipse cx="240" cy="434" rx="156" ry="27" fill="none" stroke="${T.ring2}" stroke-width="1.500"/>${[[128, 440], [168, 455], [312, 455], [352, 440]].map(([x, v]) => star(x, v, 7, T.ring2)).join('')}
    <g class="xbanner"><path fill="${T.tail}" d="M138 214l-26 6 13 18-12 18 32-4zM342 214l26 6-13 18 12 18-32-4z"/><path fill="url(#nr)" d="M128 207q112 24 224 0v42q-112 24-224 0z"/><path fill="none" stroke="url(#foil)" stroke-width="2.400" d="M129 212q111 24 222 0M129 244q111 24 222 0"/><path id="bp" fill="none" d="M120 ${T.base}q120 26 240 0"/><text fill="${T.ink}" font-family="${T.font}" font-weight="${T.sp ? 600 : 400}" letter-spacing="${T.sp}" font-size="${T.fs}" text-anchor="middle"><textPath href="#bp" startOffset="50%">{{banner}}</textPath></text></g>
    ${clock}
    <ellipse cx="370" cy="414" rx="62" ry="8" fill="#4a1a14" opacity=".4"/><path fill="${T.cloth}" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="url(#round)" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="none" stroke="${T.fold}" stroke-opacity=".55" stroke-width="2" d="M334 357l-7 56M356 359l-3 59M384 359l3 59M406 357l7 56"/><path fill="none" stroke="${T.trim}" stroke-width="4" d="M307 404q63 17 126 0"/><ellipse cx="370" cy="351" rx="57" ry="8.500" fill="#e9d2a2"/><ellipse cx="370" cy="350" rx="54" ry="7" fill="${T.top}"/>
    <circle cx="366" cy="322" r="40" fill="url(#glow)" opacity=".8"/>${tower}
    <g transform="translate(410 350)"><path fill="#1e4a34" d="M-5-50h7v14q7 5 7 14v22H-11v-22q0-9 6-14z"/><path fill="url(#foil)" d="M-6-52h9v17h-9zM-11-19H9v11h-20z"/><path fill="#fff" opacity=".25" d="M-8-22h3V0h-3z"/><path fill="${T.label}" d="M-9-16.500H7v6H-9z"/></g>
    ${parcel(78, 432, 40, 30, ...T.box[0])}
    ${[...y].map((d, i) => balloonDigit(d, 119 + i * 46.500, 338, 1.240, i)).join('')}
    ${parcel(318, 440, 34, 24, ...T.box[1])}
    <g>${times(34, i => { const x = 66 + (i * 97) % 350, v = 384 + (i * 53) % 82; return `<path fill="${bits[i % 5]}" transform="translate(${x} ${v}) rotate(${i * 47})" d="${i % 3 ? 'M-3-1.500h6v3h-6z' : 'M0-2.600a2.600 2.600 0 1 0 .1 0'}"/>`; })}</g>
    <g class="conf">${times(20, i => `<path style="--x:${70 + (i * 71) % 340}px;--d:${-i * .83}s;--t:${8 + i % 5}s;--r:${200 + i * 60}deg" fill="${bits[(i * 3) % 5]}" d="M-3-1.600h6v3.200h-6z"/>`)}</g>`;
  };

  // 门上：红色门板，中间一只停在十二点的钟，下面是金色气球字，左门写年份前两位、右门写后两位。
  // right 那扇整个是镜像的，所以字要翻回来、顺序也要倒过来
  const door = right => { const at = (r, a) => [200 + Math.cos(a) * r, 246 + Math.sin(a) * r].map(n1).join(' '), arc = r => `M200 ${246 - r}a${r} ${r} 0 0 0 0 ${2 * r}`, y = String(NY.year()), two = right ? [y[3], y[2]] : [y[0], y[1]]; return `
    <defs><linearGradient id="gd"><stop stop-color="${T.door[0]}"/><stop offset=".35" stop-color="${T.door[1]}"/><stop offset=".8" stop-color="${T.door[2]}"/><stop offset="1" stop-color="${T.door[3]}"/></linearGradient><linearGradient id="ng" x2=".5" y2="1"><stop stop-color="#fff0c4"/><stop offset=".3" stop-color="#f4c869"/><stop offset=".62" stop-color="#d99b35"/><stop offset="1" stop-color="#f6d380"/></linearGradient></defs>
    <path fill="url(#gd)" d="M-40-20h240v560H-40z"/><path fill="none" stroke="url(#foil)" stroke-width="3" d="M200 36H16v448h184"/><path fill="none" stroke="${T.pin}" stroke-opacity=".6" stroke-width="1.200" d="M200 43H23v434h177"/>
    <g>${[[40, 62, 7], [176, 74, 8], [146, 130, 5], [34, 238, 7], [54, 300, 5], [96, 332, 6], [36, 350, 5], [166, 366, 5], [42, 458, 7], [176, 462, 6], [112, 466, 5], [118, 62, 4], [60, 214, 4]].map(([x, v, k], i) => i % 4 === 3 ? `<circle cx="${x}" cy="${v}" r="${k * .5}" fill="#fff3dc"/>` : star(x, v, k, i % 5 === 2 ? T.hand : T.pin)).join('')}</g>
    <path fill="#5a2a10" opacity=".28" d="M200 146a106 106 0 0 0 0 212z"/><path fill="#7a4a14" d="${arc(101)}z"/><path fill="url(#foil)" d="${arc(98)}z"/><path fill="#fffaf0" d="${arc(83)}z"/><path fill="none" stroke="#d9b877" stroke-width="1.500" d="${arc(77)}"/>
    <g stroke-linecap="round">${times(29, i => { const a = Math.PI * (.5 + (i + 1) / 30), big = (i + 1) % 5 === 0; return `<path stroke="${big ? T.hand : '#c99a4e'}" stroke-width="${big ? 5.500 : 2}" d="M${at(big ? 58 : 66, a)}L${at(71, a)}"/>`; })}<path stroke="${T.hand}" stroke-width="5.500" d="M200 188v-13M200 304v13"/></g>
    ${lamps(line(9, k => { const a = Math.PI * (.5 + (k * 8 + .5) / 9); return [200 + Math.cos(a) * 90.500, 246 + Math.sin(a) * 90.500]; }), 3)}
    <path fill="${T.hand}" d="M200 172l-7 26 3 52h4zM200 204l-9 14 5 32h4z"/><circle cx="200" cy="246" r="10" fill="url(#foil)"/><circle cx="200" cy="246" r="4.500" fill="${T.hand}"/>
    ${two.map((d, i) => { const g = balloonDigit(d, 0, 0, 1.320, i + (right ? 2 : 0)); return right ? `<g transform="translate(${88 + i * 53 + 53} 374) scale(-1 1)">${g}</g>` : `<g transform="translate(${88 + i * 53} 374)">${g}</g>`; }).join('')}`; };

  // 门框：两串细金链，垂着长短不一的星星和小球，两角各一个缎带蝴蝶结
  const strings = w => {
    const half = w / 2 - 20, sw = (x0, x1) => line(Math.round(half / 6), k => [x0 + (x1 - x0) * k, 9 + Math.sin(k * Math.PI) * 17]), a = sw(16, half), b = sw(w - 16, w - half), long = [12, 24, 15, 30, 18, 24, 11, 20, 13, 22];
    const hang = s => { const n = Math.max(5, Math.round(half / 26)); return times(n, i => { const [x, y] = s[Math.round((i + .75) / (n + .5) * (s.length - 1))], l = long[i % long.length]; return `<g class="swing" style="transform-origin:${n1(x)}px ${n1(y)}px;animation-delay:${-i * .6}s"><path stroke="#c99a4e" stroke-width="1.200" d="M${n1(x)} ${n1(y)}v${l}"/>${i % 2 ? star(x, y + l + 8, 10, '#d39d47') + star(x, y + l + 8, 6, '#ffeab4') : `<circle cx="${n1(x)}" cy="${n1(y + l + 5)}" r="5.500" fill="${T.ball}"/><circle cx="${n1(x)}" cy="${n1(y + l + 5)}" r="5.500" fill="url(#ball)"/>`}</g>`; }); };
    const wire = s => { const d = 'M' + s.map(p => p.map(n1).join(' ')).join('L'); return `<path fill="none" stroke="#8a6330" stroke-width="3.400" d="${d}"/><path fill="none" stroke="#f0d08a" stroke-width="2" d="${d}"/>`; };
    return `<svg width="${w}" height="140" viewBox="0 0 ${w} 140">${wire(a)}${wire(b)}${lamps([...a, ...b].filter((_, i) => i % 4 === 2), 2.400)}${hang(a)}${hang(b)}${bow(17, 13, .8)}${bow(w - 17, 13, .8)}</svg>`;
  };

  SKINS.newyear = {
    from: '01-01', to: '01-03',   // 元旦零点开始，按访客手机的时间
    trip: 'christmas', edition: 5,   // trip：第一次换上时先穿着这一套，点了更新再穿过时空隧道，见 main.js 的 trip。edition 加一，大家会再走一次
    scenes: { attic: 'newyearAttic' }, banner: () => T.text, wreath: door, garland: strings,
    note: () => { const d = new Date(), y = NY.year(d), left = Math.round((new Date(y, 0, 1) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return ['黄', left > 0 ? `离 ${y} 年还有 ${left} 天` : `${y} 年的第 ${1 - left} 天`]; },   // 小黑板上多写的一行
  };
  NY.coupe = coupe;
}
