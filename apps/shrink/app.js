/* 文件压缩：图片和 PDF，全部在浏览器里处理，文件不会发到任何地方。
   items 里每个文件：{ file, name, kind, state: wait | work | done | fail, out: { blob, name, note, warn } } */
import { PL, esc, size, breathe, canvas, toBlob, openPdf, drawPage, pagePoints, shrink, zip } from '../pdf/core.js?v=1';

const $ = s => document.querySelector(s);
let items = [], key = 0, run = 0, aim = -1;   // run：换了目标大小就加一，还在压旧目标的会自己停下
const goal = () => { const v = $('[name=goal]:checked').value; return v === 'own' ? Math.max(1, parseFloat($('#num').value) || 0) * $('#unit').value * 1000 : v * 1000; };   // 按 1 KB = 1000 字节算，比网站常用的 1024 严一点，不会刚好超

/* ---------- 图片 ---------- */
const jpeg = async (src, w, h, long, q) => { const k = Math.min(1, long / Math.max(w, h)), c = canvas(w * k, h * k), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); return toBlob(c, q); };
const image = async (file, max, go) => {
  const url = URL.createObjectURL(file), im = new Image(); im.src = url;
  try {
    await im.decode().catch(() => { throw new Error('image'); }); const w = im.naturalWidth, h = im.naturalHeight, jpg = /jpe?g/.test(file.type), full = Math.min(4096, Math.max(w, h));
    if (max && file.size <= max) return { same: true };
    if (!max) { const b = await jpeg(im, w, h, 2560, .78); return b.size > file.size * .9 ? { same: true } : { blob: b, ext: 'jpg', png: !jpg }; }
    // 先按七成五画质找合适的长宽，放得下以后再把画质尽量往上提；缩得太小时宁可降一点画质
    let long = full, q = .75, b = await jpeg(im, w, h, long, q); go(.3);
    for (let i = 0; i < 12 && b.size > max && long > 160; i++) { long = Math.max(160, Math.floor(long * Math.max(.35, Math.min(.94, Math.sqrt(max / b.size) * .98)))); if (long < 900 && q > .5) { q = .5; long = Math.min(full, Math.round(long * 1.3)); } b = await jpeg(im, w, h, long, q); go(.4 + i * .03); }
    for (; b.size > max && q > .15; q -= .1) b = await jpeg(im, w, h, long, q - .1);
    if (b.size <= max) { let lo = q, hi = .93; for (let i = 0; i < 5; i++) { const m = (lo + hi) / 2, t = await jpeg(im, w, h, long, m); go(.7 + i * .05); if (t.size <= max) { b = t; lo = m; } else hi = m; } }
    return { blob: b, ext: 'jpg', png: !jpg, over: b.size > max, small: long < 500 && long < full };
  } finally { URL.revokeObjectURL(url); }
};

/* ---------- PDF ---------- */
// 从最清楚（0）到最小（1）之间连续地选：长边多少像素、画质多少
const between = (a, b, t) => [Math.round(a[0] * (b[0] / a[0]) ** t), a[1] + (b[1] - a[1]) * t];
const keepAt = t => between([2200, .82], [900, .45], t);   // 只压里面的图片，文字不动
const flatAt = t => between([1900, .74], [660, .28], t);   // 每页变成一张图片
const flat = async (view, max, go) => {
  const n = view.numPages, over = 900 * n + 2000, shot = async (i, [long, q]) => new Uint8Array(await (await toBlob(await drawPage(view, i, 0, long), q)).arrayBuffer()), some = [...new Set([0, n >> 2, n >> 1, n - 1])];
  const guess = async t => { let s = 0; for (const i of some) { s += (await shot(i, flatAt(t))).length; go(.45, '试试清晰度'); } return s / some.length * n * 1.03 + over; };   // 先拿几页试，估出整份多大
  let lo = 0, hi = 1, t = 0; if (await guess(0) > max) { for (let k = 0; k < 4; k++) { const m = (lo + hi) / 2; if (await guess(m) <= max) hi = m; else lo = m; } t = hi; }
  let pages, sum; for (; ; t = Math.min(1, t + .1)) { pages = []; sum = over; for (let i = 0; i < n; i++) { const b = await shot(i, flatAt(t)); pages.push(b); sum += b.length; go(.5 + .45 * i / n, `第 ${i + 1} / ${n} 页`); await breathe(); } if (sum <= max || t === 1) break; }
  const out = await PL.PDFDocument.create(); for (let i = 0; i < n; i++) { const [w, h] = await pagePoints(view, i, 0), g = out.addPage([w, h]); g.drawImage(await out.embedJpg(pages[i]), { x: 0, y: 0, width: w, height: h }); }
  return { bytes: await out.save(), faint: flatAt(t)[0] < 1000 };
};
const pdf = async (file, max, go) => {
  const bytes = new Uint8Array(await file.arrayBuffer()), { view, task } = await openPdf(bytes);
  try {
    if (max && bytes.length <= max) return { same: true };
    let many = 0, step = 0; const press = async (long, q) => { const b = await shrink(bytes, (n, of) => { many = of; go(Math.min(.95, max ? (step + n / of) * .09 : n / of), `图片 ${n} / ${of}`); }, long, q); step++; return b; };
    if (!max) { const b = await press(1600, .68); return b.length > bytes.length * .95 ? { same: true, stuck: true } : { bytes: b }; }
    const top = await press(...keepAt(0)); if (top.length <= max) return { bytes: top };
    let best = many ? await press(...keepAt(1)) : top;
    if (best.length <= max) { let lo = 0, hi = 1; for (let k = 0; k < (many > 40 ? 2 : 4); k++) { const m = (lo + hi) / 2, b = await press(...keepAt(m)); if (b.length <= max) { best = b; hi = m; } else lo = m; } return { bytes: best }; }   // 放得下：在两头之间找最清楚的
    const f = await flat(view, max, go); if (f.bytes.length > best.length) return best.length > bytes.length * .97 ? { same: true, over: true } : { bytes: best, over: true }; return { ...f, image: true, over: f.bytes.length > max };
  } finally { task.destroy(); }
};

