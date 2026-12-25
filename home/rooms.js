/* 顶楼左右两边：往右滑是常用工具（像手机的应用抽屉），往左滑是过去的装修（像苹果的后台卡片）。还有墙上的小黑板。
   小黑板写什么、有哪些工具，都在 index.html 开头改。 */

// 顶楼用过的样子，从旧到新。after：这一天过去之后才进“过去装修”；正在用的那套总是排第一张
const PAST = [
  { skin: 'normal', name: '木阁楼' },
  { skin: 'christmas', name: '2026 圣诞', after: '2026-12-25' },
  { skin: 'newyear', name: '2027 元旦', after: '2027-01-03' },
];

// 给一段图里的编号都加前缀，这样同一页放好几幅画也不会互相串色
const scoped = (svg, pre) => {
  const ids = new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  return svg.replace(/\bid="([^"]+)"/g, (_, i) => `id="${pre}${i}"`).replace(/url\(#([^)]+)\)/g, (m, i) => ids.has(i) ? `url(#${pre}${i})` : m).replace(/href="#([^"]+)"/g, (m, i) => ids.has(i) ? `href="#${pre}${i}"` : m);
};

// ---------- 小黑板 ----------
const dayMs = 864e5, midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const boardLines = skin => {   // skin：节日皮肤可以多写一行（note）
  const now = midnight(new Date()), at = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const born = at(DAYS.birthday); let next = new Date(now.getFullYear(), born.getMonth(), born.getDate()); if (next < now) next = new Date(now.getFullYear() + 1, born.getMonth(), born.getDate());
  const left = Math.round((next - now) / dayMs), age = next.getFullYear() - born.getFullYear();
  const words = { 今天: `${now.getMonth() + 1}月${now.getDate()}日 星期${'日一二三四五六'[now.getDay()]}`, 在一起: Math.round((now - at(DAYS.together)) / dayMs) + 1, 生日: left ? `离 ${age} 岁生日还有 ${left} 天` : `今天 ${age} 岁生日` };
  const more = SKINS[skin]?.note?.(); return [...BOARD.lines.slice(0, 1), ...(more ? [more] : []), ...BOARD.lines.slice(1)].map(l => { const [color, text] = Array.isArray(l) ? l : ['', l]; return [color, String(text).replace(/\{([^}]+)\}/g, (m, k) => words[k] ?? m)]; });
};
const CHALK = { 白: '#f6f3ea', 黄: '#ffe38f', 粉: '#ffb9c6', 蓝: '#a9dcf2', 绿: '#b9e6b0' };
const escText = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// 墙上的缩略版，中心在 (x, y)
const boardThumb = (x, y, skin) => {
  const L = boardLines(skin).slice(0, 4);
  return `<g id="board" transform="translate(${x} ${y})"><path fill="none" stroke="#7a5230" stroke-width="1.500" d="M-20-34L0-46l20 12"/><circle cy="-46" r="2.500" fill="url(#foil)"/><path fill="#000" opacity=".2" d="M-45-29h96v68h-96z"/><rect x="-49" y="-35" width="98" height="70" rx="3" fill="#9a6a40"/><path fill="#c08a5a" d="M-49-32q0-3 3-3h92q3 0 3 3l-5 2h-88z"/><rect x="-44" y="-30" width="88" height="60" fill="#2f4038"/><path fill="#fff" opacity=".05" d="M-44-30h60L-20 30h-24z"/>
    <g font-family="Chalk,cursive" text-anchor="middle"><text y="-15" font-size="13" fill="${CHALK.黄}">${escText(BOARD.title)}</text>${L.map(([c, t], i) => `<text y="${-1 + i * 10}" font-size="8.500" fill="${CHALK[c] || CHALK.白}">${escText(t)}</text>`).join('')}</g><path fill="#7a5230" d="M-30 35h60v4h-60z"/><path fill="#fff" d="M-22 32.500h9v3h-9z"/><path fill="#ffb9c6" d="M-8 32.500h7v3h-7z"/></g>`;
};
const DOODLE = {
  normal: `<path d="M14 16c-10-8-3-16 0-9 3-7 10 1 0 9zM30 30c-7-6-2-11 0-6 2-5 7 0 0 6z"/><path d="M286 14l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/><path d="M20 176q8-10 16 0t16 0M282 170a9 9 0 1 0 .1 0M282 164v-7M282 194v-7M294 177h7M263 177h7"/>`,
  newyear: `<path stroke="#ffe38f" d="M28 14v-9M28 34v9M18 24H9M38 24h9M21 17l-6-6M35 17l6-6M21 31l-6 6M35 31l6 6"/><path stroke="#ffb9c6" d="M284 10v8M284 34v8M272 26h-6M302 26h-6M275 17l-4-4M293 17l4-4M275 35l-4 4M293 35l4 4"/><path d="M14 158h16q0 11-8 12t-8-12zM22 170v16M16 187h12"/><path stroke="#ffe38f" d="M16 162h12M34 152l3-4M37 160h5"/><path d="M286 160a17 17 0 1 0 .1 0M286 177v-11M286 177l7 4"/>`,
  christmas: `<path stroke="#b9e6b0" d="M28 8L14 28h8L10 46h36L34 28h8zM24 46v9h8v-9"/><path stroke="#ffe38f" d="M28 3v5M24 5h8"/><path d="M286 12v28M274 19l24 14M298 19l-24 14M280 14l6 6 6-6M280 38l6-6 6 6"/><path stroke="#ffb9c6" d="M16 192v-22a9 9 0 0 1 18 0v4M16 184l6-4M16 176l5-4"/><path d="M286 198a9 9 0 1 0-.1 0M286 180a6 6 0 1 0-.1 0"/><path stroke="#ffb9c6" d="M280 180h12"/>`,
};
const boardBig = skin => `<div class="slate"><div class="face"><svg viewBox="0 0 310 200" preserveAspectRatio="none" fill="none" stroke="#f6f3ea" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85">${DOODLE[skin] || DOODLE.normal}</svg><h2>${escText(BOARD.title)}</h2>${boardLines(skin).map(([c, t]) => `<p style="color:${CHALK[c] || CHALK.白}">${escText(t)}</p>`).join('')}</div><div class="ledge"><i></i><i></i><i></i></div></div>`;

