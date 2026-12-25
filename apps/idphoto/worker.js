/* 抠图在这里做：一个小模型认出人像的边缘（连头发丝），再把原来的底色从边缘里去掉。
   全部在手机上算，照片不会发到任何地方。 */
import * as ort from './ort.js';

const BASE = new URL('.', self.location.href), TOTAL = 15704158;
let session = null, got = 0;

const load = async name => {   // 边下边报进度
  const r = await fetch(new URL(name, BASE)); if (!r.ok) throw new Error('download ' + r.status);
  const parts = []; let n = 0;
  if (r.body) { const rd = r.body.getReader(); for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got += value.length; postMessage({ type: 'progress', value: Math.min(.99, got / TOTAL) }); } } else parts.push(new Uint8Array(await r.arrayBuffer()));
  return new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
};
const ready = () => session ||= (async () => {
  got = 0;
  const [wasm, model] = await Promise.all([load('runtime.bin?v=1'), load('portrait.bin?v=1')]);
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = wasm; ort.env.logLevel = 'error';
  return ort.InferenceSession.create(new Uint8Array(model), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
})().catch(e => { session = null; throw e; });

/* 人像蒙版：短边缩到 512 左右给模型看，得到每个点“有多像人” */
const matte = async (rgb, w, h) => {
  const t = new ort.Tensor('float32', rgb, [1, 3, h, w]), s = await ready(), out = await s.run({ [s.inputNames[0]]: t });
  return out[s.outputNames[0]].data;
};

/* 把模型给的小蒙版放大到原图，并从半透明的边缘里减去原来的底色，换底后头发边上才不会留一圈旧颜色 */
const cut = (img, a, aw, ah) => {
  const { width: W, height: H, data: D } = img, C = 24, gw = Math.ceil(W / C) + 1, gh = Math.ceil(H / C) + 1;
  const alpha = new Float32Array(W * H), sx = aw / W, sy = ah / H;
  for (let y = 0; y < H; y++) { const fy = Math.max(0, Math.min(ah - 1.001, (y + .5) * sy - .5)), y0 = fy | 0, ty = fy - y0; for (let x = 0; x < W; x++) { const fx = Math.max(0, Math.min(aw - 1.001, (x + .5) * sx - .5)), x0 = fx | 0, tx = fx - x0, i = y0 * aw + x0; const v = (a[i] * (1 - tx) + a[i + 1] * tx) * (1 - ty) + (a[i + aw] * (1 - tx) + a[i + aw + 1] * tx) * ty; alpha[y * W + x] = v < .03 ? 0 : v > .97 ? 1 : v; } }
  // 旧底色：按小格子收集纯背景的平均色，再往人像那边一圈圈铺过去
  const sum = new Float32Array(gw * gh * 4);
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (alpha[y * W + x] === 0) { const g = ((y / C | 0) * gw + (x / C | 0)) * 4, i = (y * W + x) * 4; sum[g] += D[i]; sum[g + 1] += D[i + 1]; sum[g + 2] += D[i + 2]; sum[g + 3]++; }
  let bg = new Float32Array(gw * gh * 3), has = new Uint8Array(gw * gh), left = 0;
  for (let g = 0; g < gw * gh; g++) if (sum[g * 4 + 3] > 4) { has[g] = 1; for (let k = 0; k < 3; k++) bg[g * 3 + k] = sum[g * 4 + k] / sum[g * 4 + 3]; } else left++;
  const any = left < gw * gh;
  for (let r = 0; any && left && r < gw + gh; r++) { const h2 = has.slice(); for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const g = y * gw + x; if (has[g]) continue; let n = 0, q = [0, 0, 0]; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= gw || Y >= gh) continue; const j = Y * gw + X; if (has[j]) { n++; for (let k = 0; k < 3; k++) q[k] += bg[j * 3 + k]; } } if (n) { for (let k = 0; k < 3; k++) bg[g * 3 + k] = q[k] / n; h2[g] = 1; left--; } } has = h2; }
  const out = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = y * W + x, i = p * 4, v = alpha[p]; out[i + 3] = v * 255 + .5; if (!v) continue;
    if (v === 1 || !any) { out[i] = D[i]; out[i + 1] = D[i + 1]; out[i + 2] = D[i + 2]; continue; }
    const gx = Math.max(0, Math.min(gw - 1.001, x / C - .5)), gy = Math.max(0, Math.min(gh - 1.001, y / C - .5)), x0 = gx | 0, y0 = gy | 0, tx = gx - x0, ty = gy - y0, g = (y0 * gw + x0) * 3, d = Math.max(v, .12);
    for (let k = 0; k < 3; k++) { const b = (bg[g + k] * (1 - tx) + bg[g + 3 + k] * tx) * (1 - ty) + (bg[g + gw * 3 + k] * (1 - tx) + bg[g + gw * 3 + 3 + k] * tx) * ty; out[i + k] = (D[i + k] - (1 - v) * b) / d; }
  }
  let body = 0; for (let p = 0; p < alpha.length; p += 7) body += alpha[p]; return { out, share: body * 7 / alpha.length };
};