/* ---------- 一个一个压 ---------- */
const WHY = { locked: '有密码，要先去掉密码才能压', broken: '打不开，可能坏了', image: '打不开，换成 JPG 或 PNG 试试', other: '不是图片或 PDF' };
let working = false;
const pump = async () => {
  if (working) return; working = true;
  for (let it; (it = items.find(i => i.state === 'wait'));) {
    const mine = run, max = aim = goal(); it.state = 'work'; it.at = 0; it.say = ''; draw(it);
    const go = (v, say = '') => { if (mine !== run || !items.includes(it)) throw new Error('cancel'); it.at = v; it.say = say; const b = row(it)?.querySelector('.prog i'); if (b) { b.style.width = v * 100 + '%'; row(it).querySelector('.now').textContent = '正在压 ' + say; } };
    try {
      if (it.kind === 'other') throw new Error('other'); await breathe(); const r = await (it.kind === 'pdf' ? pdf : image)(it.file, max, go); go(1);
      const blob = r.same ? it.file : r.bytes ? new Blob([r.bytes], { type: 'application/pdf' }) : r.blob, stem = it.name.replace(/\.[^.]+$/, '') || 'file', note = []; let warn = false;
      if (r.over) { warn = true; note.push(`最小只能到 ${size(blob.size)}`); } else if (r.same) note.push(r.stuck ? '里面没有大图片。选一个大小，可以再压' : '本来就够小，没有动');
      if (r.image) { note.push('每页变成了图片，文字不能再复制'); } if (r.faint || r.small) { warn = true; note.push('可能不太清楚，点左边小图看看'); } if (r.png && !r.over) note.push('存成了 JPG');
      if (it.out) URL.revokeObjectURL(it.out.url); it.out = { blob, url: URL.createObjectURL(blob), name: r.same ? it.name : `${stem}-压缩.${r.ext || 'pdf'}`, note: note.join('；'), warn }; it.state = 'done';
    } catch (e) { if (e.message === 'cancel') { if (it.state === 'work') it.state = 'wait'; continue; } if (!WHY[e.message]) console.error(e); it.state = 'fail'; it.why = WHY[e.message] || '没压成功，换一个大小试试'; }
    draw(it); bar();
  }
  working = false; bar();
};
const again = () => { if (!items.length || goal() === aim) return; run++;   // 大小没变就不用重压
  items.forEach(i => { if (i.kind !== 'other') i.state = 'wait'; }); show(); pump(); };

/* ---------- 画面 ---------- */
const row = it => $(`#list [data-key="${it.key}"]`);
const face = async it => {   // 左边的小图
  try { let b; if (it.kind === 'pdf') { const { view, task } = await openPdf(new Uint8Array(await it.file.arrayBuffer())); b = await toBlob(await drawPage(view, 0, 0, 220), .8); task.destroy(); } else { const u = URL.createObjectURL(it.file), im = new Image(); im.src = u; await im.decode(); b = await jpeg(im, im.naturalWidth, im.naturalHeight, 260, .8); URL.revokeObjectURL(u); } it.thumb = URL.createObjectURL(b); const p = row(it)?.querySelector('.pic'); if (p) p.innerHTML = pic(it); } catch { }
};
const pic = it => it.thumb ? `<img src="${it.thumb}" alt="" class="${it.kind === 'pdf' ? 'doc' : ''}">` : '';
const draw = it => {
  const li = row(it); if (!li) return; const o = it.out, was = size(it.file.size);
  li.innerHTML = `<button type="button" class="pic" aria-label="看看压缩后的样子"${it.state === 'done' ? '' : ' disabled'}>${pic(it)}</button><div class="txt"><b>${esc(it.name)}</b>${it.state === 'done' ? `<span>${was}${o.blob === it.file ? '' : ` → <strong>${size(o.blob.size)}</strong>`}</span>${o.note ? `<em class="${o.warn ? 'warn' : ''}">${o.note}</em>` : ''}` : it.state === 'fail' ? `<em class="warn">${it.why}</em>` : `<span class="now">${it.state === 'work' ? '正在压' : was + '，等一下'}</span>${it.state === 'work' ? '<div class="prog"><i></i></div>' : ''}`}</div>${it.state === 'done' ? `<a class="save" href="${o.url}" download="${esc(o.name)}">保存</a>` : ''}`;
};
const bar = () => { const n = items.filter(i => i.state === 'done').length, left = items.some(i => i.state === 'wait' || i.state === 'work'); $('#all').disabled = left || !n; $('#all').style.opacity = left || !n ? .45 : 1; $('#all').textContent = left ? '正在压' : n > 1 ? '全部保存' : '保存'; };
const show = () => { const any = items.length > 0; $('#pick').hidden = any; $('#list').hidden = $('#bar').hidden = $('#clear').hidden = !any; const l = $('#list'), want = new Set(items.map(i => String(i.key))); [...l.children].forEach(c => { if (!want.has(c.dataset.key)) c.remove(); }); items.forEach(i => { if (!row(i)) { const li = document.createElement('li'); li.dataset.key = i.key; l.append(li); } draw(i); }); bar(); };

