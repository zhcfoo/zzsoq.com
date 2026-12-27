{
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const root = document.documentElement, main = $('main'), portal = $('#portal'), view = $('#view'), keys = $('#keys'), dial = $('#dial');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="#7a2b3f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';

  // day：按日期该用的皮肤；today：现在当成“今天”的皮肤；skin：现在穿着的，翻看过去装修时会不同。
  // 换年的皮肤（有 trip 的）第一次出现时，today 先停在上一套，点了更新、穿过时空隧道才换成 day。网址加 ?trip=1 可以重看
  const ask = new URLSearchParams(location.search), again = ask.has('trip');
  const tag = d => `${d.id}-${NY.year()}-${d.edition || 1}`, been = d => { try { return localStorage.getItem('zzsoq-trip') === tag(d); } catch { return false; } };
  let day = again ? { id: 'newyear', md: pickSkin().md, ...SKINS.newyear } : pickSkin(), pending = !!day.trip && !ask.get('skin') && (again || !been(day)), arrived = false;
  let today = pending ? { id: day.trip, md: day.md, ...SKINS[day.trip] } : day, skin = today;
  let floors = [], cur = -1, busy = false, next = null, run = 0;

  // ---- 楼层表盘 ----
  const angle = p => floors.length < 2 ? 0 : -68 + 136 * p / (floors.length - 1);
  const drawDial = () => {
    const n = floors.length, skip = Math.ceil(n / 9);
    const at = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [150 + Math.cos(a) * r, 142 + Math.sin(a) * r]; };
    dial.innerHTML = `<path fill="#7a2b3f" d="M8 146a142 142 0 0 1 284 0z"/><path fill="url(#foil)" d="M12 146a138 138 0 0 1 276 0z"/><path fill="#fffaf3" d="M20 146a130 130 0 0 1 260 0z"/>
      <path fill="#f4dcd8" d="M66 146a84 84 0 0 1 168 0z"/><g stroke="url(#foil)" stroke-width="2.200">${Array.from({ length: 13 }, (_, i) => { const [x, y] = at(-78 + i * 13, 82), [a, b] = at(-78 + i * 13, 34); return `<path d="M${a} ${b}L${x} ${y}"/>`; }).join('')}</g><path fill="none" stroke="url(#foil)" stroke-width="3" d="M66 146a84 84 0 0 1 168 0"/>
      ${floors.map((f, i) => { const [x, y] = at(angle(i), 108), [a, b] = at(angle(i), 92), [c, d] = at(angle(i), 85); const label = f.top ? '顶' : n > 6 ? `’${String(f.year).slice(-2)}` : f.year;
        return `<path stroke="#8a6330" stroke-width="2.500" d="M${a} ${b}L${c} ${d}"/>` + (f.top || (i % skip === 0 && (skip === 1 || i < n - 2)) ? `<text data-i="${i}" class="${f.top ? 'cn' : ''}" x="${x}" y="${y + 5}" transform="rotate(${angle(i) * .82} ${x} ${y})">${label}</text>` : ''); }).join('')}
      <g id="needle"><path fill="#4a1220" d="M145.500 142L150 48l4.500 94z"/><path fill="#c25a6e" d="M150 142V48l4.500 94z"/></g><circle cx="150" cy="142" r="15" fill="url(#foil)"/><circle cx="150" cy="142" r="8" fill="#7a2b3f"/>
      <path class="way u" fill="#e0483e" d="M271 24l13 20h-26z"/><path class="way d" fill="#e0483e" d="M29 44l13-20H16z"/>`;
  };
  const setPos = p => {
    $('#needle').style.cssText = `transform:rotate(${angle(p)}deg);transform-origin:150px 142px`;
    portal.style.setProperty('--pos', p);
    const near = String(Math.round(p));
    dial.querySelectorAll('text').forEach(t => t.classList.toggle('on', t.dataset.i === near));
  };

  // ---- 门后的场景 ----
  const item = (p, year) => {
    const pic = p.img ? `<img src="${esc(p.img)}" alt="">` : `<svg viewBox="0 0 220 260" aria-hidden="true">${(ART[p.art] || ART.gift)(year)}</svg>`, live = p.art === 'birthday' && !p.img && PAGE_CAKE[year];
    const inner = `${live ? `<span class="live" data-cake="${year}">${pic}</span>` : pic}<b>${esc(p.name)}${p.big ? arrow : ''}</b>`, cls = p.big ? 'it big' : 'it';
    return p.path ? `<a class="${cls}" href="${esc(p.path)}">${inner}</a>` : `<span class="${cls}">${inner}</span>`;
  };
  // 生日页的蛋糕只画一次，换楼层时整个搬来搬去，免得动画越积越多
  let cake = null;
  const loadCake = year => cake ||= new Promise(done => {
    const box = Object.assign(document.createElement('span'), { id: 'cake' }), s = document.createElement('script');
    s.src = PAGE_CAKE[year]; s.onerror = () => { cake = null; done(null); };
    s.onload = () => { box.style.cssText = 'position:fixed;left:-999px;width:10px;height:14px'; document.body.append(box); window.Carousel.build(year - BORN); box.style.cssText = ''; box.remove(); done(box); };
    document.head.append(s);
  });
  const putCake = async () => { const spot = view.querySelector('[data-cake]'); if (!spot) return; const box = await loadCake(+spot.dataset.cake); if (box && spot.isConnected) spot.append(box); };
  const render = (f, room = 1) => {   // room：顶楼停在哪一间，0 常用工具，1 阁楼，2 过去装修
    const all = Object.values(YEAR_SCENE), base = f.top ? 'attic' : YEAR_SCENE[f.year] || all[(((f.year - 2026) % all.length) + all.length) % all.length], wait = !f.top && f.items.every(p => p.soon), name = wait ? 'soon' : skin.scenes?.[base] || base;   // wait：这一年还没做好，只有幕布
    // 主角放中间，其他的分到两边
    const big = f.items.filter(p => p.big), rest = f.items.filter(p => !p.big), half = Math.ceil(rest.length / 2);
    const list = big.length ? [...rest.slice(0, half), ...big, ...rest.slice(half)] : rest;
    const pic = `<svg class="bg" viewBox="0 0 480 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENES[name](f.year).replace('{{banner}}', () => esc(skin.banner?.(skin.md))).replace(/\{\{board:([\d.]+),([\d.]+)\}\}/, (_, x, y) => boardThumb(+x, +y, skin.id))}</svg>`;
    if (f.top) {
      const old = skin.id !== today.id && (PAST.find(p => p.skin === skin.id) || { name: '以前的样子' });
      view.innerHTML = `<div class="rooms">${ROOMS.tools(f.items)}<div class="pane-room attic${old ? ' old' : ''}">${pic}${old ? `<button class="note-card back" type="button" data-now>${esc(old.name)} · 回到现在</button>` : '<p class="note-card">按年份，去那一年看看</p>'}<button class="side l" type="button" data-room="0">${chev(-1)}常用工具</button><button class="side r" type="button" data-room="2">过去装修${chev(1)}</button></div>${ROOMS.past(ROOMS.list(today.id), skin.id)}</div>`;
      const rooms = view.firstChild; rooms.scrollLeft = rooms.clientWidth * room; ROOMS.wire(view); let at = room;
      rooms.addEventListener('scroll', () => { const k = Math.round(rooms.scrollLeft / rooms.clientWidth); if (k !== at) { at = k; SOUND.tick(); portal.setAttribute('aria-label', ['顶楼，常用工具', '顶楼', '顶楼，过去装修'][k]); } }, { passive: true });
    } else view.innerHTML = wait ? pic : pic + `<div class="row">${list.map(p => item(p, f.year)).join('')}</div>`;
    const row = f.top || wait ? null : view.querySelector('.row'), star = view.querySelector('.big') || view.querySelectorAll('.it')[Math.floor(list.length / 2)];
    if (row && star) row.scrollLeft = star.offsetLeft + star.offsetWidth / 2 - row.clientWidth / 2;
    if (row && !big.length && row.scrollWidth > row.clientWidth) row.scrollLeft = 0;
    portal.setAttribute('aria-label', f.top ? '顶楼' : `${f.year} 年${wait ? '，敬请期待' : ''}`);
    clock(); putCake(); SANTA.enter();
    return name;
  };
  const clock = () => {
    const h = $('#hh'), m = $('#mm'), t = new Date();
    if (h) { h.setAttribute('transform', `rotate(${t.getHours() * 30 + t.getMinutes() / 2})`); m.setAttribute('transform', `rotate(${t.getMinutes() * 6})`); }
  };
  setInterval(clock, 15000);

  // ---- 节日皮肤的门饰 ----
  // 一套皮肤是一整包：顶楼场景、门上的装饰、门框的装饰、场景音乐，换就一起换
  const deck = () => { $('#deck').innerHTML = skin.garland ? skin.garland(portal.offsetWidth + 34) : ''; };
  const wear = id => {
    if (id !== skin.id) skin = id === today.id ? today : { id, md: today.md, ...SKINS[id] };
    root.dataset.skin = skin.id; try { sessionStorage.setItem('zzsoq-skin', skin.id); } catch { }
    document.querySelectorAll('.door .deco').forEach(d => d.remove());
    if (skin.wreath) document.querySelectorAll('.door > svg').forEach((s, i) => s.insertAdjacentHTML('afterend', `<svg class="deco" viewBox="0 0 200 520" preserveAspectRatio="xMaxYMid slice">${skin.wreath(i === 1)}</svg>`));
    deck();
  };
  // 从页面按“返回”回来时，还穿着离开时那套；重新打开则按日期来
  let keep = ''; try { if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') keep = sessionStorage.getItem('zzsoq-skin') || ''; } catch { }
  if (keep && !ROOMS.list(today.id).some(p => p.skin === keep)) keep = '';   // 还没到日子的皮肤不能从这里漏出来
  wear(keep || today.id); addEventListener('resize', deck); addEventListener('load', deck);

  // ---- 开关门和升降 ----
  const doors = open => {
    if (!open && portal.classList.contains('open')) {
      portal.classList.add('shutting'); setTimeout(() => portal.classList.remove('shutting'), 1100);
      setTimeout(() => { root.classList.add('bump'); setTimeout(() => root.classList.remove('bump'), 950); }, 900);   // 两扇门碰上的那一下
    }
    portal.classList.toggle('open', open); root.classList.toggle('opened', open); view.inert = !open;
  };
  const light = i => keys.querySelectorAll('button').forEach(b => {
    if (+b.dataset.i !== i) return b.removeAttribute('aria-current');
    b.setAttribute('aria-current', 'true');
    const box = keys.getBoundingClientRect(), r = b.getBoundingClientRect();
    keys.scrollBy({ left: r.left + r.width / 2 - box.left - box.width / 2, top: r.top + r.height / 2 - box.top - box.height / 2, behavior: 'smooth' });
  });
  const travel = (a, b, id) => new Promise(done => {
    const time = Math.min(3000, 900 + Math.abs(b - a) * 420), t0 = performance.now(); let seen = a;
    SOUND.move(time / 1000);
    const step = t => {
      if (id !== run) return done();
      const k = Math.min(1, Math.max(0, (t - t0) / time)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      const p = a + (b - a) * e; setPos(p);
      if (Math.round(p) !== seen) { seen = Math.round(p); SOUND.tick(); }
      k < 1 ? requestAnimationFrame(step) : done();
    };
    requestAnimationFrame(step);
  });
  const go = async i => {
    i = Math.max(0, Math.min(floors.length - 1, i));
    if (busy) { next = i; light(i); return; }
    if (i === cur) return;
    busy = true; const id = run, from = cur;
    light(i); doors(false); SOUND.close(); await wait(1120); if (id !== run) return;
    root.classList.add(i > from ? 'up' : 'down');
    if (!calm.matches) portal.classList.add('jolt');
    await travel(from, i, id); if (id !== run) return;
    portal.classList.remove('jolt'); portal.classList.add('land'); root.classList.remove('up', 'down');
    cur = i; const place = render(floors[i]); SOUND.ding(i > from);
    if (view.querySelector('[data-cake]')) await Promise.race([cake, wait(2500)]);
    try { history.replaceState(null, '', '#' + floors[i].id); } catch { }
    await wait(480); if (id !== run) return;
    doors(true); SOUND.open(place); await wait(900); if (id !== run) return;
    portal.classList.remove('land'); busy = false;
    const n = next; next = null; if (n !== null && n !== cur) go(n);
  };

  // 换皮肤：先关门，门后换好装修，再开门
  const change = async id => {
    if (busy) return;
    busy = true; const r = run;
    doors(false); SOUND.close(); await wait(1120); if (r !== run) return;
    $('#deck').classList.add('swap'); await wait(260); if (r !== run) return;
    wear(id); const place = render(floors[cur]); $('#deck').classList.remove('swap'); SOUND.gift(0); await wait(620); if (r !== run) return;
    doors(true); SOUND.open(place); await wait(900); if (r !== run) return;
    busy = false; const n = next; next = null; if (n !== null && n !== cur) go(n);
  };

  const used = () => { try { if (location.hash === '#tools') history.replaceState(null, '', '#top'); } catch { } };   // 用过就清掉，下次打开还是先到阁楼

  // 按现在能看到的页面排楼层。写了 from 的，到了那天、并且穿过隧道以后才出现
  let all = [], items = [];
  const lay = () => {
    const d = new Date(), now = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, pages = all.filter(p => !p.from || arrived || (!pending && now >= p.from)), tools = items;
    const years = [...new Set(pages.map(p => p.year))].sort((a, b) => a - b);
    floors = [...years.map(y => ({ id: 'y' + y, year: y, items: pages.filter(p => p.year === y) })), { id: 'top', top: true, items: tools }];
    // 面板从高到低排：顶楼、最新一年……
    keys.innerHTML = floors.map((f, i) => `<button type="button" data-i="${i}" class="${f.top ? 'cn' : ''}">${f.top ? '顶楼' : f.year}</button>`).reverse().join('');
    drawDial();
  };

  // 换年：电梯失控，门一开是时空隧道，穿过去就换成新的一整包装修，还多出新的一层
  const trip = async () => {
    if (!pending) return;
    pending = false; const id = ++run, y = NY.year(); busy = true; next = null; root.classList.remove('up', 'down', 'go'); portal.classList.remove('jolt', 'land');
    await Promise.race([WARP.load(), wait(2500)]);
    if (portal.classList.contains('open')) { doors(false); SOUND.close(); await wait(1150); }
    let place = '';
    const arrive = () => {
      arrived = true; if (!again) try { localStorage.setItem('zzsoq-trip', tag(day)); } catch { }   // 用 ?trip=1 提前看的不算数，到日子照样再走一次
     
      root.classList.remove('haywire'); portal.classList.remove('jolt'); today = day; wear(day.id);
      portal.classList.add('snap'); portal.classList.remove('open', 'shutting'); root.classList.remove('opened'); view.inert = true; portal.getBoundingClientRect(); portal.classList.remove('snap');
      const had = new Set(floors.map(f => f.id)); lay(); cur = floors.length - 1; setPos(cur); light(cur); place = render(floors[cur]);
      floors.forEach((f, i) => { if (!had.has(f.id)) { keys.querySelector(`[data-i="${i}"]`).classList.add('fresh'); dial.querySelector(`text[data-i="${i}"]`)?.classList.add('fresh'); } });
    };
    if (calm.matches) { root.classList.add('blink'); await wait(420); arrive(); root.classList.remove('blink'); }   // 设了“减少动态效果”的手机：只淡一下
    else {
      const t0 = performance.now(), top = floors.length - 1, wake = () => SOUND.unlock();
      SOUND.warp(() => (performance.now() - t0) / 1000); for (const t of ['pointerup', 'touchend']) addEventListener(t, wake, { passive: true });   // 还没放行的话，碰一下屏幕就接上
      root.classList.add('haywire'); portal.classList.add('jolt');
      const spin = t => { if (!root.classList.contains('haywire')) return; const k = (t - t0) / 1000; setPos(top * (.5 + .62 * Math.sin(1.570 + k * k * 11))); requestAnimationFrame(spin); }; requestAnimationFrame(spin);
      await wait(1150);
      let there; const landed = new Promise(r => { there = r; });
      WARP.run({ from: y - 1, to: y, view, box: view.getBoundingClientRect(), arrive() { arrive(); there(); } }); doors(true); await landed; for (const t of ['pointerup', 'touchend']) removeEventListener(t, wake);
    }
    await wait(1000); SOUND.ding(true); await wait(850);
    doors(true); SOUND.open(place); await wait(900);
    busy = false; const n = next; next = null; if (n !== null && n !== cur) go(n);
  };
  // 刚点过更新，但手机还不让出声：门先关着，放一个大按钮，点一下再出发，声音就能从头放到尾
  const invite = async () => {
    if (!pending) return; const id = ++run; busy = true; next = null;
    if (portal.classList.contains('open')) { doors(false); await wait(1150); if (id !== run) return; }
    root.classList.add('waiting'); const b = Object.assign(document.createElement('button'), { id: 'depart', type: 'button', innerHTML: `<b>${NY.year()} 年到了</b><span>点一下，出发</span>` });
    const off = () => { b.remove(); root.classList.remove('waiting'); keys.removeEventListener('click', leave, true); }, leave = () => { off(); busy = false; run++; doors(true); };   // 不想去：按别的楼层就照常用
    b.addEventListener('click', () => { SOUND.click(); off(); trip(); }); keys.addEventListener('click', leave, true); $('#gate').append(b);
  };
  // 零点那一刻网页正开着：自己出发。手机锁着或在别的页面，就等切回来
  const midnight = () => {
    if (pending || arrived || busy || document.hidden || ask.get('skin')) return;
    const d = pickSkin(); if (d.id === day.id || !d.trip || been(d)) return;
    day = d; pending = true; SOUND.ready(250).then(ok => ok ? trip() : invite());
  };
  setInterval(midnight, 1000); document.addEventListener('visibilitychange', midnight);
  window.TRIP = pending ? { label: `${NY.year()} 年到了，点这里出发`, go: trip, invite } : null;
  if (pending) setTimeout(WARP.load, 1500);

  window.build = (pages, tools) => {
    run++; busy = false; next = null; root.classList.remove('up', 'down', 'go'); portal.classList.remove('jolt', 'land');
    all = pages; items = tools; lay();
    const back = floors.findIndex(f => '#' + f.id === location.hash);
    cur = back >= 0 ? back : floors.length - 1;   // 默认停在顶楼；从页面返回时停在原来那层
    const drawer = location.hash === '#tools'; if (drawer) cur = floors.length - 1;   // 从小工具返回：直接停在常用工具
    doors(false); setPos(cur); light(cur); render(floors[cur], drawer ? 0 : 1); used();
    const id = run; busy = true;
    setTimeout(() => { if (id === run) doors(true); }, 700);
    setTimeout(() => { if (id !== run) return; busy = false; const n = next; next = null; if (n !== null) go(n); }, 1650);
  };

  keys.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.classList.remove('fresh'); SOUND.click(); go(+b.dataset.i); } });
  // 上下滑、滚轮、方向键也能换楼层
  const turn = d => go((next ?? cur) + d);
  let y0 = null, x0 = 0, last = 0;
  main.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; }, { passive: true });
  main.addEventListener('touchend', e => { if (y0 === null) return; const dy = e.changedTouches[0].clientY - y0, dx = e.changedTouches[0].clientX - x0; y0 = null; if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.5) turn(dy > 0 ? 1 : -1); }, { passive: true });
  main.addEventListener('wheel', e => { if (e.target.closest('#keys') || Math.abs(e.deltaY) < 12 || Math.abs(e.deltaX) > Math.abs(e.deltaY) || busy || Date.now() - last < 900) return; last = Date.now(); turn(e.deltaY < 0 ? 1 : -1); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); turn(e.key === 'ArrowUp' ? 1 : -1); } });

  // 顶楼左右三间房
  const slide = k => { const r = view.querySelector('.rooms'); r?.scrollTo({ left: k * r.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' }); };
  addEventListener('keydown', e => { if (!floors[cur]?.top || busy || !/^Arrow(Left|Right)$/.test(e.key)) return; const r = view.querySelector('.rooms'); slide(Math.max(0, Math.min(2, Math.round(r.scrollLeft / r.clientWidth) + (e.key === 'ArrowRight' ? 1 : -1)))); });
  addEventListener('resize', () => { const r = view.querySelector('.rooms'); if (r) r.scrollLeft = r.clientWidth * ['tools', 'attic', 'past'].findIndex((_, k) => k === Math.round(r.scrollLeft / r.clientWidth)); });
  // 小黑板放大
  const openBoard = () => {
    const box = document.createElement('div'); box.id = 'slate'; box.innerHTML = boardBig(skin.id); view.append(box); SOUND.click();
    const face = box.querySelector('.face'); const ps = [...face.querySelectorAll('p')], wide = () => ps.some(p => p.scrollWidth > p.clientWidth + 1), tall = () => face.scrollHeight > face.clientHeight + 1;
    // 字太长先缩小，缩到七成还放不下就换行；行数太多再继续缩
    let k = 1; const fit = v => { k = v; face.style.setProperty('--k', k); }; while (wide() && k > .72) fit(k - .04); if (wide()) face.classList.add('wrap'); while (tall() && k > .45) fit(k - .04);
    requestAnimationFrame(() => box.classList.add('in')); box.addEventListener('click', e => { e.stopPropagation(); box.classList.remove('in'); setTimeout(() => box.remove(), 350); }, { once: true });
  };

  // 点展品：镜头穿过门走进去
  view.addEventListener('click', e => {
    if (SANTA.click(e) || WARP.sky(e)) return;
    const move = e.target.closest('[data-room]'), old = e.target.closest('[data-past]');
    if (move) return slide(+move.dataset.room);
    if (old || e.target.closest('[data-now]')) { const id = old ? old.dataset.past : today.id; if (id === skin.id) return slide(1); SOUND.click(); return change(id); }
    const app = e.target.closest('.app');
    if (app) { SOUND.click(); if (app.matches('.soon')) ROOMS.toast(view, '这个还没放链接'); else if (!app.target) try { history.replaceState(null, '', '#tools'); } catch { } return; }
    if (e.target.closest('.attic #board')) return openBoard();
    const a = e.target.closest('a.it');
    if (!a || a.target || a.origin !== location.origin || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); root.classList.add('go'); SOUND.enter();
    const r = a.getBoundingClientRect();
    if (!calm.matches) { main.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height * .4}px`; main.style.transform = 'scale(3.2)'; }
    setTimeout(() => { location.href = a.href; }, 860);
  });
  // 声音开关
  const mute = $('#mute'), face = () => { mute.setAttribute('aria-pressed', SOUND.on); mute.setAttribute('aria-label', SOUND.on ? '关闭声音' : '打开声音'); };
  mute.addEventListener('click', () => { SOUND.toggle(); face(); }); face();
  for (const t of ['pointerup', 'touchend']) addEventListener(t, () => SOUND.unlock(), { once: true, passive: true });
  document.addEventListener('visibilitychange', () => SOUND.sleep(document.hidden));

  // 页面打开后，趁空闲先把蛋糕准备好
  addEventListener('load', () => setTimeout(() => { const y = Object.keys(PAGE_CAKE)[0]; if (y) loadCake(+y); }, 1200));

  addEventListener('pageshow', e => { if (e.persisted) used(); root.classList.remove('go'); main.style.transform = ''; });
}