// ---------- 左边：常用工具，应用抽屉 ----------
// 图标都是 24×24 的白色线条；c 是底色。工具没写 icon 时用 link
const APP = {
  photo: { c: ['#ffb27a', '#f0697f'], d: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.500" cy="10" r="1.600"/><path d="M4 17l5-4.500 3.500 3 3-2.500 5 4"/>' },
  convert: { c: ['#7cc6e6', '#4a86d8'], d: '<path d="M13 3H7a2 2 0 0 0-2 2v5M13 3l5 5M13 3v5h5M18 8v11a2 2 0 0 1-2 2h-3"/><path d="M3 15h7l-2.500-2.500M10 19H3l2.500 2.500"/>' },
  pdf: { c: ['#ff8f7d', '#d9434f'], d: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>' },
  idphoto: { c: ['#8fd3c6', '#3d978a'], d: '<rect x="4" y="3" width="16" height="18" rx="2.500"/><circle cx="12" cy="10" r="2.800"/><path d="M7 18c.4-3 2.400-4.500 5-4.500s4.600 1.500 5 4.500"/>' },
  shrink: { c: ['#f8c777', '#df8a35'], d: '<path d="M9.500 4v5.500H4M14.500 4v5.500H20M9.500 20v-5.500H4M14.500 20v-5.500H20"/><path d="M9.500 9.500L4 4M14.500 9.500L20 4M9.500 14.500L4 20M14.500 14.500L20 20"/>' },
  music: { c: ['#f79ac0', '#c94f8f'], d: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>' },
  movie: { c: ['#a99be8', '#6a55bd'], d: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>' },
  calendar: { c: ['#ffa7a0', '#d95468'], d: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6"/>' },
  message: { c: ['#8fdcb0', '#3fa878'], d: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 10h8M8 13h5"/>' },
  map: { c: ['#a5dba0', '#3f9d8a'], d: '<path d="M12 21c-5-5.500-7-8.500-7-11.500a7 7 0 0 1 14 0c0 3-2 6-7 11.500z"/><circle cx="12" cy="9.500" r="2.500"/>' },
  heart: { c: ['#ffa3b5', '#d9486b'], d: '<path d="M12 20C5 15.500 3 12 3 8.800A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 9 1.800C21 12 19 15.500 12 20z"/>' },
  book: { c: ['#f3cf86', '#d39436'], d: '<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>' },
  weather: { c: ['#9ad4f2', '#5a9fe0'], d: '<circle cx="8.500" cy="8.500" r="3.500"/><path d="M8.500 2.500v1M2.500 8.500h1M4.300 4.300l.7.7M12.700 4.300l-.7.7M10 19h7.500a3.500 3.500 0 0 0 .4-7A5 5 0 0 0 8.500 13.500 2.800 2.800 0 0 0 10 19z"/>' },
  translate: { c: ['#86d3d6', '#3b8fa8'], d: '<path d="M3 6h9M7.500 4v2M10 6c-.8 4-3.500 7-7 8.500M5 9c1 2.500 3 4.500 6 5.500M12 21l4.500-11L21 21M13.500 17.500h6"/>' },
  shop: { c: ['#ffc07a', '#e8813a'], d: '<path d="M5 8h14l1 12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM8.500 11V7a3.500 3.500 0 0 1 7 0v4"/>' },
  food: { c: ['#ffb38a', '#dd6a4a'], d: '<path d="M7 3v7a2.500 2.500 0 0 1-2.500 0M4.500 3v7M9.500 3v7A2.500 2.500 0 0 1 7 12.500V21M17 3c-2.500 1.500-3 5-3 9h3zm0 9v9"/>' },
  note: { c: ['#ffe08f', '#e0a63c'], d: '<path d="M5 3h14a1 1 0 0 1 1 1v11l-6 6H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 21v-6h6M8 8h8M8 12h5"/>' },
  cloud: { c: ['#b6c8f2', '#6f86d6'], d: '<path d="M7 19a4.500 4.500 0 0 1-.6-9A6 6 0 0 1 18 9.500 4.800 4.800 0 0 1 17 19zM12 17v-6M9.500 13L12 10.500l2.500 2.500"/>' },
  link: { c: ['#d9b8c4', '#a86f88'], d: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>' },
};
const appIcon = (t, i) => {
  const a = APP[t.icon] || APP.link, out = /^https?:/.test(t.path || '');
  const inner = `<span style="background:linear-gradient(145deg,${a.c[0]},${a.c[1]})"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a.d}</svg></span><b>${escText(t.name)}</b>`;
  return t.path ? `<a class="app" href="${escText(t.path)}"${out ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>` : `<button class="app soon" type="button">${inner}</button>`;
};

// ---------- 右边：过去装修，半重叠的后台卡片 ----------
const cardArt = (skin, i) => { const sk = SKINS[skin], name = sk.scenes?.attic || 'attic'; return `<svg viewBox="0 0 480 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scoped(SCENES[name]().replace('{{banner}}', () => sk.banner?.() || '').replace(/\{\{board:([\d.]+),([\d.]+)\}\}/, (_, x, y) => boardThumb(+x, +y)), `p${i}-`)}</svg>`; };

const chev = d => `<svg viewBox="0 0 12 12" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d > 0 ? 'M4 1.500L8.500 6 4 10.500' : 'M8 1.500L3.500 6 8 10.500'}"/></svg>`;

const ROOMS = {
  tools: tools => `<div class="pane-room drawer" aria-label="常用工具"><header><h2>常用工具</h2><button type="button" data-room="1">阁楼${chev(1)}</button></header><div class="apps">${tools.map(appIcon).join('')}</div><p class="toast" role="status"></p></div>`,
  // 第一张是现在这套，往后越来越旧
  list: now => { const d = new Date(), today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; return [PAST.find(p => p.skin === now) || { skin: now, name: '现在' }, ...PAST.filter(p => p.skin !== now && (!p.after || today > p.after)).reverse()]; },
  past: (list, seeing) => `<div class="pane-room switcher" aria-label="过去装修"><header><button type="button" data-room="1">${chev(-1)}阁楼</button><h2>过去装修</h2></header><div class="pile"><div class="stage">${list.map((p, i) => `<button class="card" type="button" data-past="${p.skin}" style="z-index:${50 - i}"><em><i>${cardArt(p.skin, 'i' + i)}</i>${escText(p.name)}${i === 0 ? '<u>现在</u>' : p.skin === seeing ? '<u>正在看</u>' : ''}</em><span>${cardArt(p.skin, i)}</span></button>`).join('')}</div><div class="track" style="width:calc(100% + ${(list.length - 1) * 60}%)">${list.map((_, i) => `<s style="left:${i * 60}cqw"></s>`).join('')}</div></div></div>`,
  // 卡片跟着滑动的位置排：前面的往左滑走，后面的露出右半边
  wire(view) {
    const pile = view.querySelector('.pile'); if (!pile) return;
    const cards = [...pile.querySelectorAll('.card')];
    const lay = () => { const w = pile.clientWidth, step = w * .6, p = pile.scrollLeft / step, cw = cards[0].offsetWidth; let edge = -1e4; cards.forEach((c, i) => { const d = i - p, x = d >= 0 ? cw * .56 * d / (1 + d * .12) : cw * 1.12 * d, s = d >= 0 ? 1 - Math.min(.24, d * .075) : 1; c.style.transform = `translate(${x.toFixed(1)}px,0) scale(${s.toFixed(3)})`; c.style.setProperty('--dim', Math.min(.34, Math.max(0, d) * .16).toFixed(2)); c.style.opacity = d < -1.4 ? 0 : 1;
      // 名字跟着露出来的那一截走，不和前一张的叠在一起
      const tag = c.firstElementChild, off = Math.max(0, (edge - x) / s); tag.style.transform = `translateX(${off.toFixed(1)}px)`; tag.style.width = `${Math.max(0, cw - off).toFixed(1)}px`; tag.style.opacity = d > 2.4 ? 0 : 1; edge = x + cw * s; }); };
    pile.addEventListener('scroll', () => requestAnimationFrame(lay), { passive: true }); lay();
  },
  toast(view, text) { let t = view.querySelector('.toast'); if (!t) { t = document.createElement('p'); t.className = 'toast'; t.setAttribute('role', 'status'); view.append(t); t.getBoundingClientRect(); } t.textContent = text; t.classList.add('on'); clearTimeout(t.off); t.off = setTimeout(() => t.classList.remove('on'), 1800); },
};
