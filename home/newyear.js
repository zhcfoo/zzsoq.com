/* 元旦皮肤：跨年夜的阁楼。午夜蓝 + 香槟金 + 一点玫瑰粉，和圣诞的红绿、以后春节的大红分开。
   年份自动算：12 月用下一年，1 月用当年，以后每年都能接着用 */
const NY = {
  year: (d = new Date()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0),
  // 气球字：每个数字一笔画成，框是 40×60
  glyph: ['M20 9a12.500 21 0 0 1 0 42a12.500 21 0 0 1 0-42z', 'M11 17L22 9V51', 'M8 20C8 4 33 4 32 21C31 33 12 38 9 51H33', 'M9 14C18 4 33 9 31 20C30 28 22 29 18 29C26 29 34 33 32 43C30 54 14 54 8 45', 'M27 51V9L7 38H35', 'M31 9H12L10 28C20 22 33 27 32 39C31 53 14 54 8 45', 'M29 11C14 12 8 28 9 39C10 54 32 54 32 39C32 26 14 25 10 36', 'M8 10H33C24 22 18 36 17 51', 'M20 29C8 27 8 9 20 9S32 27 20 29C6 31 6 51 20 51S34 31 20 29z', 'M30 23C28 35 10 34 10 21C10 6 31 6 31 21C32 36 27 48 13 50'],
  C: { night: '#1b2150', deep: '#11163a', gold: '#e6bf72', cream: '#fff4dc', rose: '#e59aa8', wine: '#7a2b3f' },
};
{
  const { C } = NY, P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(n1).join(' ');
  // 纸花：一折一折的圆扇，两种深浅交替，中间一颗扣子
  const rosette = (x, y, r, a, b, k = 'url(#foil)') => { const n = 20, w = i => `M0 0L${P(r * .97, i * Math.PI / n)}Q${P(r * 1.07, (i + .5) * Math.PI / n)} ${P(r * .97, (i + 1) * Math.PI / n)}z`; const odd = [], even = []; for (let i = 0; i < n * 2; i++) (i % 2 ? odd : even).push(w(i)); return `<g transform="translate(${n1(x)} ${n1(y)})"><circle cy="${n1(r * .09)}" r="${n1(r)}" fill="#1a0c18" opacity=".28"/><path fill="${a}" d="${even.join('')}"/><path fill="${b}" d="${odd.join('')}"/><circle r="${n1(r * .62)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="${n1(r * .05)}"/><circle r="${n1(r * .24)}" fill="${k}"/><circle r="${n1(r * .24)}" fill="url(#ball)"/></g>`; };
  const TONE = { night: ['#2b3476', '#1b2150'], gold: ['#f1d08c', '#c99a4e'], rose: ['#f0b3bd', '#d98394'], cream: ['#fff7e6', '#ecd9b6'] };
  const fan = (x, y, r, t) => rosette(x, y, r, ...TONE[t], t === 'gold' ? '#1b2150' : 'url(#foil)');
  const balloonDigit = (d, x, y, k, i) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><g class="puff" style="--d:${-i * .55}s"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#6e4716" stroke-width="16.500" d="${NY.glyph[d]}"/><path stroke="url(#ng)" stroke-width="13.500" d="${NY.glyph[d]}"/><path stroke="#b67a2c" stroke-opacity=".55" stroke-width="3.500" transform="translate(3 3.200)" d="${NY.glyph[d]}"/><path stroke="#fff8e2" stroke-width="2.600" stroke-dasharray="17 9 5 12" transform="translate(-3 -3)" d="${NY.glyph[d]}"/></g></g></g>`;
  // 烟花：一朵用一圈光丝加光点，靠 CSS 从小开到大
  const burst = (x, y, r, c, d, c2 = '#fff6d8') => `<g transform="translate(${x} ${y})"><g class="burst" style="--d:${d}s"><g fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round">${times(14, i => { const a = i * Math.PI / 7; return `<path d="M${P(r * .34, a)}L${P(r * .86, a)}"/>`; })}</g><g fill="${c2}">${times(14, i => `<circle cx="${n1(Math.cos(i * Math.PI / 7) * r)}" cy="${n1(Math.sin(i * Math.PI / 7) * r)}" r="1.500"/>`)}</g><g fill="${c}">${times(7, i => { const a = (i + .25) * Math.PI / 3.5; return `<circle cx="${n1(Math.cos(a) * r * .55)}" cy="${n1(Math.sin(a) * r * .55)}" r="1.100"/>`; })}</g></g></g>`;
  const coupe = (x, y, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path fill="#fff" opacity=".34" d="M-9-22h18q0 10-7.500 11.500v8.500l5 2h-13l5-2v-8.500Q-9-12-9-22z"/><path fill="#f6cd70" d="M-8-18.500h16q-1 6.500-8 7t-8-7z"/><ellipse cy="-18.500" rx="8" ry="1.500" fill="#ffe9ae"/><path fill="none" stroke="#fff" stroke-opacity=".9" stroke-width=".9" d="M-9-22h18q0 10-7.500 11.500v8.500l5 2h-13l5-2v-8.500Q-9-12-9-22z"/></g>`;
  const party = (x, y, k, r, a, b) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path fill="${a}" d="M0-34L14 0q-14 6-28 0z"/><path fill="${b}" d="M-4-23l8-1.500 3 8-14 3zM-9.500-10.500l19-3.500 3 8-25 4z"/><path fill="url(#round)" d="M0-34L14 0q-14 6-28 0z"/><circle cy="-35" r="4.500" fill="url(#foil)"/></g>`;

  SCENES.newyearAttic = () => {
    const y = String(NY.year()), L = line(9, k => [214 - k * 196, 36 + k * 232]), R = L.map(([x, v]) => [480 - x, v]);
    const chain = s => line(30, k => { const q = k * 8, i = Math.min(7, Math.floor(q)), f = q - i, a = s[i], b = s[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(f * Math.PI) * 9]; });
    const swag = s => { const p = chain(s); return `<path fill="none" stroke="url(#foil)" stroke-width="1.800" d="M${p.map(q => q.map(n1).join(' ')).join('L')}"/>` + lamps(p.filter((_, i) => i % 4 === 2), 2.700); };
    const kinds = ['night', 'gold', 'rose', 'cream'], fans = s => s.filter((_, i) => i % 2 === 0).map(([x, v], i) => fan(x, v, [13, 22, 18, 23, 19][i], kinds[(i * 1 + 1) % 4])).join('') + s.filter((_, i) => i % 2 === 1).map(([x, v], i) => star(x, v + 5, [8, 7, 8, 7][i], ['#fff1c4', '#f3b7c1'][i % 2])).join('');
    const tower = [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1], [1, 2]].map(([a, b]) => coupe(352 + a * 17.500, 352 - b * 22)).join('');
    const clock = `<g transform="translate(76 226) scale(.78)"><ellipse cx="33" cy="206" rx="44" ry="6" fill="#3a160f" opacity=".35"/>
      <path fill="#4a1f1c" d="M2 194h62v12H2zM6 176h54v20H6z"/><path fill="#6e2f2a" d="M10 72h46v106H10z"/><path fill="url(#round)" d="M10 72h46v106H10z"/><path fill="#2a1016" d="M17 84h32v82H17z"/><path fill="#3a1a22" d="M20 87h26v76H20z"/>
      <g class="pend"><path stroke="#e6bf72" stroke-width="2.400" d="M33 78v62"/><circle cx="33" cy="146" r="10" fill="url(#foil)"/><circle cx="33" cy="146" r="10" fill="url(#ball)"/></g><path fill="#fff" opacity=".12" d="M20 87h9l-9 40zM46 120v43H34z"/><path fill="none" stroke="url(#foil)" stroke-width="2" d="M17 84h32v82H17z"/>
      <path fill="#5a2623" d="M2 14Q4-8 33-14 62-8 64 14v56H2z"/><path fill="url(#round)" d="M2 14Q4-8 33-14 62-8 64 14v56H2z"/><path fill="none" stroke="url(#foil)" stroke-width="2.200" d="M6 16Q8-4 33-10 58-4 60 16v50H6z"/><circle cx="33" cy="-18" r="5" fill="url(#foil)"/><path fill="#4a1f1c" d="M-2 68h70v7H-2z"/><path fill="url(#foil)" d="M-2 68h70v2H-2z"/>
      <g class="clock" transform="translate(33 36) scale(.86)"><circle r="30" fill="url(#foil)"/><circle r="25.500" fill="#fffaf0"/><g stroke="#1b2150" stroke-width="2.200">${times(12, i => `<path transform="rotate(${i * 30})" d="M0-22.500v${i % 3 ? 3.500 : 6}"/>`)}</g><path id="hh" stroke="#1b2150" stroke-width="3.800" stroke-linecap="round" d="M0 3v-15"/><path id="mm" stroke="#1b2150" stroke-width="2.600" stroke-linecap="round" d="M0 4v-21"/><circle r="2.800" fill="#c4707f"/></g>
      <path fill="url(#foil)" d="M6 180h54v3H6z"/></g>`;
    const bits = ['#f1d08c', '#e59aa8', '#fff4dc', '#5a68b8', '#c99a4e'];
    return `
    <defs>
      <linearGradient id="aw" x2="0" y2="1"><stop stop-color="#cf9d72"/><stop offset="1" stop-color="#b9805a"/></linearGradient>
      <linearGradient id="ar" x2="0" y2="1"><stop stop-color="#4f2a2a"/><stop offset="1" stop-color="#7a4636"/></linearGradient>
      <linearGradient id="nn" x2="0" y2="1"><stop stop-color="#0c1033"/><stop offset=".62" stop-color="#2a2f74"/><stop offset="1" stop-color="#7a4f86"/></linearGradient>
      <linearGradient id="ng" x2=".5" y2="1"><stop stop-color="#fff0c4"/><stop offset=".3" stop-color="#f0c878"/><stop offset=".62" stop-color="#d39d47"/><stop offset="1" stop-color="#f3d38c"/></linearGradient>
      <linearGradient id="nr"><stop stop-color="#11163a"/><stop offset=".22" stop-color="#2c3782"/><stop offset=".5" stop-color="#1f2860"/><stop offset=".78" stop-color="#2c3782"/><stop offset="1" stop-color="#11163a"/></linearGradient>
      <radialGradient id="nl" cx=".5" cy=".28" r=".75"><stop stop-color="#ffe2a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a6" stop-opacity="0"/></radialGradient>
      <clipPath id="nc"><circle cx="240" cy="136" r="56"/></clipPath>
    </defs>
    <path fill="url(#aw)" d="M0 0h480v370H0z"/><g stroke="#96603f" stroke-opacity=".5" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g><path fill="url(#nl)" d="M0 0h480v370H0z"/>
    <g id="sky"><circle cx="240" cy="136" r="65" fill="#6e4030"/><circle cx="240" cy="136" r="60" fill="none" stroke="url(#foil)" stroke-width="2.500"/>
    <g clip-path="url(#nc)"><path fill="url(#nn)" d="M180 76h120v120H180z"/><g fill="#fff">${times(14, i => `<circle class="${i % 3 ? '' : 'tw'}" style="--d:${-i * .5}s" cx="${188 + (i * 47) % 106}" cy="${84 + (i * 29) % 52}" r="${.7 + (i % 3) * .3}"/>`)}</g>
      ${burst(214, 112, 21, '#ffd37a', 0)}${burst(264, 104, 25, '#f59db0', -1.300)}${burst(240, 128, 17, '#9fd0ff', -2.400)}${burst(284, 132, 14, '#ffe9ae', -3.200)}${burst(196, 138, 13, '#d3a6ff', -3.900)}
      <path fill="#171a48" d="M180 172h10v-14h9v8h8v-20h11v14h7v-9h9v21h6v-30l5-9 5 9v30h7v-17h10v10h7v-24h10v18h8v-8h9v50H180z"/><path fill="#0d1033" d="M180 184h13v-9h12v13h9v-16h13v11h12v-7h10v13h12v-19h11v12h9v-7h12v28H180z"/>
      <g fill="#ffd98c">${times(26, i => `<path opacity="${.55 + (i % 4) * .15}" d="M${184 + (i * 23) % 112} ${163 + (i * 11) % 24}h2v2.500h-2z"/>`)}</g><circle cx="246" cy="153" r="3.200" fill="#fff4dc"/><path stroke="#171a48" stroke-width=".9" d="M246 153v-2.600M246 153l1.600 1"/></g>
    <path stroke="#6e4030" stroke-width="5" d="M240 80v112M184 136h112"/><path fill="#fff" opacity=".1" d="M200 98l40-18-46 78q-8-34 6-60z"/></g>
    <path fill="url(#ar)" d="M0 0h226L-30 300V0zM480 0H254l256 300V0z"/><g stroke="#351a1c" stroke-width="2" stroke-opacity=".7">${times(5, i => `<path d="M${190 - i * 40} 0L-30 ${256 - i * 48}M${290 + i * 40} 0l${220 - i * 40} ${256 - i * 48}"/>`)}</g>
    <path fill="none" stroke="#96603f" stroke-width="15" stroke-linejoin="round" d="M-24 306L240-6l264 312"/><path fill="none" stroke="#e0b184" stroke-opacity=".4" stroke-width="2" d="M-24 299L240-13l264 312"/>
    ${swag(L)}${swag(R)}${fans(L)}${fans(R)}
    <path stroke="#e6bf72" stroke-width="1.500" d="M240 0v30"/><g class="disco"><circle cx="240" cy="44" r="17" fill="#c9d3ee"/><g fill="none" stroke="#7d8bc0" stroke-width=".9"><path d="M223 44h34M225 36h30M225 52h30M231 29.500h18M231 58.500h18"/><ellipse cx="240" cy="44" rx="6" ry="17"/><ellipse cx="240" cy="44" rx="12" ry="17"/></g><g fill="#fff"><path class="tw" d="M229 36h5v6h-5z"/><path class="tw" style="--d:-1.200s" d="M243 45h5v6h-5z"/><path class="tw" style="--d:-2s" d="M237 30h5v5h-5z"/></g><path class="tw" style="--d:-.6s" fill="#fff" d="M250 28l1.800 6.200 6.200 1.800-6.200 1.800-1.800 6.200-1.800-6.200-6.200-1.800 6.200-1.800z"/><circle cx="240" cy="44" r="17" fill="url(#ball)"/></g><path fill="url(#foil)" d="M236 24h8v5h-8z"/>
    <g class="spots" fill="#fff4d0" opacity=".22">${[[120, 238], [168, 262], [322, 250], [380, 276], [404, 226], [142, 318], [310, 330], [206, 344]].map(([x, v], i) => `<ellipse class="tw" style="--d:${-i * .8}s" cx="${x}" cy="${v}" rx="7" ry="5"/>`).join('')}</g>
    {{board:240,302}}<path fill="#5e3527" d="M0 356h480v14H0z"/><path fill="#9c6549" d="M0 370h480v110H0z"/><g stroke="#754431" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
    <ellipse cx="240" cy="434" rx="186" ry="37" fill="#1b2150"/><ellipse cx="240" cy="434" rx="168" ry="31" fill="none" stroke="url(#foil)" stroke-width="3"/><ellipse cx="240" cy="434" rx="156" ry="27" fill="none" stroke="#e59aa8" stroke-width="1.800" stroke-dasharray="2 7" stroke-linecap="round"/>
    <g class="xbanner"><path fill="#0d1236" d="M138 214l-26 6 13 18-12 18 32-4zM342 214l26 6-13 18 12 18-32-4z"/><path fill="url(#nr)" d="M128 207q112 24 224 0v42q-112 24-224 0z"/><path fill="none" stroke="url(#foil)" stroke-width="2.400" d="M129 212q111 24 222 0M129 244q111 24 222 0"/><path id="bp" fill="none" d="M120 238q120 26 240 0"/><text fill="#ffe7ae" font-family="Great Vibes,cursive" font-size="31" text-anchor="middle"><textPath href="#bp" startOffset="50%">{{banner}}</textPath></text></g>
    ${clock}
    <ellipse cx="370" cy="414" rx="62" ry="8" fill="#2a1016" opacity=".4"/><path fill="#1b2150" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="url(#round)" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="none" stroke="#11163a" stroke-opacity=".6" stroke-width="2" d="M334 357l-7 56M356 359l-3 59M384 359l3 59M406 357l7 56"/><path fill="none" stroke="url(#foil)" stroke-width="3" d="M307 404q63 17 126 0"/><ellipse cx="370" cy="351" rx="57" ry="8.500" fill="#fff4dc"/><ellipse cx="370" cy="350" rx="53" ry="6.500" fill="#f3e2c2"/>
    <circle cx="370" cy="322" r="40" fill="url(#glow)" opacity=".8"/>${tower}
    <g transform="translate(412 350)"><path fill="#1e4a3c" d="M-5-50h7v14q7 5 7 14v22H-11v-22q0-9 6-14z"/><path fill="url(#foil)" d="M-6-52h9v17h-9zM-11-19H9v11h-20z"/><path fill="#fff" opacity=".25" d="M-8-22h3V0h-3z"/><path fill="#fff4dc" d="M-9-16.500H7v6H-9z"/></g>
    ${party(322, 356, .72, -16, '#e59aa8', '#fff4dc')}
    ${[...y].map((d, i) => balloonDigit(d, 119 + i * 46.500, 338, 1.240, i)).join('')}
    ${party(98, 418, .9, 14, '#e6bf72', '#1b2150')}
    <g>${times(34, i => { const x = 66 + (i * 97) % 350, v = 384 + (i * 53) % 82; return `<path fill="${bits[i % 5]}" transform="translate(${x} ${v}) rotate(${i * 47})" d="${i % 3 ? 'M-3-1.500h6v3h-6z' : 'M0-2.600a2.600 2.600 0 1 0 .1 0'}"/>`; })}</g>
    <g class="conf">${times(20, i => `<path style="--x:${70 + (i * 71) % 340}px;--d:${-i * .83}s;--t:${8 + i % 5}s;--r:${200 + i * 60}deg" fill="${bits[(i * 3) % 5]}" d="${i % 4 ? 'M-3-1.600h6v3.200h-6z' : 'M0-3.500l1 2.500 2.700.2-2 1.700.6 2.700L0 2.100l-2.300 1.500.6-2.700-2-1.700 2.700-.2z'}"/>`)}</g>`;
  };

  // 门上：停在十二点的金钟，两扇门各一半，合起来是一整只。左右对称，所以没有数字
  const halfClock = () => { const at = (r, a) => [200 + Math.cos(a) * r, 252 + Math.sin(a) * r].map(n1).join(' '), arc = r => `M200 ${252 - r}a${r} ${r} 0 0 0 0 ${2 * r}`; return `
    <defs><linearGradient id="dn" x1="1" x2="0" y2="1"><stop stop-color="#333f92"/><stop offset="1" stop-color="#141942"/></linearGradient></defs>
    <path fill="#c4707f" d="M178 330l-34 92 20-8 9 20 27-84zM196 334l-12 118 16-12v-108z"/><path fill="#8f4354" d="M178 330l-14 84 9 20 27-84z" opacity=".5"/><path fill="none" stroke="url(#foil)" stroke-width="2" d="M171 332l-23 82M190 340l-5 104"/>
    <g>${times(13, i => { const a = Math.PI * (.5 + (i + .5) / 13), b = .085; return `<path fill="${i % 2 ? '#e6bf72' : '#f6dfae'}" d="M${at(88, a - b)}L${at(i % 2 ? 128 : 114, a)}L${at(88, a + b)}z"/>`; })}</g>
    <path fill="#6b4519" d="${arc(102)}z"/><path fill="url(#foil)" d="${arc(99)}z"/><path fill="url(#dn)" d="${arc(84)}z"/><path fill="none" stroke="#fff1cc" stroke-opacity=".5" stroke-width="1.500" d="${arc(78)}"/>
    <g stroke-linecap="round" stroke="#f6dfae">${times(29, i => { const a = Math.PI * (.5 + (i + 1) / 30), big = (i + 1) % 5 === 0; return `<path stroke-width="${big ? 5 : 1.800}" d="M${at(big ? 60 : 67, a)}L${at(72, a)}"/>`; })}<path stroke-width="5" d="M200 192v-12M200 312v12"/></g>
    ${lamps(line(9, k => { const a = Math.PI * (.5 + (k * 8 + .5) / 9); return [200 + Math.cos(a) * 91.500, 252 + Math.sin(a) * 91.500]; }), 3)}
    <g fill="#fff" >${[[150, 226, 1.600], [168, 290, 1.300], [142, 268, 1.200], [176, 214, 1.200], [160, 254, 1]].map(([x, v, r], i) => `<circle class="tw" style="--d:${-i * .7}s" cx="${x}" cy="${v}" r="${r}"/>`).join('')}</g>
    <path fill="url(#foil)" d="M200 176l-7 26 3 54h4zM200 208l-9 14 5 34h4z"/><circle cx="200" cy="252" r="10" fill="url(#foil)"/><circle cx="200" cy="252" r="4.500" fill="#7a2b3f"/>
    ${fan(158, 344, 25, 'rose')}${fan(200, 354, 31, 'gold')}${fan(176, 160, 0.1, 'cream')}`; };

  // 门框：两串星星挂饰，两角是纸花和气球
  const swags = w => {
    const half = w / 2 - 30, sw = (x0, x1) => line(Math.round(half / 7), k => [x0 + (x1 - x0) * k, 12 + Math.sin(k * Math.PI) * 22]), a = sw(14, half), b = sw(w - 14, w - half), pts = s => 'M' + s.map(p => p.map(n1).join(' ')).join('L');
    const hang = s => s.filter((_, i) => i % 3 === 2 && i < s.length - 1).map(([x, y], i) => { const l = 9 + (i % 2) * 7; return `<g class="swing" style="transform-origin:${n1(x)}px ${n1(y)}px;animation-delay:${-i * .6}s"><path stroke="#c99a4e" stroke-width="1.300" d="M${n1(x)} ${n1(y)}v${l}"/>${i % 2 ? `<circle cx="${n1(x)}" cy="${n1(y + l + 6)}" r="6" fill="${['#2b3476', '#d98394'][i >> 1 & 1]}"/><circle cx="${n1(x)}" cy="${n1(y + l + 6)}" r="6" fill="url(#ball)"/>` : star(x, y + l + 7, 9, '#f3d08a') + star(x, y + l + 7, 5, '#fff3cf')}</g>`; }).join('');
    const ball = (x, y, c, k) => `<g class="puff" style="--d:${-k}s"><path fill="none" stroke="#c9a062" stroke-width="1.200" d="M${x} ${y + 15}q5 20-2 40"/><ellipse cx="${x}" cy="${y}" rx="13" ry="15.500" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="13" ry="15.500" fill="url(#ball)"/><path fill="${c}" d="M${x - 3} ${y + 18}h6l-3-4z"/></g>`;
    const corner = s => { const X = v => s > 0 ? v : w - v; return `<path fill="none" stroke="url(#foil)" stroke-width="2" stroke-linecap="round" d="M${X(13)} 24q${s * 9} 16 0 32t0 34 0 26"/><path fill="none" stroke="#d98394" stroke-width="2.600" stroke-linecap="round" d="M${X(8)} 26q${-s * 7} 14 1 26t0 28"/>${ball(X(8), 62, '#d98394', 1.200)}${ball(X(22), 48, '#2b3476', .4)}${ball(X(9), 38, '#e3b45f', 2)}${fan(X(34), 14, 15, 'rose')}${fan(X(14), 13, 20, 'night')}${star(X(14), 13, 7, '#f6dfae')}`; };
    return `<svg width="${w}" height="140" viewBox="0 0 ${w} 140"><g fill="none" stroke-linecap="round"><path stroke="#6b4519" stroke-width="4" d="${pts(a)}${pts(b)}"/><path stroke="url(#foil)" stroke-width="2.600" d="${pts(a)}${pts(b)}"/></g>${lamps([...a, ...b].filter((_, i) => i % 3 === 0), 2.600)}${hang(a)}${hang(b)}${fan(half, 14, 12, 'gold')}${fan(w - half, 14, 12, 'gold')}${corner(1)}${corner(-1)}</svg>`;
  };

  SKINS.newyear = {
    from: '12-26', to: '01-03',
    trip: 'christmas',   // 第一次换上时先穿着这一套，点了更新再穿过时空隧道，见 main.js 的 trip
    scenes: { attic: 'newyearAttic' }, banner: () => 'Happy New Year', wreath: halfClock, garland: swags,
    note: () => { const d = new Date(), y = NY.year(d), left = Math.round((new Date(y, 0, 1) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return ['黄', left > 0 ? `离 ${y} 年还有 ${left} 天` : `${y} 年的第 ${1 - left} 天`]; },   // 小黑板上多写的一行
  };
}
