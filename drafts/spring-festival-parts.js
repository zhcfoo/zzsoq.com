/* 草稿，网站没有用到：灯笼、中国结、绸花、祥云、门钉大门、饺子橘子。做春节皮肤时从这里拿。 */
/* 元旦皮肤：中国红 + 金色。灯笼、中国结、朱红大门；不要蓝紫、粉色、折纸扇和放射条纹（看着像日本风格）。
   春节再加春联、福字、生肖，和这套分开。年份自动算：12 月用下一年，1 月用当年 */
const NY = {
  year: (d = new Date()) => d.getFullYear() + (d.getMonth() === 11 ? 1 : 0),
  // 气球字：每个数字一笔画成，框是 40×60
  glyph: ['M20 9a12.500 21 0 0 1 0 42a12.500 21 0 0 1 0-42z', 'M11 17L22 9V51', 'M8 20C8 4 33 4 32 21C31 33 12 38 9 51H33', 'M9 14C18 4 33 9 31 20C30 28 22 29 18 29C26 29 34 33 32 43C30 54 14 54 8 45', 'M27 51V9L7 38H35', 'M31 9H12L10 28C20 22 33 27 32 39C31 53 14 54 8 45', 'M29 11C14 12 8 28 9 39C10 54 32 54 32 39C32 26 14 25 10 36', 'M8 10H33C24 22 18 36 17 51', 'M20 29C8 27 8 9 20 9S32 27 20 29C6 31 6 51 20 51S34 31 20 29z', 'M30 23C28 35 10 34 10 21C10 6 31 6 31 21C32 36 27 48 13 50'],
};
{
  const P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(n1).join(' ');
  const tassel = (y, l, w = 5) => `<circle cy="${y}" r="2.600" fill="#f0c763"/><path fill="#c8161f" d="M${-w / 2} ${y + 2.500}h${w}l1.500 ${l}h${-w - 3}z"/><path stroke="#8f0d16" stroke-width=".8" d="M-1.200 ${y + 5}l-.5 ${l - 3}M1.200 ${y + 5}l.5 ${l - 3}"/><path fill="#f0c763" d="M${-w / 2 - .5} ${y + 2.500}h${w + 1}v2.400h${-w - 1}z"/>`;
  // 灯笼：挂点在 (x, y)，s 是绳子长度
  const lantern = (x, y, k = 1, s = 8, d = 0) => `<g transform="translate(${n1(x)} ${n1(y)})"><g class="swing" style="transform-origin:0 0;animation-delay:${-d}s"><path stroke="#b8842e" stroke-width="1.400" d="M0 0v${s}"/><g transform="translate(0 ${s}) scale(${k})"><circle cy="22" r="34" fill="url(#glow)" opacity=".5"/><ellipse cy="22" rx="22" ry="18" fill="url(#lan)"/><g fill="none" stroke="#f6cf74" stroke-opacity=".75" stroke-width="1"><ellipse cy="22" rx="7" ry="18"/><ellipse cy="22" rx="15" ry="18"/></g><path fill="#fff" opacity=".22" d="M-15 12q5-7 13-8-8 5-10 13z"/><path fill="url(#foil)" d="M-10 1h20v5h-20zM-10 38h20v5h-20z"/>${tassel(46, 15)}</g></g></g>`;
  // 中国结：斜放的方格编绳，四周是绳圈，底下一条穗子
  const knot = (x, y, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path stroke="#c8161f" stroke-width="2.600" d="M0-32v14"/><g transform="rotate(45)" fill="none" stroke-linecap="round">${[['#8f0d16', 5.600], ['#dc2a30', 3.800], ['#ff8f7a', .9]].map(([c, w]) => `<g stroke="${c}" stroke-width="${w}">${[-8, 0, 8].map(v => `<path d="M${v}-13V13M-13 ${v}H13"/>`).join('')}<path d="M-8-13a4 4 0 0 1 8 0M0-13a4 4 0 0 1 8 0M-8 13a4 4 0 0 0 8 0M0 13a4 4 0 0 0 8 0M-13-8a4 4 0 0 0 0 8M-13 0a4 4 0 0 0 0 8M13-8a4 4 0 0 1 0 8M13 0a4 4 0 0 1 0 8"/></g>`).join('')}</g><circle cy="-20" r="3.200" fill="url(#foil)"/>${tassel(27, 24, 7)}</g>`;
  // 大红绸花：三层花瓣
  const silk = (x, y, r) => `<g transform="translate(${n1(x)} ${n1(y)})"><circle cy="${n1(r * .1)}" r="${n1(r)}" fill="#3a0508" opacity=".3"/>${[[1, 11, '#b3121c', 0], [.74, 9, '#d4222b', .3], [.46, 7, '#ec4a44', .1]].map(([m, n, c, o]) => times(n, i => { const a = o + i * 6.2832 / n, q = r * m * .56; return `<ellipse transform="rotate(${n1(a * 57.3)}) translate(${n1(r * m * .56)} 0)" rx="${n1(q * .86)}" ry="${n1(q * .62)}" fill="${c}" stroke="#8f0d16" stroke-opacity=".5" stroke-width=".9"/>`; })).join('')}<circle r="${n1(r * .16)}" fill="url(#foil)"/></g>`;
  // 祥云
  const cloud = (x, y, k = 1, f = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(k * f * 100) / 100} ${k})" fill="none" stroke-linecap="round"><path fill="#f3cf82" stroke="#b8842e" stroke-width="1.600" d="M-30 11H26a8.500 8.500 0 0 0 2-16.500 11 11 0 0 0-17-6.500 13.500 13.500 0 0 0-24 1 9.500 9.500 0 0 0-13 7.500A7.500 7.500 0 0 0-30 11z"/><path stroke="#a8701f" stroke-width="1.500" d="M22 5a4 4 0 1 0-4-4q0 6 7 7M-1 4a5.500 5.500 0 1 0-5.500-5.500q0 8 9 9M-20 6a3.500 3.500 0 1 0-3.500-3.500q0 5 6 5"/></g>`;
  const balloonDigit = (d, x, y, k, i) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><g class="puff" style="--d:${-i * .55}s"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#7a3d10" stroke-width="16.500" d="${NY.glyph[d]}"/><path stroke="url(#ng)" stroke-width="13.500" d="${NY.glyph[d]}"/><path stroke="#b67a2c" stroke-opacity=".55" stroke-width="3.500" transform="translate(3 3.200)" d="${NY.glyph[d]}"/><path stroke="#fff8e2" stroke-width="2.600" stroke-dasharray="17 9 5 12" transform="translate(-3 -3)" d="${NY.glyph[d]}"/></g></g></g>`;
  // 烟花：一朵用一圈光丝加光点，靠 CSS 从小开到大
  const burst = (x, y, r, c, d, c2 = '#fff6d8') => `<g transform="translate(${x} ${y})"><g class="burst" style="--d:${d}s"><g fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round">${times(14, i => { const a = i * Math.PI / 7; return `<path d="M${P(r * .34, a)}L${P(r * .86, a)}"/>`; })}</g><g fill="${c2}">${times(14, i => `<circle cx="${n1(Math.cos(i * Math.PI / 7) * r)}" cy="${n1(Math.sin(i * Math.PI / 7) * r)}" r="1.500"/>`)}</g></g></g>`;
  const orange = (x, y) => `<circle cx="${x}" cy="${y}" r="8.500" fill="#ef8a22"/><circle cx="${x}" cy="${y}" r="8.500" fill="url(#ball)"/>`;
  const jiaozi = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path fill="#fff6e2" stroke="#d6b98a" stroke-width="1" d="M-11 3Q-9-8 0-8T11 3Q0 8-11 3z"/><path fill="none" stroke="#d6b98a" stroke-width="1" stroke-linecap="round" d="M-7-4l1.500 3M-3-6.500l.8 3.500M1-7v3.500M5-6l-.8 3.200M8.500-3l-1.500 2.600"/></g>`;
  const wine = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path fill="#fff" opacity=".35" d="M-7-34h14q2 14-5.500 16v14l5 2.500h-13l5-2.500v-14Q-9-20-7-34z"/><path fill="#a5121f" d="M-7.200-28h14.400q0 8-7.200 9.500T-7.200-28z"/><path fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="1" d="M-7-34h14q2 14-5.500 16v14l5 2.500h-13l5-2.500v-14Q-9-20-7-34z"/></g>`;

  SCENES.newyearAttic = () => {
    const y = String(NY.year()), L = line(9, k => [214 - k * 196, 36 + k * 232]), R = L.map(([x, v]) => [480 - x, v]);
    const chain = s => line(30, k => { const q = k * 8, i = Math.min(7, Math.floor(q)), f = q - i, a = s[i], b = s[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(f * Math.PI) * 9]; });
    const swag = s => { const p = chain(s); return `<path fill="none" stroke="#8f0d16" stroke-width="5.500" stroke-linecap="round" d="M${p.map(q => q.map(n1).join(' ')).join('L')}"/><path fill="none" stroke="#d9252c" stroke-width="3.600" stroke-linecap="round" d="M${p.map(q => q.map(n1).join(' ')).join('L')}"/>` + lamps(p.filter((_, i) => i % 4 === 2), 2.700); };
    const hung = s => [[1, .74, 5], [3, .86, 6], [5, .74, 5], [7, .84, 6]].map(([i, k, l], n) => lantern(s[i][0], s[i][1], k, l, n * .9)).join('');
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
    ${swag(L)}${swag(R)}${hung(L)}${hung(R)}${silk(240, 26, 22)}
    ${knot(396, 256, .8)}
    {{board:240,302}}<path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
    <ellipse cx="240" cy="434" rx="186" ry="37" fill="#b3161f"/><ellipse cx="240" cy="434" rx="168" ry="31" fill="none" stroke="#f0c763" stroke-width="3.500"/><ellipse cx="240" cy="434" rx="156" ry="27" fill="none" stroke="#f0c763" stroke-width="1.200"/>${cloud(150, 440, .62)}${cloud(330, 440, .62, -1)}
    <g class="xbanner"><path fill="#8a0f1c" d="M138 214l-26 6 13 18-12 18 32-4zM342 214l26 6-13 18 12 18-32-4z"/><path fill="url(#nr)" d="M128 207q112 24 224 0v42q-112 24-224 0z"/><path fill="none" stroke="url(#foil)" stroke-width="2.400" d="M129 212q111 24 222 0M129 244q111 24 222 0"/><path id="bp" fill="none" d="M120 238q120 26 240 0"/><text fill="#ffe9ad" font-family="Great Vibes,cursive" font-size="31" text-anchor="middle"><textPath href="#bp" startOffset="50%">{{banner}}</textPath></text></g>
    ${clock}
    <ellipse cx="370" cy="414" rx="62" ry="8" fill="#4a1a14" opacity=".4"/><path fill="#c01b25" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="url(#round)" d="M314 352q56 13 112 0l8 58q-64 17-128 0z"/><path fill="none" stroke="#7d0d17" stroke-opacity=".55" stroke-width="2" d="M334 357l-7 56M356 359l-3 59M384 359l3 59M406 357l7 56"/><path fill="none" stroke="#f0c763" stroke-width="3" d="M307 404q63 17 126 0"/><ellipse cx="370" cy="351" rx="57" ry="8.500" fill="#d9434a"/><ellipse cx="370" cy="350" rx="54" ry="7" fill="#c8252d"/>
    ${orange(389, 341)}${orange(405, 341)}${orange(397, 328)}<path fill="#3f8a4a" d="M397 320q3-9 12-8-2 8-12 8zM397 320q-5-6-11-4 3 6 11 4z"/>
    <ellipse cx="350" cy="349" rx="32" ry="6" fill="#fff"/><ellipse cx="350" cy="347.500" rx="27" ry="4.500" fill="#f2e6d6"/>${jiaozi(334, 343, -8)}${jiaozi(351, 344)}${jiaozi(367, 343, 8)}${jiaozi(342, 336, 6)}${jiaozi(359, 336, -6)}${jiaozi(350, 329)}
    <g class="steam" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65"><path d="M338 322q-4-6 0-11t0-10"/><path d="M350 316q-4-6 0-11t0-10"/><path d="M362 322q-4-6 0-11t0-10"/></g>
    ${wine(316, 350, 7)}${wine(424, 350, -7)}
    ${parcel(78, 432, 40, 30, '#d9252c', '#f3cf82')}
    ${[...y].map((d, i) => balloonDigit(d, 119 + i * 46.500, 338, 1.240, i)).join('')}
    ${parcel(318, 440, 34, 24, '#f0c763', '#c8161f')}
    <g>${times(34, i => { const x = 66 + (i * 97) % 350, v = 384 + (i * 53) % 82; return `<path fill="${bits[i % 5]}" transform="translate(${x} ${v}) rotate(${i * 47})" d="${i % 3 ? 'M-3-1.500h6v3h-6z' : 'M0-2.600a2.600 2.600 0 1 0 .1 0'}"/>`; })}</g>
    <g class="conf">${times(20, i => `<path style="--x:${70 + (i * 71) % 340}px;--d:${-i * .83}s;--t:${8 + i % 5}s;--r:${200 + i * 60}deg" fill="${bits[(i * 3) % 5]}" d="M-3-1.600h6v3.200h-6z"/>`)}</g>`;
  };

  // 朱红大门：整扇盖住原来的金门。门钉、门环，左右各贴一张斗方，合起来是“元旦”。right 那扇是镜像的，字要翻回来
  const gate = right => { const stud = (x, y) => `<circle cx="${x}" cy="${y + 2}" r="8.500" fill="#5e0a10" opacity=".5"/><circle cx="${x}" cy="${y}" r="8" fill="url(#foil)"/><circle cx="${x}" cy="${y}" r="8" fill="url(#ball)"/>`; return `
    <defs><linearGradient id="gd"><stop stop-color="#8f1019"/><stop offset=".3" stop-color="#c41f28"/><stop offset=".75" stop-color="#b3161f"/><stop offset="1" stop-color="#8a0f18"/></linearGradient></defs>
    <path fill="url(#gd)" d="M-40-20h240v560H-40z"/><g stroke="#7a0c15" stroke-width="1.600" opacity=".55">${times(5, i => `<path d="M${i * 44 - 6}-20v560"/>`)}</g><path fill="none" stroke="url(#foil)" stroke-width="3" d="M14 34h172v452H14z"/><path fill="none" stroke="#f0c763" stroke-opacity=".55" stroke-width="1" d="M20 40h160v440H20z"/>
    ${[62, 372, 408, 444].map(y => [40, 80, 120, 160].map(x => stud(x, y)).join('')).join('')}
    <g transform="translate(100 262)"><path fill="#4a060c" opacity=".35" d="M0-60L63 4 0 68-63 4z"/><path fill="#d9252c" d="M0-63L63 0 0 63-63 0z"/><path fill="none" stroke="#f3cf82" stroke-width="3" d="M0-56L56 0 0 56-56 0z"/><path fill="none" stroke="#f3cf82" stroke-width="1" d="M0-50L50 0 0 50-50 0z"/><text ${right ? 'transform="scale(-1 1)" ' : ''}y="19" text-anchor="middle" font-family="Site Serif,serif" font-weight="600" font-size="54" fill="#ffe1a0">${right ? '旦' : '元'}</text></g>
    <g transform="translate(172 330)"><circle r="13" fill="url(#foil)"/><circle r="13" fill="url(#ball)"/><circle r="5" fill="#8f0d16"/><circle cy="13" r="12" fill="none" stroke="#7a4a14" stroke-width="5"/><circle cy="12.500" r="12" fill="none" stroke="#f0c763" stroke-width="3.200"/></g>`; };

  // 门框：红绸从两角垂到中间，挂小灯笼；两角是大灯笼和绸花
  const drape = w => {
    const half = w / 2 - 14, sw = (x0, x1) => line(Math.round(half / 6), k => [x0 + (x1 - x0) * k, 10 + Math.sin(k * Math.PI) * 20]), a = sw(12, half), b = sw(w - 12, w - half);
    const cloth = s => { const up = s.map(([x, y]) => `${n1(x)} ${n1(y - 7)}`), down = [...s].reverse().map(([x, y], i, l) => { const k = i / (l.length - 1); return `${n1(x)} ${n1(y + 5 + Math.sin(k * Math.PI) * 7)}`; }); return `<path fill="url(#red1)" stroke="#8f0d16" stroke-width="1" d="M${up.join('L')}L${down.join('L')}z"/><path fill="none" stroke="#ff9a86" stroke-opacity=".55" stroke-width="1.400" d="M${s.map(([x, y]) => `${n1(x)} ${n1(y - 2)}`).join('L')}"/><path fill="none" stroke="#7d0d17" stroke-opacity=".5" stroke-width="1.300" d="M${s.map(([x, y], i) => `${n1(x)} ${n1(y + 3 + Math.sin(i / (s.length - 1) * Math.PI) * 3)}`).join('L')}"/><path fill="none" stroke="#f0c763" stroke-width="1.800" d="M${down.join('L')}"/>`; };
    const hang = s => [.27, .5, .73].map((k, i) => { const [x, y] = s[Math.round(k * (s.length - 1))]; return lantern(x, y + 11, i === 1 ? .5 : .42, 3, i * .8); }).join('');
    const corner = s => { const X = v => s > 0 ? v : w - v; return `<path fill="url(#red1)" stroke="#8f0d16" stroke-width="1" d="M${X(6)} 18l${-s * 4} 74 ${s * 8}-7 ${s * 7} 8 ${s * 3}-74z"/><path fill="none" stroke="#f0c763" stroke-width="1.500" d="M${X(6) - s * 4} 92l${s * 8}-7 ${s * 7} 8"/>${silk(X(15), 14, 19)}`; };
    return `<svg width="${w}" height="140" viewBox="0 0 ${w} 140">${cloth(a)}${cloth(b)}${hang(a)}${hang(b)}${corner(1)}${corner(-1)}${silk(w / 2, 11, 17)}</svg>`;
  };

  SKINS.newyear = {
    from: '12-26', to: '01-03',
    trip: 'christmas', edition: 2,   // trip：第一次换上时先穿着这一套，点了更新再穿过时空隧道，见 main.js 的 trip。edition 加一，大家会再走一次
    scenes: { attic: 'newyearAttic' }, banner: () => 'Happy New Year', wreath: gate, garland: drape,
    note: () => { const d = new Date(), y = NY.year(d), left = Math.round((new Date(y, 0, 1) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return ['黄', left > 0 ? `离 ${y} 年还有 ${left} 天` : `${y} 年的第 ${1 - left} 天`]; },   // 小黑板上多写的一行
  };
  NY.lantern = lantern; NY.cloud = cloud; NY.knot = knot;
}
