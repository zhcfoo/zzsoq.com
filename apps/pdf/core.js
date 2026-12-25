/* 处理 PDF 和图片的公用部分，PDF 工具和文件压缩都用它 */
import * as pdfjs from './lib/pdf.js';
import * as PL from './lib/pdf-lib.js';

const { PDFDocument, PDFName, PDFDict, PDFArray, PDFRawStream, PDFNumber } = PL, LIB = new URL('./lib/', import.meta.url).href, N = PDFName.of;
pdfjs.GlobalWorkerOptions.workerSrc = LIB + 'pdf.worker.js?v=1';
export { PL };

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const size = n => n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(n < 1e7 ? 1 : 0) + ' MB';
export const breathe = () => new Promise(r => setTimeout(r));
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
export const toBlob = (c, q) => new Promise((ok, no) => c.toBlob(b => { c.width = c.height = 0; b ? ok(b) : no(new Error('canvas')); }, 'image/jpeg', q));

export const openPdf = async bytes => {   // 有密码抛 locked，坏了抛 broken
  const task = pdfjs.getDocument({ data: bytes.slice(), cMapUrl: LIB + 'cmaps/', cMapPacked: true, standardFontDataUrl: LIB + 'fonts/', wasmUrl: LIB + 'wasm/', iccUrl: LIB + 'iccs/' });
  const view = await task.promise.catch(e => { task.destroy(); throw new Error(e.name === 'PasswordException' ? 'locked' : 'broken'); });
  if ((await view.getMetadata().catch(() => null))?.info?.EncryptFilterName) { task.destroy(); throw new Error('locked'); }
  return { view, task };
};
export const drawPage = async (view, index, rot, long) => {   // long：长边多少像素
  const page = await view.getPage(index + 1), rotation = (page.rotate + rot) % 360, one = page.getViewport({ scale: 1, rotation }), viewport = page.getViewport({ scale: long / Math.max(one.width, one.height), rotation }), c = canvas(viewport.width, viewport.height);
  await page.render({ canvas: c, canvasContext: c.getContext('2d'), viewport, background: '#fff' }).promise; page.cleanup(); return c;
};
export const pagePoints = async (view, index, rot) => { const g = await view.getPage(index + 1), v = g.getViewport({ scale: 1, rotation: (g.rotate + rot) % 360 }); return [v.width, v.height]; };   // 这一页在纸上的大小