const add = files => { const fresh = [...files].map(f => ({ key: ++key, file: f, name: f.name, state: 'wait', kind: f.type === 'application/pdf' || /\.pdf$/i.test(f.name) ? 'pdf' : /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i.test(f.name) ? 'image' : 'other' })); if (!fresh.length) return; items.push(...fresh); show(); fresh.reduce((p, i) => p.then(() => i.kind !== 'other' && face(i)), Promise.resolve()); pump(); };
$('#file').addEventListener('change', e => { const f = [...e.target.files]; e.target.value = ''; add(f); });
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer?.files.length) add(e.dataTransfer.files); });
$('#goal').addEventListener('change', e => { $('#own').hidden = $('[name=goal]:checked').value !== 'own'; if (e.target.value === 'own') $('#num').select(); again(); });
let typing = 0; $('#num').addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(again, 600); });
let bye = 0; const toast = (t, undo) => { const el = $('#toast'), b = el.querySelector('button'); el.querySelector('span').textContent = t; b.hidden = !undo; b.onclick = () => { el.classList.remove('in'); undo(); }; el.classList.add('in'); clearTimeout(bye); bye = setTimeout(() => el.classList.remove('in'), 6000); };
$('#clear').addEventListener('click', () => { const was = items; run++; items = []; show(); toast('清空了', () => { items = [...was, ...items]; show(); pump(); }); });

/* 点小图：放大看压完清不清楚 */
const dlg = $('#box'); let shown = ''; $('#shut').addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); dlg.addEventListener('close', () => { if (shown) URL.revokeObjectURL(shown); shown = ''; });
$('#list').addEventListener('click', async e => {
  const p = e.target.closest('.pic'); if (!p) return; const it = items.find(i => String(i.key) === p.closest('li').dataset.key); if (it?.state !== 'done') return;
  $('#title').textContent = '压缩后的样子'; $('#body').innerHTML = '<p class="dim">正在打开</p>'; dlg.showModal();
  try { let b = it.out.blob, tip = '照片'; if (it.kind === 'pdf') { const { view, task } = await openPdf(new Uint8Array(await b.arrayBuffer())); tip = view.numPages > 1 ? `第 1 页，共 ${view.numPages} 页` : ''; b = await toBlob(await drawPage(view, 0, 0, 1800), .92); task.destroy(); } if (!dlg.open) return; shown = URL.createObjectURL(b); $('#body').innerHTML = `${it.kind === 'pdf' && tip ? `<p class="dim">${tip}</p>` : ''}<img class="see" src="${shown}" alt="压缩后的样子">`; } catch (e) { console.error(e); $('#body').innerHTML = '<p>打不开预览，可以直接保存</p>'; }
});

/* 保存：一个直接存，多个打成一个压缩包 */
const wechat = /MicroMessenger/i.test(navigator.userAgent); if (wechat) $('#note').textContent = '微信里存不了文件。点右上角三个点，选“在浏览器打开”再用';
$('#all').addEventListener('click', async () => {
  const ok = items.filter(i => i.state === 'done'); if (!ok.length) return; if (ok.length === 1) return row(ok[0]).querySelector('.save').click();
  const seen = new Set(), files = []; for (const i of ok) { let n = i.out.name, k = 2; while (seen.has(n)) n = i.out.name.replace(/(\.[^.]+)?$/, x => `-${k}${x}`), k++; seen.add(n); files.push([n, new Uint8Array(await i.out.blob.arrayBuffer())]); }
  const a = document.createElement('a'), u = URL.createObjectURL(zip(files)); a.href = u; a.download = '压缩好的文件.zip'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60e3);
});
window.WORKING = () => items.length > 0;
document.documentElement.dataset.ready = '1';
