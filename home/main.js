{
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  // 每层楼的墙色：主色、暗面、亮边。按年份轮换
  const WALLS = [['#962f56', '#742044', '#b8446c'], ['#1f7f86', '#155f66', '#37a0a3'], ['#cf6640', '#a34a2c', '#ea8762'],
    ['#6a3a78', '#4d2759', '#8a5298'], ['#2f6ea3', '#20517c', '#4d8dc2'], ['#b8475a', '#8f3144', '#d66a78']];
  const BIG_FLOORS = 3;   // 最近几年用大窗，更早的年份收成小窗，楼不会无限变高
  const GABLE = 3;        // 三角形里放得下几个功能，多出来的排到下面一排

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
    const tool = t => link('tool', t.path, `<span class="eye" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none">${ICON[t.icon] || ICON.star}</svg></span><b>${esc(t.name)}</b>`);
    $('#attic').innerHTML = tools.length ? tools.slice(0, GABLE).map(tool).join('') : '<span class="tool none" aria-hidden="true"><span class="eye"></span></span>'.repeat(GABLE);
    $('#loft').hidden = tools.length <= GABLE;
    $('#loft').innerHTML = tools.slice(GABLE).map(tool).join('');
    $('.keys').innerHTML = `<button class="top" type="button" data-to="top">顶楼 · 常用功能</button>` + years.map(y => `<button type="button" data-to="${y}">${y}</button>`).join('');
    at = null; pin = null; follow(true);
  };

  // ---- 电梯 ----
  const car = $('#car'), panel = $('#panel'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  let at = null, pin = null, trip = 0, carY = 0, doors = 0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const floors = () => [...document.querySelectorAll('.floor')];
  const topOf = el => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
  const show = to => {
    at = to;
    const label = to === 'top' ? '顶楼' : to;
    document.querySelectorAll('.num').forEach(e => { e.textContent = label; });
    car.setAttribute('aria-label', `电梯，现在在${label}，点开选楼层`);
    document.querySelectorAll('.keys button').forEach(b => b.dataset.to === String(to) ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  };
  const place = y => { carY = y; car.style.transform = `translateY(${y}px)`; };
  // 轿厢停在某层时的位置；scroll 是停下时页面滚到哪里
  const stop = (to, scroll) => {
    const max = $('.shaft').clientHeight - car.offsetHeight - 6, f = document.getElementById('y' + to);
    if (!f) return 4;
    const base = topOf($('.shaft')), mid = topOf(f) - base + f.offsetHeight / 2 - car.offsetHeight / 2;
    return clamp(clamp(mid, scroll - base + 12, scroll - base + innerHeight - car.offsetHeight - 12), 4, max);
  };
  // 手动滚动时，电梯自己跟到眼前这一层
  const follow = now => {
    if (trip) return;
    if (pin !== null) { if (Math.abs(scrollY - pin) < 30 && !now) return; pin = null; }
    const eye = scrollY + innerHeight * .45, all = floors();
    const f = all.find(f => topOf(f) + f.offsetHeight > eye) || all[all.length - 1];
    if (!f) return;
    const to = f.id.slice(1), moved = to !== String(at);
    if (now === true) { car.classList.add('ride'); requestAnimationFrame(() => car.classList.remove('ride')); }
    else if (moved) { car.classList.remove('open'); clearTimeout(doors); doors = setTimeout(() => car.classList.add('open'), 480); }
    if (moved) show(to);
    place(stop(to, scrollY));
  };
  // 坐电梯：关门，画面和轿厢一起走，到了开门
  const ride = to => {
    const f = document.getElementById('y' + to), limit = document.documentElement.scrollHeight - innerHeight;
    const goal = f ? clamp(topOf(f) - Math.max(14, (innerHeight - f.offsetHeight) / 2), 0, limit) : 0;
    const s0 = scrollY, y0 = carY, y1 = stop(to, goal), id = ++trip, end = () => { trip = 0; pin = scrollY; car.classList.remove('ride'); car.classList.add('open'); show(to); };
    if (calm.matches) { scrollTo(0, goal); place(y1); end(); return; }
    clearTimeout(doors); car.classList.remove('open'); car.classList.add('ride');
    const time = clamp(500 + Math.abs(goal - s0) * .45 + Math.abs(y1 - y0) * .3, 600, 2400), t0 = performance.now() + 300;
    const step = t => {
      if (trip !== id) return;
      const k = clamp((t - t0) / time, 0, 1), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      scrollTo(0, s0 + (goal - s0) * e); place(y0 + (y1 - y0) * e);
      const mid = topOf($('.shaft')) + carY + car.offsetHeight / 2, now = floors().find(f => topOf(f) + f.offsetHeight > mid);
      if (k < 1 && now && now.id.slice(1) !== String(at)) show(now.id.slice(1));
      k < 1 ? requestAnimationFrame(step) : end();
    };
    requestAnimationFrame(step);
  };
  // 途中自己动手滚动，就把控制权还回去
  for (const x of ['wheel', 'touchstart']) addEventListener(x, () => { if (trip) { trip = 0; car.classList.remove('ride'); car.classList.add('open'); follow(); } }, { passive: true });
  addEventListener('scroll', () => follow(), { passive: true });
  addEventListener('resize', () => follow(true));
  addEventListener('load', () => follow(true));
  car.addEventListener('click', () => { panel.showModal(); panel.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }); });
  panel.addEventListener('click', e => {
    const k = e.target.closest('[data-to]');
    if (k || e.target === panel || e.target.closest('.shut')) panel.close();
    if (k) ride(k.dataset.to);
  });

  window.build = (pages, tools) => { data = [pages, tools]; draw(); };
  wide.addEventListener('change', draw);

  // 点进亮灯的窗：镜头推进去再跳转；点空房间：灯亮一会儿
  const root = document.documentElement, main = $('main');
  $('.house').addEventListener('click', e => {
    const d = e.target.closest('.dark');
    if (d) { d.classList.add('on'); setTimeout(() => d.classList.remove('on'), 1600); return; }
    const a = e.target.closest('a.room,a.tool');
    if (!a || a.target || a.origin !== location.origin || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm.matches) return;
    e.preventDefault();
    const w = a.querySelector('.pane,.eye').getBoundingClientRect(), m = main.getBoundingClientRect();
    main.style.transformOrigin = `${w.left + w.width / 2 - m.left}px ${w.top + w.height / 2 - m.top}px`;
    root.classList.add('go');
    main.style.transform = `scale(${Math.max(innerWidth / w.width, innerHeight / w.height) * 1.1})`;
    setTimeout(() => { location.href = a.href; }, 740);
  });
  // 按“返回”回来时，把镜头复位
  addEventListener('pageshow', () => { root.classList.remove('go'); main.style.transform = ''; });
}