/* 普通压小：只把里面的大图变小，文字还是文字 */
const unfilter = (d, w, h, n) => {   // PNG 预测器还原
  const row = w * n, out = new Uint8Array(row * h); if (d.length < (row + 1) * h) return null;
  for (let y = 0; y < h; y++) { const t = d[y * (row + 1)]; for (let x = 0; x < row; x++) { const v = d[y * (row + 1) + 1 + x], a = x >= n ? out[y * row + x - n] : 0, b = y ? out[(y - 1) * row + x] : 0, c = x >= n && y ? out[(y - 1) * row + x - n] : 0; let q = 0; if (t === 1) q = a; else if (t === 2) q = b; else if (t === 3) q = (a + b) >> 1; else if (t === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); q = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } out[y * row + x] = v + q; } }
  return out;
};
export const shrink = async (bytes, step, long = 1600, q = .68) => {   // step(第几张, 共几张)：报进度，抛错就停
  const lib = await PDFDocument.load(bytes, { updateMetadata: false }), ctx = lib.context, all = ctx.enumerateIndirectObjects().filter(([, o]) => o instanceof PDFRawStream && o.dict.lookup(N('Subtype')) === N('Image')), num = (d, k) => { const v = d.lookup(N(k)); return v instanceof PDFNumber ? v.asNumber() : 0; };
  let n = 0;
  for (const [ref, o] of all) {
    step(++n, all.length); await breathe();
    try {
      const d = o.dict, w = num(d, 'Width'), h = num(d, 'Height'); if (o.contents.length < 20000 || w * h < 60000 || d.has(N('Decode')) || d.lookup(N('ImageMask'))?.asBoolean?.()) continue;
      let cs = d.lookup(N('ColorSpace')), comps = cs === N('DeviceRGB') ? 3 : cs === N('DeviceGray') ? 1 : 0; if (cs instanceof PDFArray) { const k = cs.lookup(0); if (k === N('ICCBased')) comps = num(cs.lookup(1).dict, 'N'); else if (k === N('CalRGB')) comps = 3; else if (k === N('CalGray')) comps = 1; } if (comps !== 1 && comps !== 3) continue;
      let f = d.lookup(N('Filter')); if (f instanceof PDFArray) f = f.size() === 1 ? f.lookup(0) : null; let bmp;
      if (f === N('DCTDecode')) bmp = await createImageBitmap(new Blob([o.contents], { type: 'image/jpeg' }), { imageOrientation: 'none' });
      else if (f === N('FlateDecode') && num(d, 'BitsPerComponent') === 8) {
        let pr = d.lookup(N('DecodeParms')); if (pr instanceof PDFArray) pr = pr.lookup(0); const pred = pr instanceof PDFDict ? num(pr, 'Predictor') || 1 : 1; let raw = new Uint8Array(await new Response(new Blob([o.contents]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
        if (pred >= 10) raw = unfilter(raw, w, h, comps); else if (pred !== 1) continue; if (!raw || raw.length < w * h * comps) continue;
        const px = new Uint8ClampedArray(w * h * 4); for (let i = 0, j = 0; i < w * h; i++, j += comps) { px[i * 4] = raw[j]; px[i * 4 + 1] = raw[comps === 3 ? j + 1 : j]; px[i * 4 + 2] = raw[comps === 3 ? j + 2 : j]; px[i * 4 + 3] = 255; } bmp = await createImageBitmap(new ImageData(px, w, h));
      } else continue;
      const k = Math.min(1, long / Math.max(w, h)), c = canvas(w * k, h * k), x = c.getContext('2d'), W = c.width, H = c.height; x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, W, H); bmp.close(); const jpg = new Uint8Array(await (await toBlob(c, q)).arrayBuffer()); if (jpg.length > o.contents.length * .85) continue;
      const nd = d.clone(ctx); for (const k of ['DecodeParms', 'Length']) nd.delete(N(k)); nd.set(N('Filter'), N('DCTDecode')); nd.set(N('ColorSpace'), N('DeviceRGB')); nd.set(N('BitsPerComponent'), PDFNumber.of(8)); nd.set(N('Width'), PDFNumber.of(W)); nd.set(N('Height'), PDFNumber.of(H)); ctx.assign(ref, PDFRawStream.of(nd, jpg));
    } catch (e) { if (e.message === 'cancel') throw e; console.warn('image left as is', e); }
  }
  return lib.save();
};

/* 只存不压的 zip，给“全部图片”用 */
export const zip = files => {
  const T = zip.t ||= Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; }), crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const parts = [], dir = []; let at = 0; const d = new Date(), time = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, day = (d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
  const rec = (sig, len, set) => { const v = new DataView(new ArrayBuffer(len)); v.setUint32(0, sig, true); set((o, x) => v.setUint16(o, x, true), (o, x) => v.setUint32(o, x, true)); return new Uint8Array(v.buffer); };
  for (const [name, b] of files) { const nm = new TextEncoder().encode(name), c = crc(b), common = (s, l, o) => { s(o, 20); s(o + 2, 0x800); s(o + 6, time); s(o + 8, day); l(o + 10, c); l(o + 14, b.length); l(o + 18, b.length); s(o + 22, nm.length); }; parts.push(rec(0x04034b50, 30, (s, l) => common(s, l, 4)), nm, b); const here = at; dir.push(rec(0x02014b50, 46, (s, l) => { s(4, 20); common(s, l, 6); l(42, here); }), nm); at += 30 + nm.length + b.length; }
  const len = dir.reduce((a, b) => a + b.length, 0); return new Blob([...parts, ...dir, rec(0x06054b50, 22, (s, l) => { s(8, files.length); s(10, files.length); l(12, len); l(16, at); })], { type: 'application/zip' });
};
