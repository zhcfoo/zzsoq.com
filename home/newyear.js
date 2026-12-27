/* 元旦皮肤：红 + 金，喜庆的跨年派对：气球、彩旗、星星、香槟塔、礼物、停在十二点的钟。
   不要蓝紫、粉色、折纸扇、放射条纹（看着像日本风格）；也不要灯笼、中国结、福字（那是春节的）。
   年份自动算：12 月用下一年，1 月用当年，以后每年都能接着用 */
const NY = {
  year: (d = new Date()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0),
  // 气球字：每个数字一笔画成，框是 40×60
  glyph: ['M20 9a12.500 21 0 0 1 0 42a12.500 21 0 0 1 0-42z', 'M11 17L22 9V51', 'M8 20C8 4 33 4 32 21C31 33 12 38 9 51H33', 'M9 14C18 4 33 9 31 20C30 28 22 29 18 29C26 29 34 33 32 43C30 54 14 54 8 45', 'M27 51V9L7 38H35', 'M31 9H12L10 28C20 22 33 27 32 39C31 53 14 54 8 45', 'M29 11C14 12 8 28 9 39C10 54 32 54 32 39C32 26 14 25 10 36', 'M8 10H33C24 22 18 36 17 51', 'M20 29C8 27 8 9 20 9S32 27 20 29C6 31 6 51 20 51S34 31 20 29z', 'M30 23C28 35 10 34 10 21C10 6 31 6 31 21C32 36 27 48 13 50'],
};
{
  const P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(n1).join(' ');
  // 气球：红、深红、金、奶白，亮面和打结的小尾巴；str 是线的长度
  const TINT = { red: ['#e0282f', '#9e0f1a'], deep: ['#b3141f', '#74090f'], gold: ['#f0c256', '#a8701f'], cream: ['#fff3dc', '#d8b98c'] };
  const balloon2 = (x, y, r, t, str = 0, d = -1, tilt = 0) => { const [a, b] = TINT[t]; return `<g${d < 0 ? '' : ` class="puff" style="--d:${-d}s"`}>${str ? `<path fill="none" stroke="#c99a4e" stroke-width="1.100" d="M${n1(x)} ${n1(y + r * 1.2)}q${n1(r * .35)} ${n1(str * .4)} 0 ${n1(str * .6)}t0 ${n1(str * .4)}"/>` : ''}<g transform="translate(${n1(x)} ${n1(y)}) rotate(${tilt})"><path fill="${b}" d="M${n1(-r * .16)} ${n1(r * 1.3)}h${n1(r * .32)}L0 ${n1(r * 1.02)}z"/><ellipse rx="${n1(r)}" ry="${n1(r * 1.13)}" fill="${a}"/><ellipse rx="${n1(r)}" ry="${n1(r * 1.13)}" fill="url(#ball)"/><path fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="${n1(r * .13)}" stroke-linecap="round" d="M${n1(-r * .58)} ${n1(-r * .3)}q${n1(r * .1)}-${n1(r * .38)} ${n1(r * .42)}-${n1(r * .48)}"/></g></g>`; };
  const balloonDigit = (d, x, y, k, i) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><g class="puff" style="--d:${-i * .55}s"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#7a3d10" stroke-width="16.500" d="${NY.glyph[d]}"/><path stroke="url(#ng)" stroke-width="13.500" d="${NY.glyph[d]}"/><path stroke="#b67a2c" stroke-opacity=".55" stroke-width="3.500" transform="translate(3 3.200)" d="${NY.glyph[d]}"/><path stroke="#fff8e2" stroke-width="2.600" stroke-dasharray="17 9 5 12" transform="translate(-3 -3)" d="${NY.glyph[d]}"/></g></g></g>`;
  // 烟花：一朵用一圈光丝加光点，靠 CSS 从小开到大
  const burst = (x, y, r, c, d, c2 = '#fff6d8') => `<g transform="translate(${x} ${y})"><g class="burst" style="--d:${d}s"><g fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round">${times(14, i => { const a = i * Math.PI / 7; return `<path d="M${P(r * .34, a)}L${P(r * .86, a)}"/>`; })}</g><g fill="${c2}">${times(14, i => `<circle cx="${n1(Math.cos(i * Math.PI / 7) * r)}" cy="${n1(Math.sin(i * Math.PI / 7) * r)}" r="1.500"/>`)}</g></g></g>`;
  const coupe = (x, y, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path fill="#fff" opacity=".4" d="M-9-22h18q0 10-7.500 11.500v8.500l5 2h-13l5-2v-8.500Q-9-12-9-22z"/><path fill="#f3b93f" d="M-8-18.500h16q-1 6.500-8 7t-8-7z"/><ellipse cy="-18.500" rx="8" ry="1.500" fill="#ffe08e"/><path fill="none" stroke="#fff" stroke-width="1" d="M-9-22h18q0 10-7.500 11.500v8.500l5 2h-13l5-2v-8.500Q-9-12-9-22z"/></g>`;

  SCENES.newyearAttic = () => {
    const y = String(NY.year()), L = line(9, k => [214 - k * 196, 36 + k * 232]), R = L.map(([x, v]) => [480 - x, v]);
    const chain = s => line(30, k => { const q = k * 8, i = Math.min(7, Math.floor(q)), f = q - i, a = s[i], b = s[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(f * Math.PI) * 9]; });
    // 沿着房梁的彩旗：红、金、奶白三种小三角
    const flags = s => { const p = chain(s), at = k => p[Math.min(p.length - 1, Math.round(k))]; return `<g>${times(12, i => { const a = at(1 + i * 2.35), b = at(2.7 + i * 2.35), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return `<path fill="${['#d9252c', '#f0c256', '#fff3dc'][i % 3]}" stroke="#7a1a12" stroke-opacity=".25" stroke-width=".8" d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}L${n1(mx)} ${n1(my + 30)}z"/>`; })}</g><path fill="none" stroke="#fff3dc" stroke-width="2.200" d="M${p.map(q => q.map(n1).join(' ')).join('L')}"/>` + lamps(p.filter((_, i) => i % 5 === 1), 2.500); };
    const bunch = (x, y, m) => [[0, 0, 15, 'red'], [m * 19, 7, 13, 'gold'], [m * 6, -17, 12, 'cream'], [m * -11, 14, 11, 'deep']].map(([a, b, r, t], i) => balloon2(x + a, y + b, r, t, i < 3 ? 44 + i * 9 : 34, i * .8, a * .5)).join('');
    const tower = [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1], [1, 2]].map(([a, b]) => coupe(348 + a * 17.500, 352 - b * 22)).join('');
    const clock = `<g transform="translate(76 226) scale(.78)"><ellipse cx="33" cy="206" rx="44" ry="6" fill="#3a160f" opacity=".35"/>
      <path fill="#4f2016" d="M2 194h62v12H2zM6 176h54v20H6z"/><path fill="#7d3a26" d="M10 72h46v106H10z"/><path fill="url(#round)" d="M10 72h46v106H10z"/><path fill="#33120d" d="M17 84h32v82H17z"/><path fill="#451b13" d="M20 87h26v76H20z"/>
      <g class="pend"><path stroke="#e6bf72" stroke-width="2.400" d="M33 78v62"/><circle cx="33" cy="146" r="10" fill="url(#foil)"/><circle cx="33" cy="146" r="10" fill="url(#ball)"/></g><path fill="#fff" opacity=".12" d="M20 87h9l-9 40zM46 120v43H34z"/><path fill="none" stroke="url(#foil)" stroke-width="2" d="M17 84h32v82H17z"/>
      <path fill="#66291b" d="M2 14Q4-8 33-14 62-8 64 14v56H2z"/><path fill="url(#round)" d="M2 14Q4-8 33-14 62-8 64 14v56H2z"/><path fill="none" stroke="url(#foil)" stroke-width="2.200" d="M6 16Q8-4 33-10 58-4 60 16v50H6z"/><circle cx="33" cy="-18" r="5" fill="url(#foil)"/><path fill="#4f2016" d="M-2 68h70v7H-2z"/><path fill="url(#foil)" d="M-2 68h70v2H-2z"/>
      <g class="clock" transform="translate(33 36) scale(.86)"><circle r="30" fill="url(#foil)"/><circle r="25.500" fill="#fffaf0"/><g stroke="#6b2a1c" stroke-width="2.200">${times(12, i => `<path transform="rotate(${i * 30})" d="M0-22.500v${i % 3 ? 3.500 : 6}"/>`)}</g><path id="hh" stroke="#3b1a14" stroke-width="3.800" stroke-linecap="round" d="M0 3v-15"/><path id="mm" stroke="#3b1a14" stroke-width="2.600" stroke-linecap="round" d="M0 4v-21"/><circle r="2.800" fill="#c8161f"/></g>
      <path fill="url(#foil)" d="M6 180h54v3H6z"/></g>`;
    const bits = ['#f1c661', '#d9252c', '#fff1cf', '#f08a3c', '#c99a4e'];
    return `
    <defs>
      <linearGradient id="aw" x2="0" y2="1"><stop stop-color="#e9c08c"/><stop offset="1" stop-color="#cf9560"/></linearGradient>
      <linearGradient id="ar" x2="0" y2="1"><stop stop-color="#6b3f2c"/><stop offset="1" stop-color="#8a5639"/></linearGradient>
      <linearGradient id="nn" x2="0" y2="1"><stop stop-color="#141c48"/><stop offset=".7" stop-color="#36406f"/><stop offset="1" stop-color="#b5714e"/></linearGradient>
      <linearGradient id="ng" x2=".5" y2="1"><stop stop-color="#fff0c4"/><stop offset=".3" stop-color="#f4c869"/><stop offset=".62" stop-color="#d99b35"/><stop offset="1" stop-color="#f6d380"/></linearGradient>
      <linearGradient id="nr"><stop stop-color="#9c1220"/><stop offset=".22" stop-color="#dc2f36"/><stop offset=".5" stop-color="#c41c26"/><stop offset=".78" stop-color="#dc2f36"/><stop offset="1" stop-color="#9c1220"/></linearGradient>
      <radialGradient id="nl" cx=".5" cy=".28" r=".75"><stop stop-color="#ffe6ae" stop-opacity=".6"/><stop offset="1" stop-color="#ffe2a6" stop-opacity="0"/></radialGradient>
      <clipPath id="nc"><circle cx="240" cy="136" r="56"/></clipPath>
    </defs>
    <path fill="url(#aw)" d="M0 0h480v370H0z"/><g stroke="#b07a4c" stroke-opacity=".55" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g><path fill="url(#nl)" d="M0 0h480v370H0z"/>
    <g id="sky"><circle cx="240" cy="136" r="65" fill="#8f1720"/><circle cx="240" cy="136" r="60" fill="none" stroke="url(#foil)" stroke-width="2.500"/>
    <g clip-path="url(#nc)"><path fill="url(#nn)" d="M180 76h120v120H180z"/><g fill="#fff">${times(14, i => `<circle class="${i % 3 ? '' : 'tw'}" style="--d:${-i * .5}s" cx="${188 + (i * 47) % 106}" cy="${84 + (i * 29) % 52}" r="${.7 + (i % 3) * .3}"/>`)}</g>
      ${burst(214, 112, 21, '#ffd37a', 0)}${burst(264, 104, 25, '#ff6a55', -1.300)}${burst(240, 128, 17, '#ffb347', -2.400)}${burst(284, 132, 14, '#ffe9ae', -3.200)}${burst(196, 138, 13, '#ff7a5c', -3.900)}
      <path fill="#262c55" d="M180 172h10v-14h9v8h8v-20h11v14h7v-9h9v21h6v-30l5-9 5 9v30h7v-17h10v10h7v-24h10v18h8v-8h9v50H180z"/><path fill="#171b3c" d="M180 184h13v-9h12v13h9v-16h13v11h12v-7h10v13h12v-19h11v12h9v-7h12v28H180z"/>
      <g fill="#ffd98c">${times(26, i => `<path opacity="${.55 + (i % 4) * .15}" d="M${184 + (i * 23) % 112} ${163 + (i * 11) % 24}h2v2.500h-2z"/>`)}</g></g>
    <path stroke="#8f1720" stroke-width="5" d="M240 80v112M184 136h112"/><path fill="#fff" opacity=".1" d="M200 98l40-18-46 78q-8-34 6-60z"/></g>
    <path fill="url(#ar)" d="M0 0h226L-30 300V0zM480 0H254l256 300V0z"/><g stroke="#4f2c1e" stroke-width="2" stroke-opacity=".7">${times(5, i => `<path d="M${190 - i * 40} 0L-30 ${256 - i * 48}M${290 + i * 40} 0l${220 - i * 40} ${256 - i * 48}"/>`)}</g>
    <path fill="none" stroke="#a86d45" stroke-width="15" stroke-linejoin="round" d="M-24 306L240-6l264 312"/>
    ${flags(L)}${flags(R)}${star(240, 37, 25, '#a8701f')}${star(240, 35, 22, '#f3c75c')}${star(240, 35, 12, '#ffe9ae')}<circle class="tw" cx="240" cy="35" r="34" fill="url(#glow)" opacity=".7"/>
    ${bunch(386, 262, 1)}
    {{board:240,302}}<path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
    <ellipse cx="240" cy="434" rx="186" ry="37" fill="#b3161f"/><ellipse cx="240" cy="434" rx="168" ry="31" fill="none" stroke="#f0c763" stroke-width="3.500"/><ellipse cx="240" cy="434" rx="156" ry="27" fill="none" stroke="#f0c763" stroke-width="1.200"/>${[[128, 440], [168, 455], [312, 455], [352, 440]].map(([x, v]) => star(x, v, 7, '#f0c763')).join('')}
    <g class="xbanner"><path fill="#8a0f1c" d="M138 214l-26 6 13 18-12 18 32-4zM342 214l26 6-13 18 12 18-32-4z"/><path fill="url(#nr)" d="M128 207q112 24 224 0v42q-112 24-224 0z"/><path fill="none" stroke="url(#foil)" stroke-width="2.400" d="M129 212q111 24 222 0M129 244q111 24 222 0"/><path id="bp" fill="none" d="M120 238q120 26 240 0"/><text fill="#ffe9ad" font-family="Great Vibes,cursive" font-size="31" text-anchor="middle"><textPath href="#bp" startOffset="50%">{{banner}}</textPath></text></g>
    ${clock}
    <ellipse cx="370" cy="414" rx="62" ry="8" fill="#4a1a14" opacity=".4"/><path fill="#c01b25" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="url(#round)" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="none" stroke="#7d0d17" stroke-opacity=".55" stroke-width="2" d="M334 357l-7 56M356 359l-3 59M384 359l3 59M406 357l7 56"/><path fill="none" stroke="#f0c763" stroke-width="3" d="M307 404q63 17 126 0"/><ellipse cx="370" cy="351" rx="57" ry="8.500" fill="#d9434a"/><ellipse cx="370" cy="350" rx="54" ry="7" fill="#c8252d"/>
    <circle cx="366" cy="322" r="40" fill="url(#glow)" opacity=".8"/>${tower}
    <g transform="translate(410 350)"><path fill="#1e4a34" d="M-5-50h7v14q7 5 7 14v22H-11v-22q0-9 6-14z"/><path fill="url(#foil)" d="M-6-52h9v17h-9zM-11-19H9v11h-20z"/><path fill="#fff" opacity=".25" d="M-8-22h3V0h-3z"/><path fill="#c8161f" d="M-9-16.500H7v6H-9z"/></g>
    ${parcel(78, 432, 40, 30, '#d9252c', '#f3cf82')}
    ${[...y].map((d, i) => balloonDigit(d, 119 + i * 46.500, 338, 1.240, i)).join('')}
    ${parcel(318, 440, 34, 24, '#f0c763', '#c8161f')}
    <g>${times(34, i => { const x = 66 + (i * 97) % 350, v = 384 + (i * 53) % 82; return `<path fill="${bits[i % 5]}" transform="translate(${x} ${v}) rotate(${i * 47})" d="${i % 3 ? 'M-3-1.500h6v3h-6z' : 'M0-2.600a2.600 2.600 0 1 0 .1 0'}"/>`; })}</g>
    <g class="conf">${times(20, i => `<path style="--x:${70 + (i * 71) % 340}px;--d:${-i * .83}s;--t:${8 + i % 5}s;--r:${200 + i * 60}deg" fill="${bits[(i * 3) % 5]}" d="M-3-1.600h6v3.200h-6z"/>`)}</g>`;
  };

  // 门上：红色门板，中间一只停在十二点的钟，下面是金色气球字，左门写年份前两位、右门写后两位。
  // right 那扇整个是镜像的，所以字要翻回来、顺序也要倒过来
  const door = right => { const at = (r, a) => [200 + Math.cos(a) * r, 246 + Math.sin(a) * r].map(n1).join(' '), arc = r => `M200 ${246 - r}a${r} ${r} 0 0 0 0 ${2 * r}`, y = String(NY.year()), two = right ? [y[3], y[2]] : [y[0], y[1]]; return `
    <defs><linearGradient id="gd"><stop stop-color="#a3131d"/><stop offset=".35" stop-color="#d3262e"/><stop offset=".8" stop-color="#bf1c26"/><stop offset="1" stop-color="#98101a"/></linearGradient><linearGradient id="ng" x2=".5" y2="1"><stop stop-color="#fff0c4"/><stop offset=".3" stop-color="#f4c869"/><stop offset=".62" stop-color="#d99b35"/><stop offset="1" stop-color="#f6d380"/></linearGradient></defs>
    <path fill="url(#gd)" d="M-40-20h240v560H-40z"/><path fill="none" stroke="url(#foil)" stroke-width="3" d="M200 36H16v448h184"/><path fill="none" stroke="#f0c763" stroke-opacity=".6" stroke-width="1.200" d="M200 43H23v434h177"/>
    <g>${[[40, 62, 7], [176, 74, 8], [146, 130, 5], [34, 238, 7], [54, 300, 5], [96, 332, 6], [36, 350, 5], [166, 366, 5], [42, 458, 7], [176, 462, 6], [112, 466, 5], [118, 62, 4], [60, 214, 4]].map(([x, v, k], i) => i % 4 === 3 ? `<circle cx="${x}" cy="${v}" r="${k * .5}" fill="#fff3dc"/>` : star(x, v, k, '#f0c763')).join('')}</g>
    <path fill="#5e0a10" opacity=".4" d="M200 146a106 106 0 0 0 0 212z"/><path fill="#7a4a14" d="${arc(101)}z"/><path fill="url(#foil)" d="${arc(98)}z"/><path fill="#fffaf0" d="${arc(83)}z"/><path fill="none" stroke="#d9b877" stroke-width="1.500" d="${arc(77)}"/>
    <g stroke-linecap="round">${times(29, i => { const a = Math.PI * (.5 + (i + 1) / 30), big = (i + 1) % 5 === 0; return `<path stroke="${big ? '#b3161f' : '#c99a4e'}" stroke-width="${big ? 5.500 : 2}" d="M${at(big ? 58 : 66, a)}L${at(71, a)}"/>`; })}<path stroke="#b3161f" stroke-width="5.500" d="M200 188v-13M200 304v13"/></g>
    ${lamps(line(9, k => { const a = Math.PI * (.5 + (k * 8 + .5) / 9); return [200 + Math.cos(a) * 90.500, 246 + Math.sin(a) * 90.500]; }), 3)}
    <path fill="#c8161f" d="M200 172l-7 26 3 52h4zM200 204l-9 14 5 32h4z"/><circle cx="200" cy="246" r="10" fill="url(#foil)"/><circle cx="200" cy="246" r="4.500" fill="#c8161f"/>
    ${two.map((d, i) => { const g = balloonDigit(d, 0, 0, 1.320, i + (right ? 2 : 0)); return right ? `<g transform="translate(${88 + i * 53 + 53} 374) scale(-1 1)">${g}</g>` : `<g transform="translate(${88 + i * 53} 374)">${g}</g>`; }).join('')}`; };

  // 门框：红金气球拱，两角最密、越往中间越小；下面垂着星星和小球
  const arch = w => {
    let q = 11; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647, half = w / 2 - 26, T = ['red', 'gold', 'red', 'cream', 'deep', 'gold'];
    const sw = (x0, x1) => line(Math.round(half / 7), k => [x0 + (x1 - x0) * k, 12 + Math.sin(k * Math.PI) * 24]), a = sw(14, half), b = sw(w - 14, w - half);
    const hang = s => s.filter((_, i) => i % 3 === 2 && i < s.length - 1).map(([x, y], i) => { const l = 8 + (i % 2) * 7; return `<g class="swing" style="transform-origin:${n1(x)}px ${n1(y)}px;animation-delay:${-i * .6}s"><path stroke="#c99a4e" stroke-width="1.300" d="M${n1(x)} ${n1(y)}v${l}"/>${i % 2 ? `<circle cx="${n1(x)}" cy="${n1(y + l + 6)}" r="6" fill="#d9252c"/><circle cx="${n1(x)}" cy="${n1(y + l + 6)}" r="6" fill="url(#ball)"/>` : star(x, y + l + 7, 9.500, '#e0a93c') + star(x, y + l + 7, 5.500, '#ffe9ae')}</g>`; }).join('');
    const side = m => { const X = v => m > 0 ? v : w - v, out = []; q = 11; const put = (x, y, r) => out.push([X(x), y, r, T[out.length % 6]]);
      for (let i = 0; i < 7; i++) put(4 + rnd() * 9, 104 - i * 14 + rnd() * 5, 8.5 + i * 1 + rnd() * 2.5);
      for (let k = 0; k < 1; k += .085) { const r = 15.500 - k * 8.500; put(8 + k * (half - 16), 3 + rnd() * 5 - (1 - k) * 2, r * (.86 + rnd() * .24)); if (k < .8) put(14 + k * (half - 16), 13 + rnd() * 7 * (1 - k), r * (.62 + rnd() * .22)); }
      return out.map(([x, y, r, t], i) => balloon2(x, y, r, t, 0, i % 6 === 2 ? i * .37 : -1, Math.round((i * 37 % 50) - 25))).join(''); };
    return `<svg width="${w}" height="140" viewBox="0 0 ${w} 140"><path fill="none" stroke="#a8701f" stroke-width="1.800" d="M${a.map(p => p.map(n1).join(' ')).join('L')}M${b.map(p => p.map(n1).join(' ')).join('L')}"/>${lamps([...a, ...b].filter((_, i) => i % 3 === 0), 2.500)}${hang(a)}${hang(b)}${side(1)}${side(-1)}</svg>`;
  };

  SKINS.newyear = {
    from: '12-26', to: '01-03',
    trip: 'christmas', edition: 2,   // trip：第一次换上时先穿着这一套，点了更新再穿过时空隧道，见 main.js 的 trip。edition 加一，大家会再走一次
    scenes: { attic: 'newyearAttic' }, banner: () => 'Happy New Year', wreath: door, garland: arch,
    note: () => { const d = new Date(), y = NY.year(d), left = Math.round((new Date(y, 0, 1) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return ['黄', left > 0 ? `离 ${y} 年还有 ${left} 天` : `${y} 年的第 ${1 - left} 天`]; },   // 小黑板上多写的一行
  };
  NY.balloon = balloon2; NY.coupe = coupe;
}