/* 从蒙版里找头：头顶、脖子、头的中心，还有人有没有被照片边缘切到。裁一寸、二寸时用来自动摆位置 */
const find = (a, w, h, W, H) => {
  const run = new Float32Array(h), mid = new Float32Array(h);
  for (let y = 0; y < h; y++) { let best = 0, at = w / 2, s = -1; for (let x = 0; x <= w; x++) { const on = x < w && a[y * w + x] > .5; if (on && s < 0) s = x; if (!on && s >= 0) { if (x - s > best) { best = x - s; at = (x + s) / 2; } s = -1; } } run[y] = best; mid[y] = at; }
  let top = 0; while (top < h - 1 && !(run[top] > w * .04 && run[Math.min(h - 1, top + 3)] > w * .04)) top++;
  const wide = new Float32Array(h); for (let y = 0; y < h; y++) { let s = 0, n = 0; for (let k = -2; k < 3; k++) if (y + k >= top && y + k < h) { s += run[y + k]; n++; } wide[y] = n ? s / n : 0; }
  // 从头顶往下找“宽、窄、又变宽”：一般是头、脖子、肩膀；扎了丸子头就先是发髻、发根、头，再往下才是脖子
  const dip = from => {
    let peak = 0; for (let y = from; y < h; y++) { if (wide[y] > peak) peak = wide[y]; if (y - from < peak * .6 || wide[y] > peak * .9) continue; let low = y; for (let k = y; k < h && wide[k] < peak * 1.15; k++) if (wide[k] < wide[low]) low = k; let after = 0; for (let k = low; k < Math.min(h, low + peak * 1.3); k++) after = Math.max(after, wide[k]); return { low, peak, after, thin: wide[low] }; } return null;
  };
  let neck = -1, head = 0, peak = 0; for (let y = top; y < h; y++) peak = Math.max(peak, wide[y]);
  const one = dip(top), two = one && dip(one.low);
  if (one && one.after > one.thin * 1.3) { neck = one.low; head = one.peak; }
  const bun = two && (one.low - top) < one.peak * 1.2, long = two ? (two.low - one.low) / two.peak : 0;   // 发髻的高和宽差不多，头加脖子明显更高
  if (bun && two.thin < two.peak * .85 && two.after > two.thin * 1.4 && two.peak < one.peak * 4.5 && long > .95 && long < 1.9) { neck = two.low; head = two.peak; }
  if (neck < 0) {   // 长头发挡住脖子：找肩膀突然变宽的地方
    const d = Math.max(3, Math.round(h * .04)); let g = 0, at = -1; for (let y = top + d; y < h - d; y++) { const v = wide[y + d] - wide[y]; if (y - top > wide[y] * .8 && v > g) { g = v; at = y; } }
    head = at > 0 && g > w * .03 ? wide[at] : Math.min(peak, (h - top) * .62); neck = at > 0 && g > w * .03 ? at : top + head * 1.45;
  }
  const tall = Math.max(head * 1.1, Math.min(head * 1.95, neck - head * .1 - top)); let c = 0, n = 0; for (let y = top; y < Math.min(h, top + tall); y++) { c += mid[y] * run[y]; n += run[y]; }
  const edge = f => { let k = 0; const m = 40; for (let i = 0; i < m; i++) k += f(i / m) > .5; return k > 0; }, X = t => Math.min(w - 1, t * w | 0), Y = t => Math.min(h - 1, t * h | 0);
  return { top: top / h * H, tall: tall / h * H, cx: (n ? c / n : w / 2) / w * W, cut: { l: edge(t => a[Y(t) * w + 1]), r: edge(t => a[Y(t) * w + w - 2]), t: edge(t => a[w + X(t)]), b: edge(t => a[(h - 2) * w + X(t)]) } };
};

onmessage = async ({ data: m }) => {
  try {
    if (m.type === 'warm') { await ready(); postMessage({ type: 'ready' }); return; }
    await ready(); postMessage({ type: 'ready' });
    const a = await matte(m.rgb, m.w, m.h), { out, share } = cut(m.img, a, m.w, m.h);
    postMessage({ type: 'done', id: m.id, share, frame: find(a, m.w, m.h, m.img.width, m.img.height), width: m.img.width, height: m.img.height, pixels: out.buffer }, [out.buffer]);
  } catch (e) { postMessage({ type: 'error', id: m.id, message: String(e?.message || e) }); }
};
