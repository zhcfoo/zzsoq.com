/* 顶楼的三间房：左边常用工具，中间阁楼，右边过去的装修。还有墙上的小黑板。
   小黑板写什么、有哪些工具，都在 index.html 开头改。 */

// 过去的顶楼，挂在右边房间的墙上。after：这一天过去之后才挂出来；正在用的那套不挂
const PAST = [
  { skin: 'normal', name: '木阁楼' },
  { skin: 'christmas', name: '2026 圣诞', after: '2026-12-26' },
];

// 给一段图里的编号都加前缀，这样同一页放好几幅画也不会互相串色
const scoped = (svg, pre) => {
  const ids = new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  return svg.replace(/\bid="([^"]+)"/g, (_, i) => `id="${pre}${i}"`).replace(/url\(#([^)]+)\)/g, (m, i) => ids.has(i) ? `url(#${pre}${i})` : m).replace(/href="#([^"]+)"/g, (m, i) => ids.has(i) ? `href="#${pre}${i}"` : m);
};

// ---------- 小黑板 ----------
const dayMs = 864e5, midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const boardLines = () => {
  const now = midnight(new Date()), at = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const born = at(DAYS.birthday); let next = new Date(now.getFullYear(), born.getMonth(), born.getDate()); if (next < now) next = new Date(now.getFullYear() + 1, born.getMonth(), born.getDate());
  const left = Math.round((next - now) / dayMs), age = next.getFullYear() - born.getFullYear();
  const words = { 今天: `${now.getMonth() + 1}月${now.getDate()}日 星期${'日一二三四五六'[now.getDay()]}`, 在一起: Math.round((now - at(DAYS.together)) / dayMs) + 1, 生日: left ? `离 ${age} 岁生日还有 ${left} 天` : `今天 ${age} 岁生日` };
  return BOARD.lines.map(l => { const [color, text] = Array.isArray(l) ? l : ['', l]; return [color, String(text).replace(/\{([^}]+)\}/g, (m, k) => words[k] ?? m)]; });
};
const CHALK = { 白: '#f6f3ea', 黄: '#ffe38f', 粉: '#ffb9c6', 蓝: '#a9dcf2', 绿: '#b9e6b0' };
const escText = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// 墙上的缩略版，中心在 (x, y)
const boardThumb = (x, y) => {
  const L = boardLines().slice(0, 4);
  return `<g id="board" transform="translate(${x} ${y})"><path fill="none" stroke="#7a5230" stroke-width="1.500" d="M-20-34L0-46l20 12"/><circle cy="-46" r="2.500" fill="url(#foil)"/><path fill="#000" opacity=".2" d="M-45-29h96v68h-96z"/><rect x="-49" y="-35" width="98" height="70" rx="3" fill="#9a6a40"/><path fill="#c08a5a" d="M-49-32q0-3 3-3h92q3 0 3 3l-5 2h-88z"/><rect x="-44" y="-30" width="88" height="60" fill="#2f4038"/><path fill="#fff" opacity=".05" d="M-44-30h60L-20 30h-24z"/>
    <g font-family="Chalk,cursive" text-anchor="middle"><text y="-15" font-size="13" fill="${CHALK.黄}">${escText(BOARD.title)}</text>${L.map(([c, t], i) => `<text y="${-1 + i * 10}" font-size="8.500" fill="${CHALK[c] || CHALK.白}">${escText(t)}</text>`).join('')}</g><path fill="#7a5230" d="M-30 35h60v4h-60z"/><path fill="#fff" d="M-22 32.500h9v3h-9z"/><path fill="#ffb9c6" d="M-8 32.500h7v3h-7z"/></g>`;
};
const DOODLE = {
  normal: `<path d="M14 16c-10-8-3-16 0-9 3-7 10 1 0 9zM30 30c-7-6-2-11 0-6 2-5 7 0 0 6z"/><path d="M286 14l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/><path d="M20 176q8-10 16 0t16 0M282 170a9 9 0 1 0 .1 0M282 164v-7M282 194v-7M294 177h7M263 177h7"/>`,
  christmas: `<path stroke="#b9e6b0" d="M28 8L14 28h8L10 46h36L34 28h8zM24 46v9h8v-9"/><path stroke="#ffe38f" d="M28 3v5M24 5h8"/><path d="M286 12v28M274 19l24 14M298 19l-24 14M280 14l6 6 6-6M280 38l6-6 6 6"/><path stroke="#ffb9c6" d="M16 192v-22a9 9 0 0 1 18 0v4M16 184l6-4M16 176l5-4"/><path d="M286 198a9 9 0 1 0-.1 0M286 180a6 6 0 1 0-.1 0"/><path stroke="#ffb9c6" d="M280 180h12"/>`,
};
const boardBig = skin => `<div class="slate"><div class="face"><svg viewBox="0 0 310 200" preserveAspectRatio="none" fill="none" stroke="#f6f3ea" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85">${DOODLE[skin] || DOODLE.normal}</svg><h2>${escText(BOARD.title)}</h2>${boardLines().map(([c, t]) => `<p style="color:${CHALK[c] || CHALK.白}">${escText(t)}</p>`).join('')}</div><div class="ledge"><i></i><i></i><i></i></div></div>`;

