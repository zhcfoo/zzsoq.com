{
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  // 每层楼的墙色：主色、暗面、亮边。按年份轮换
  const WALLS = [['#962f56', '#742044', '#b8446c'], ['#1f7f86', '#155f66', '#37a0a3'], ['#cf6640', '#a34a2c', '#ea8762'],
    ['#6a3a78', '#4d2759', '#8a5298'], ['#2f6ea3', '#20517c', '#4d8dc2'], ['#b8475a', '#8f3144', '#d66a78']];
  const BIG_FLOORS = 3;   // 最近几年用大窗，更早的年份收成小窗，楼不会无限变高
  const LIFT_FROM = 4;    // 满几层以后，屋檐变成年份按钮

  const sash = '<path d="M50 0v116M0 50h100" stroke="#ffd9c7" stroke-width="4"/>';
  const LOOKS = [
    '<path fill="#f3a48d" d="M0 0h26q6 60-10 116H0zM100 0H74q-6 60 10 116h16z"/>', '',
    '<path fill="#3f8f5a" d="M46 92c-18-6-20-26-14-38 10 6 16 16 16 26 0-16 6-30 18-36 6 18-2 40-16 48z"/><path fill="#ef6a6a" d="M36 90h28l-5 26H41z"/>',
    '<path fill="#1d1230" d="M30 116c-4-26 6-40 16-44l-2-16 10 7h8l10-7-2 18c8 8 10 26 6 42z"/><path fill="none" stroke="#1d1230" stroke-width="7" stroke-linecap="round" d="M74 112c18 2 18-14 12-24"/><g fill="#ffe07a"><circle cx="53" cy="71" r="2.6"/><circle cx="64" cy="71" r="2.6"/></g>',
    '<path fill="#e9b9a8" d="M0 0h100v46H0z"/><path stroke="#c88a86" stroke-width="2.5" d="M0 9h100M0 18h100M0 27h100M0 36h100M0 45h100"/>', ''];
  const dark = n => `<span class="dark" aria-hidden="true"><span class="pane"><svg viewBox="0 0 100 116" preserveAspectRatio="none">
    <path fill="#3b2a55" d="M0 0h100v116H0z"/><path fill="#6b4a78" d="M0 70L70 0h30L0 100z"/><path fill="#8a5f86" d="M0 116L100 16v14L14 116z"/>
    <g class="in"><path fill="#ffe59a" d="M0 0h100v116H0z"/><path fill="#e07a63" d="M0 98h100v18H0z"/><path fill="#d99a5b" d="M30 74h42v30H30z"/><path fill="#b87a42" d="M60 74h12v30H60z"/><path fill="#f3c98a" d="M47 74h8v12h-8z"/></g>
    ${LOOKS[n % LOOKS.length]}${sash}</svg></span></span>`;

  // 有地址的是链接；没地址的只是摆设
  const link = (cls, path, inner) => path ? `<a class="${cls}" href="${esc(path)}">${inner}</a>` : `<span class="${cls}">${inner}</span>`;
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';
  const room = (p, n, big) => link(big ? 'room big' : 'room', p.path,
    `<span class="pane" aria-hidden="true">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">`
      : `<svg viewBox="0 0 220 190" preserveAspectRatio="xMidYMax slice">${(ART[p.art] || ART.room)(p.year, n)}</svg>`}</span><span class="plate">${esc(p.name)}${arrow}</span>`);

  const wide = matchMedia('(min-width:720px)');
  let data = [[], []];
  const draw = () => {
    const [pages, tools] = data, cols = wide.matches ? 4 : 3;
    const years = [...new Set(pages.map(p => p.year))].sort((a, b) => b - a);
    $('#floors').innerHTML = years.map((y, i) => {
      const list = pages.filter(p => p.year === y), star = i < BIG_FLOORS ? list.find(p => p.big) : null;
      list.sort((a, b) => !!b.big - !!a.big);
      const used = list.length + (star ? 3 : 0), rows = Math.max(star ? 2 : 1, Math.ceil(used / cols));
      const [w, wd, wl] = WALLS[(((y - 2026) % WALLS.length) + WALLS.length) % WALLS.length];
      return `<section class="floor" id="y${y}" style="--w:${w};--wd:${wd};--wl:${wl};--at:${y % 2 ? 1 : 2}"><h2>${y}</h2><div class="rooms">${
        list.map((p, n) => room(p, n, p === star)).join('')}${Array.from({ length: rows * cols - used }, (_, n) => dark(n + y)).join('')}</div></section>`;
    }).join('');
    $('#shops').hidden = !tools.length;
    $('#shops').innerHTML = tools.map((t, n) => link('shop', t.path,
      `<svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#ffe59a" d="M0 0h160v110H0z"/><path fill="#a8623c" d="M10 88h140v6H10zM0 104h160v6H0z"/>
       <path fill="${pick(FESTIVE, n)[2]}" d="M24 68h18v20H24zM98 72h22v16H98z"/><path fill="${pick(FESTIVE, n)[3]}" d="M50 74h14v14H50zM126 64h12v24h-12z"/><path fill="#3f8f5a" d="M80 88c-12-6-10-18-5-22 5 5 6 10 6 14 2-8 6-12 10-14 2 10-2 18-11 22z"/></svg><i></i><b>${esc(t.name)}</b>`)).join('');
    $('.lift').innerHTML = years.length < LIFT_FROM ? '' :
      (tools.length ? '<a class="zh" href="#shops">一楼</a>' : '') + years.map(y => `<a href="#y${y}">${y}</a>`).join('');
  };
  window.build = (pages, tools) => { data = [pages, tools]; draw(); };
  wide.addEventListener('change', draw);

  // 点进亮灯的窗：镜头推进去再跳转；点空房间：灯亮一会儿
  const root = document.documentElement, main = $('main'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  $('#floors').addEventListener('click', e => {
    const d = e.target.closest('.dark');
    if (d) { d.classList.add('on'); setTimeout(() => d.classList.remove('on'), 1600); return; }
    const a = e.target.closest('a.room');
    if (!a || a.target || a.origin !== location.origin || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm.matches) return;
    e.preventDefault();
    const w = a.querySelector('.pane').getBoundingClientRect(), m = main.getBoundingClientRect();
    main.style.transformOrigin = `${w.left + w.width / 2 - m.left}px ${w.top + w.height / 2 - m.top}px`;
    root.classList.add('go');
    main.style.transform = `scale(${Math.max(innerWidth / w.width, innerHeight / w.height) * 1.1})`;
    setTimeout(() => { location.href = a.href; }, 740);
  });
  // 按“返回”回来时，把镜头复位
  addEventListener('pageshow', () => { root.classList.remove('go'); main.style.transform = ''; });
}
