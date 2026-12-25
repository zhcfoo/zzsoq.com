/* PDF 工具：全部在浏览器里处理，文件不会发到任何地方。
   docs   放进来的文件（PDF 或照片）
   pages  桌面上的每一页：{ doc, index, rot, sel }，顺序就是保存的顺序 */
import { PL, esc, size, breathe, canvas, toBlob, openPdf, drawPage, pagePoints, shrink, zip } from './core.js?v=1';

const { PDFDocument, PDFName, PDFDict, degrees } = PL;
const $ = s => document.querySelector(s), N = PDFName.of;
const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`; };   // 文件名只用英文数字，中文名在有些浏览器里会丢后缀
let pages = [], key = 0;

/* ---------- 画一页 ---------- */
const draw = async (p, long) => {   // long：长边多少像素
  if (p.doc.kind === 'image') {
    const { img, w, h } = p.doc, k = Math.min(1, long / Math.max(w, h)), W = w * k, H = h * k, side = p.rot % 180 !== 0, c = canvas(side ? H : W, side ? W : H), x = c.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.translate(c.width / 2, c.height / 2); x.rotate(p.rot * Math.PI / 180); x.drawImage(img, -W / 2, -H / 2, W, H); return c;
  }
  return drawPage(p.doc.view, p.index, p.rot, long);
};
const points = async p => {   // 这一页在纸上的大小
  if (p.doc.kind === 'image') { const { w, h } = p.doc, W = w > h ? 842 : 595; return p.rot % 180 ? [W * h / w, W] : [W, W * h / w]; }
  return pagePoints(p.doc.view, p.index, p.rot);
};

/* ---------- 放进文件 ---------- */
const addPdf = async f => {
  const bytes = new Uint8Array(await f.arrayBuffer()), { view, task } = await openPdf(bytes);
  const doc = { kind: 'pdf', name: f.name, bytes, view, task }; return Array.from({ length: view.numPages }, (_, index) => ({ doc, index }));
};
const addImage = async f => {
  const url = URL.createObjectURL(f), raw = new Image(); raw.src = url;
  try { await raw.decode(); } catch { throw new Error('image'); } finally { setTimeout(() => URL.revokeObjectURL(url), 0); }
  const k = Math.min(1, 2400 / Math.max(raw.naturalWidth, raw.naturalHeight)), c = canvas(raw.naturalWidth * k, raw.naturalHeight * k), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(raw, 0, 0, c.width, c.height);
  const w = c.width, h = c.height, blob = await toBlob(c, .88), img = await createImageBitmap(blob);
  return [{ doc: { kind: 'image', name: f.name, bytes: new Uint8Array(await blob.arrayBuffer()), img, w, h }, index: 0 }];
};
const WHY = { locked: '有密码，要先去掉密码才能整理', broken: '打不开，可能坏了', image: '打不开，换成 JPG 或 PNG 试试', other: '不是 PDF 或照片' };
const add = async files => {
  files = [...files]; if (!files.length) return; const bad = [], stop = busy('正在打开'); let n = 0;
  for (const f of files) {
    stop.at(n++ / files.length, files.length > 1 ? `正在打开第 ${n} 个，共 ${files.length} 个` : '正在打开');
    try { const pdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name), got = pdf ? await addPdf(f) : /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i.test(f.name) ? await addImage(f) : (() => { throw new Error('other'); })(); pages.push(...got.map(p => ({ ...p, key: ++key, rot: 0, sel: false }))); }
    catch (e) { if (!WHY[e.message]) console.error(e); bad.push([f.name, WHY[e.message] || WHY.broken]); }
    if (stop.off) break;
  }
  stop(); show(); if (bad.length) box(bad.length === 1 ? '有一个文件没放进来' : `有 ${bad.length} 个文件没放进来`, bad.map(([n, w]) => `<p>${esc(n)}<br><span class="dim">${w}</span></p>`).join(''));
};

/* ---------- 桌面 ---------- */
const grid = $('#pages'), tick = '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></i>';
const queue = []; let drawing = false;
const pump = async () => {   // 小图一张一张画，先画看得见的
  if (drawing) return; drawing = true;
  while (queue.length) { const p = queue.shift(); p.queued = false; if (!pages.includes(p)) continue; const rot = p.rot; try { const url = URL.createObjectURL(await toBlob(await draw(p, 360), .8)); if (p.rot !== rot) { URL.revokeObjectURL(url); want(p); continue; } if (p.thumb) URL.revokeObjectURL(p.thumb); p.thumb = url; p.thumbRot = rot; const s = grid.querySelector(`[data-key="${p.key}"] span`); if (s) s.innerHTML = `<img src="${url}" alt="">${tick}`; } catch (e) { console.error(e); p.thumbRot = rot; } await breathe(); }
  drawing = false;
};
const want = p => { if (p.queued || p.thumbRot === p.rot) return; p.queued = true; queue.push(p); pump(); };
const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const p = pages.find(p => p.key === +e.target.dataset.key); if (p) want(p); } }), { rootMargin: '300px' });

const show = () => {
  const any = pages.length > 0; $('#pick').hidden = any; grid.hidden = $('#bar').hidden = $('#clear').hidden = !any;
  const old = new Map([...grid.querySelectorAll('.pg[data-key]')].map(b => [+b.dataset.key, b])), names = new Set(pages.map(p => p.doc)).size > 1;
  eye.disconnect();
  const cells = pages.map((p, i) => {
    let b = old.get(p.key); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'pg'; b.dataset.key = p.key; b.innerHTML = `<span><div class="wait"></div>${tick}</span><em style="font-style:normal"></em>`; }
    b.setAttribute('aria-pressed', p.sel); b.setAttribute('aria-label', `第 ${i + 1} 页${names ? '，来自 ' + p.doc.name : ''}`); b.querySelector('em').textContent = i + 1; return b;
  });
  let more = grid.querySelector('.add'); if (!more) { more = document.createElement('label'); more.className = 'pg add'; more.htmlFor = 'file'; more.innerHTML = '<span><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>再加一个'; }
  const now = [...grid.children], next = [...cells, more]; if (now.length !== next.length || now.some((c, i) => c !== next[i])) { const f = document.activeElement; grid.replaceChildren(...next); if (grid.contains(f)) f.focus({ preventScroll: true }); }
  cells.forEach(c => eye.observe(c)); bar();
};
const bar = () => {
  const sel = pages.filter(p => p.sel), n = sel.length; $('#edit').hidden = !n; $('#hint').hidden = n > 0;
  $('[data-go=pdf]').textContent = n && n < pages.length ? `保存选中的 ${n} 页` : '保存 PDF';
  if (n) { const f = pages.findIndex(p => !p.sel), g = pages.findLastIndex(p => !p.sel); $('[data-do=left]').disabled = f < 0 || !pages.slice(f).some(p => p.sel); $('[data-do=right]').disabled = g < 0 || !pages.slice(0, g + 1).some(p => p.sel); }
};
grid.addEventListener('click', e => { const b = e.target.closest('[data-key]'); if (!b) return; const p = pages.find(p => p.key === +b.dataset.key); p.sel = !p.sel; b.setAttribute('aria-pressed', p.sel); bar(); });

const move = d => {   // 选中的每一页都往前（后）挪一格，彼此的顺序不变
  const a = pages; if (d < 0) { for (let i = 1; i < a.length; i++) if (a[i].sel && !a[i - 1].sel) [a[i - 1], a[i]] = [a[i], a[i - 1]]; } else for (let i = a.length - 2; i >= 0; i--) if (a[i].sel && !a[i + 1].sel) [a[i + 1], a[i]] = [a[i], a[i + 1]];
  show(); const f = grid.querySelector('[aria-pressed=true]'), r = f?.getBoundingClientRect(); if (r && (r.top < 60 || r.bottom > innerHeight - 160)) f.scrollIntoView({ block: 'center' });
};
const DO = {
  left: () => move(-1), right: () => move(1), none: () => { pages.forEach(p => { p.sel = false; }); show(); },
  turn: () => { pages.filter(p => p.sel).forEach(p => { p.rot = (p.rot + 90) % 360; want(p); }); },
  drop: () => { const was = pages.slice(), n = pages.filter(p => p.sel).length; pages = pages.filter(p => !p.sel); show(); toast(`删掉了 ${n} 页`, () => { pages = was; show(); }); },
};
let hold = 0; const letGo = () => { clearTimeout(hold); hold = 0; };
$('#edit').addEventListener('pointerdown', e => { const d = e.target.closest('[data-do]')?.dataset.do; if (d !== 'left' && d !== 'right') return; const again = () => { const b = $(`[data-do=${d}]`); if (b.disabled) return; DO[d](); held = true; hold = setTimeout(again, 110); }; held = false; hold = setTimeout(again, 450); });   // 按住不放就一直移
let held = false; for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, letGo);
$('#edit').addEventListener('contextmenu', e => e.preventDefault());
$('#edit').addEventListener('click', e => { const d = e.target.closest('[data-do]')?.dataset.do; if (!d) return; if (held) { held = false; return; } DO[d](); });
$('#clear').addEventListener('click', () => { const was = pages; pages = []; show(); toast('清空了', () => { pages = was; show(); }); });

/* ---------- 提示和小窗 ---------- */
let bye = 0; const toast = (t, undo) => { const el = $('#toast'), b = el.querySelector('button'); el.querySelector('span').textContent = t; b.hidden = !undo; b.onclick = () => { el.classList.remove('in'); undo(); }; el.classList.add('in'); clearTimeout(bye); bye = setTimeout(() => el.classList.remove('in'), undo ? 6000 : 2600); };
const dlg = $('#box'); let urls = [], onShut = null;
const link = blob => { const u = URL.createObjectURL(blob); urls.push(u); return u; };
const box = (title, html) => { urls = urls.filter(u => html.includes(u) || URL.revokeObjectURL(u)); onShut = null; $('#title').textContent = title; $('#body').innerHTML = html; if (!dlg.open) dlg.showModal(); return $('#body'); };
$('#shut').addEventListener('click', () => dlg.close()); dlg.addEventListener('close', () => { onShut?.(); onShut = null; }); dlg.addEventListener('click', e => { if (e.target === dlg && !onShut) dlg.close(); });
const busy = t => {   // 进度窗；关掉就是取消
  const b = box(t, '<div class="prog"><i></i></div><button type="button" class="act">取消</button>'), stop = () => { onShut = null; if (dlg.open) dlg.close(); };
  stop.off = false; stop.at = (v, t) => { if (stop.off) throw new Error('cancel'); b.querySelector('.prog i').style.width = v * 100 + '%'; if (t) $('#title').textContent = t; }; onShut = () => { stop.off = true; }; b.querySelector('.act').onclick = () => dlg.close(); return stop;
};
const send = (body, files) => { const b = body.querySelector('[data-send]'); let ok = false; try { ok = !!navigator.canShare?.({ files }); } catch { } if (ok) { b.hidden = false; b.onclick = () => navigator.share({ files }).catch(() => { }); } };
const inWeChat = /MicroMessenger/i.test(navigator.userAgent);
const ready = (title, blob, name, extra) => { const b = box(title, `${extra}<div class="two"><button type="button" class="act" data-send hidden>发给别人</button><a class="act main" href="${link(blob)}" download="${name}">保存</a></div>${inWeChat ? '<p class="dim">微信里存不了文件。点右上角三个点，选“在浏览器打开”，再做一次。</p>' : ''}`); send(b, [new File([blob], name, { type: blob.type })]); };

/* ---------- 做 PDF ---------- */
const clean = lib => {   // 去掉页面之间的内部跳转：不然只留一页时，它会把其他页也一起带上，文件变不小
  for (const page of lib.getPages()) { const a = page.node.Annots(); if (!a) continue; for (let i = 0; i < a.size(); i++) { const d = a.lookup(i); if (!(d instanceof PDFDict)) continue; d.delete(N('P')); const act = d.lookup(N('A')); if (d.has(N('Dest'))) d.delete(N('Dest')); if (act instanceof PDFDict && act.lookup(N('S')) === N('GoTo')) d.delete(N('A')); } }
};
const build = async (list, stop) => {
  const from = [...new Set(list.map(p => p.doc))], only = from.length === 1 && from[0].kind === 'pdf' ? from[0] : null;
  if (only && list.length === only.view.numPages && list.every((p, i) => p.index === i)) {   // 一页没少、顺序没变：直接在原件上改，书签和表单都还在
    const lib = await PDFDocument.load(only.bytes, { updateMetadata: false }); list.forEach((p, i) => { if (p.rot) { const g = lib.getPage(i); g.setRotation(degrees((g.getRotation().angle + p.rot) % 360)); } }); return lib.save();
  }
  const out = await PDFDocument.create(), made = new Map(); let n = 0;
  for (const doc of from) {
    stop?.at(n++ / from.length * .8); await breathe();
    if (doc.kind === 'image') { made.set(doc, await out.embedJpg(doc.bytes)); continue; }
    const lib = await PDFDocument.load(doc.bytes, { updateMetadata: false }); clean(lib); const idx = list.filter(p => p.doc === doc).map(p => p.index), got = await out.copyPages(lib, idx); made.set(doc, new Map(idx.map((x, i) => [x, got[i]])));
  }
  for (const p of list) {
    if (p.doc.kind === 'image') { const { w, h } = p.doc, W = w > h ? 842 : 595, H = W * h / w, g = out.addPage([W, H]); g.drawImage(made.get(p.doc), { x: 0, y: 0, width: W, height: H }); if (p.rot) g.setRotation(degrees(p.rot)); }
    else { const g = out.addPage(made.get(p.doc).get(p.index)); if (p.rot) g.setRotation(degrees((g.getRotation().angle + p.rot) % 360)); }
  }
  stop?.at(.9); return out.save();
};

/* 压到最小：每页拍成一张图片 */
const flatten = async (list, stop) => {
  const out = await PDFDocument.create(); let n = 0;
  for (const p of list) { stop.at(n / list.length, `正在处理 ${++n} / ${list.length} 页`); const [w, h] = await points(p), j = await out.embedJpg(new Uint8Array(await (await toBlob(await draw(p, Math.min(1400, Math.max(w, h) * 1.7)), .6)).arrayBuffer())), g = out.addPage([w, h]); g.drawImage(j, { x: 0, y: 0, width: w, height: h }); }
  stop.at(.97); return out.save();
};

/* ---------- 三个大按钮 ---------- */
const chosen = () => { const s = pages.filter(p => p.sel); return s.length ? s : pages.slice(); };
const run = async (title, job) => { const stop = busy(title); try { await breathe(); const done = await job(stop); if (stop.off) return; onShut = null; done(); } catch (e) { onShut = null; if (e.message === 'cancel') return; console.error(e); box('没做成', '<p>这些页里有处理不了的内容。可以分几次做，或者去掉最后加进来的那个文件再试。</p>'); } };
const pdfBlob = b => new Blob([b], { type: 'application/pdf' });
const GO = {
  pdf: () => { const l = chosen(); run('正在做 PDF', async stop => { const b = pdfBlob(await build(l, stop)); return () => ready('PDF 做好了', b, `pdf-${stamp()}.pdf`, `<p class="size"><b>${size(b.size)}</b>共 ${l.length} 页</p>`); }); },
  small: () => {
    const l = chosen(), what = l.length < pages.length ? `选中的 ${l.length} 页` : `全部 ${l.length} 页`;
    const b = box('压小', `<p class="dim">${what}，选一种压法</p><button type="button" class="way" data-w="1"><b>普通</b><small>图片变小，文字还能复制、搜索</small></button><button type="button" class="way" data-w="2"><b>压到最小</b><small>每页变成一张图片，适合扫描件，文字不能再复制</small></button>`);
    b.querySelectorAll('.way').forEach(w => { w.onclick = () => run('正在压小', async stop => {
      const full = await build(l, stop), got = w.dataset.w === '1' ? await shrink(full, (n, of) => stop.at(.1 + .8 * n / of, `正在压小图片 ${n} / ${of}`)) : await flatten(l, stop), blob = pdfBlob(got), was = full.length;
      if (got.length > was * .95) return () => { const other = w.dataset.w === '1'; const b = box('压不动了', `<p>原来就只有 ${size(was)}，${other ? '里面没有大图片，普通压法压不小。' : '变成图片反而更大。'}</p>${other ? '<button type="button" class="act main">试试压到最小</button>' : ''}`); if (other) b.querySelector('.act').onclick = () => { GO.small(); $('#body [data-w="2"]').click(); }; };
      return () => ready('压好了', blob, `pdf-small-${stamp()}.pdf`, `<p class="size">${size(was)} →<b>${size(got.length)}</b></p>`);
    }); });
  },
  img: () => { const l = chosen(); run('正在变成图片', async stop => {
    const out = []; for (const p of l) { stop.at(out.length / l.length, `正在处理 ${out.length + 1} / ${l.length} 页`); const b = await toBlob(await draw(p, 2000), .9); out.push([`page-${String(pages.indexOf(p) + 1).padStart(2, '0')}.jpg`, b]); await breathe(); }
    const pack = out.length > 1 ? zip(await Promise.all(out.map(async ([n, b]) => [n, new Uint8Array(await b.arrayBuffer())]))) : null;
    return () => { const b = box('图片做好了', `<p class="dim">点一张就保存，也可以长按图片保存</p><div class="shots">${out.map(([n, x], i) => { const u = link(x); return `<a href="${u}" download="${n}"><img src="${u}" alt="第 ${i + 1} 张">保存</a>`; }).join('')}</div><div class="two"><button type="button" class="act" data-send hidden>发给别人</button>${pack ? `<a class="act main" href="${link(pack)}" download="images-${stamp()}.zip">全部存成压缩包</a>` : ''}</div>`); send(b, out.map(([n, x]) => new File([x], n, { type: 'image/jpeg' }))); };
  }); },
};
$('#go').addEventListener('click', e => { const g = e.target.closest('[data-go]')?.dataset.go; if (g && pages.length) GO[g](); });
$('#file').addEventListener('change', e => { const f = [...e.target.files]; e.target.value = ''; add(f); });
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer?.files.length) add(e.dataTransfer.files); });
window.WORKING = () => pages.length > 0;
addEventListener('beforeunload', e => { if (!window.LEAVING && pages.length && !dlg.querySelector('a[download]')) e.preventDefault(); });
document.documentElement.dataset.ready = '1';