// ---------- 左边：工具间 ----------
SCENES.toolroom = () => `
  <defs><linearGradient id="tw" x2="0" y2="1"><stop stop-color="#e2b987"/><stop offset="1" stop-color="#c98f5f"/></linearGradient><linearGradient id="tr" x2="0" y2="1"><stop stop-color="#6b3f2c"/><stop offset="1" stop-color="#8a5639"/></linearGradient><linearGradient id="tb" x2="0" y2="1"><stop stop-color="#b57d4e"/><stop offset="1" stop-color="#8f5a34"/></linearGradient></defs>
  <path fill="url(#tw)" d="M0 0h480v370H0z"/><g stroke="#b07a4c" stroke-opacity=".55" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g>
  <path fill="url(#tr)" d="M0 0h420L-20 270z"/><g stroke="#4f2c1e" stroke-width="2" stroke-opacity=".7">${times(6, i => `<path d="M${360 - i * 62} 0L-20 ${232 - i * 42}"/>`)}</g><path fill="none" stroke="#a86d45" stroke-width="15" d="M-24 276L440-12"/>
  <g transform="translate(0 12)"><path fill="#5a3a26" opacity=".25" d="M194 108h232v146H194z"/><rect x="188" y="102" width="232" height="146" rx="3" fill="#a87545"/><rect x="194" y="108" width="220" height="134" fill="#dcb98c"/><g fill="#a87f55">${times(8, r => times(14, c => `<circle cx="${204 + c * 15.500}" cy="${118 + r * 16}" r="1.300"/>`))}</g>
  <g><path fill="#8a5639" d="M212 142h7v76h-7z"/><path fill="#7d8790" d="M200 126h30q6 0 6 7l-3 11h-33z"/><path fill="#fff" opacity=".35" d="M202 128h28v3h-28z"/>
    <path fill="#c8ced4" d="M252 126l44 78-10 6-34-60z"/><path fill="none" stroke="#7d8790" stroke-width="1" d="M286 208l-3-6-3 2-3-6-3 2-3-6-3 2-3-6-3 2-3-6-3 2-3-6"/><path fill="#b0452f" d="M246 118h20l6 16-14 12-14-10zm6 6l3 8 6-4z" fill-rule="evenodd"/>
    <path fill="#8b949c" d="M314 122a13 13 0 0 1 22 0l-7 8h-8zM321 130h8v62h-8zM314 200a13 13 0 0 0 22 0l-7-10h-8z"/>
    <path fill="#d9a441" d="M352 168h12v42q-6 5-12 0z"/><path fill="#8b949c" d="M356 122h4v46h-4z"/><path fill="#c8202f" d="M382 122h12v34h-12z"/><path fill="#f0dfc8" d="M380 156h16l-2 26q-6 6-12 0z"/><path fill="#e08fb1" d="M381 172h14l-1 10q-6 6-12 0z"/></g></g>
  <path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
  <ellipse cx="290" cy="396" rx="170" ry="10" fill="#4a1a14" opacity=".28"/><path fill="#7a4a2c" d="M150 312h16v84h-16zM414 312h16v84h-16z"/><path fill="#94613a" d="M178 312h96v58h-96zM306 312h96v58h-96z"/><path fill="none" stroke="#7a4a2c" stroke-width="2" d="M178 341h96M306 341h96"/><g fill="url(#foil)"><circle cx="226" cy="327" r="4"/><circle cx="226" cy="356" r="4"/><circle cx="354" cy="327" r="4"/><circle cx="354" cy="356" r="4"/></g><path fill="url(#tb)" d="M138 296h304v18H138z"/><path fill="#d9a878" d="M138 296h304v5H138z"/>
  <path fill="#c8202f" d="M322 262h76v34h-76z"/><path fill="url(#round)" d="M322 262h76v34h-76z"/><path fill="none" stroke="#7d8790" stroke-width="5" d="M344 262v-10h32v10"/><path fill="#8e1420" d="M322 274h76v4h-76z"/><path fill="url(#foil)" d="M354 270h12v11h-12z"/>
  <path fill="#2f7f52" d="M282 270h26v26h-26z"/><path fill="url(#round)" d="M282 270h26v26h-26z"/><path stroke="#d9a441" stroke-width="4" d="M288 270l-3-22"/><path stroke="#c8202f" stroke-width="4" d="M296 270v-26"/><path stroke="#5bb7c4" stroke-width="4" d="M303 270l4-20"/>
  <path fill="#6b3f2c" d="M172 290h40v6h-40z"/><path fill="none" stroke="#6b3f2c" stroke-width="5" stroke-linejoin="round" d="M192 290l-10-32 26-22"/><circle cx="222" cy="262" r="44" fill="url(#glow)" opacity=".8"/><path fill="#d9a441" d="M200 226l26 6-6 22-28-10z"/><path fill="#fff0b8" d="M226 232l-6 22 8 2q8-10 4-22z"/>
  <path fill="#e9c79b" d="M240 286q16-10 26 2l-4 8h-24z"/><path fill="none" stroke="#c99a68" stroke-width="2" d="M246 288q7-5 13 1"/>`;

// ---------- 右边：过去的装修 ----------
SCENES.gallery = () => `
  <defs><linearGradient id="gw1" x2="0" y2="1"><stop stop-color="#e2b987"/><stop offset="1" stop-color="#c98f5f"/></linearGradient><linearGradient id="gr1" x2="0" y2="1"><stop stop-color="#6b3f2c"/><stop offset="1" stop-color="#8a5639"/></linearGradient></defs>
  <path fill="url(#gw1)" d="M0 0h480v370H0z"/><g stroke="#b07a4c" stroke-opacity=".55" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g>
  <path fill="url(#gr1)" d="M480 0H60l440 270z"/><g stroke="#4f2c1e" stroke-width="2" stroke-opacity=".7">${times(6, i => `<path d="M${120 + i * 62} 0L500 ${232 - i * 42}"/>`)}</g><path fill="none" stroke="#a86d45" stroke-width="15" d="M504 276L40-12"/>
  <path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g>
  <ellipse cx="240" cy="436" rx="130" ry="10" fill="#4a1a14" opacity=".28"/><path fill="#7a4a2c" d="M146 402h12v34h-12zM322 402h12v34h-12z"/><path fill="#8a1428" d="M134 384q106-14 212 0v16H134z"/><path fill="#b52a40" d="M134 384q106-14 212 0v6q-106-12-212 0z"/><path fill="#94613a" d="M130 398h220v8H130z"/><g fill="url(#foil)">${times(9, i => `<circle cx="${146 + i * 23.500}" cy="399" r="1.800"/>`)}</g>
  <path fill="#c9724a" d="M52 392h40l-6 46H58z"/><path fill="#e08e63" d="M48 386h48v9H48z"/><path fill="#3f8a5a" d="M72 388C44 372 40 330 48 306 68 322 74 350 74 372 74 340 86 312 104 298 112 330 100 372 76 388z"/><path fill="none" stroke="#b9e0b4" stroke-opacity=".6" stroke-width="1.500" d="M72 386Q58 350 50 312M76 386Q92 346 102 304"/>`;

const chev = d => `<svg viewBox="0 0 12 12" width="13" height="13" fill="none" stroke="#7a2b3f" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d > 0 ? 'M4 1.500L8.500 6 4 10.500' : 'M8 1.500L3.500 6 8 10.500'}"/></svg>`;

const ROOMS = {
  tools: (tools, item) => `<div class="pane-room tools" aria-label="常用工具"><svg class="bg" viewBox="0 0 480 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENES.toolroom()}</svg><h2 class="sign-t">常用工具</h2>${tools.length ? `<div class="row shelf${tools.length === 4 || tools.length > 6 ? ' four' : ''}">${tools.map(t => item(t)).join('')}</div>` : '<p class="note-card">工具还在准备，先空着</p>'}<button class="side r" type="button" data-room="1">阁楼${chev(1)}</button></div>`,
  past: list => `<div class="pane-room past" aria-label="过去装修"><svg class="bg" viewBox="0 0 480 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENES.gallery()}</svg><h2 class="sign-t">过去装修</h2><div class="frames${list.length < 2 ? ' few' : ''}">${list.map((p, i) => { const sk = SKINS[p.skin], name = sk.scenes?.attic || 'attic'; return `<button class="frame" type="button" data-past="${p.skin}"><span><svg viewBox="0 0 480 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${scoped(SCENES[name]().replace('{{banner}}', () => sk.banner?.() || '').replace(/\{\{board[^}]*\}\}/, ''), `p${i}-`)}</svg></span><b>${escText(p.name)}</b></button>`; }).join('')}${times(Math.max(0, 3 - list.length), () => '<span class="frame none"><span></span><b>以后挂这里</b></span>')}</div><button class="side l" type="button" data-room="1">${chev(-1)}阁楼</button></div>`,
  list: skin => { const d = new Date(), today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; return PAST.filter(p => p.skin !== skin && (!p.after || today > p.after)); },
};
