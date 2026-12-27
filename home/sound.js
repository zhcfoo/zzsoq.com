/* 音效：全部现场合成，不用下载音频文件。
   刚打开网页时是安静的（浏览器也规定要先碰一下页面才能出声），之后的每个动作才有声音。 */
const SOUND = (() => {
  let ctx, out, room, amb, hiss, on = true, hum;
  try { on = localStorage.getItem('zzsoq-sound') !== 'off'; } catch { }

  // 总线：主音量 → 压限；room 是大堂的回声
  const wire = c => {
    ctx = c;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(c.destination);
    out = c.createGain(); out.gain.value = .75; out.connect(comp);
    const n = c.sampleRate * 1.7 | 0, ir = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; }
    const conv = c.createConvolver(); conv.buffer = ir; room = c.createGain(); room.gain.value = .22; room.connect(conv); conv.connect(out);
    hiss = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const h = hiss.getChannelData(0); for (let i = 0; i < h.length; i++) h[i] = Math.random() * 2 - 1;
  };
  const start = () => { if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (A) wire(new A()); } return ctx; };
  // 只在真正能出声时才安排声音，免得攒到后面一起响
  const play = f => {
    if (!on || !start()) return;
    if (ctx.state === 'running') return f(ctx.currentTime + .01);
    const asked = Date.now(); ctx.resume().then(() => { if (Date.now() - asked < 300) f(ctx.currentTime + .01); }).catch(() => { });
  };
  const env = (t, dur, vol, attack, to, wet) => {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    g.connect(to || out); if (wet) { const s = ctx.createGain(); s.gain.value = wet; g.connect(s); s.connect(room); } return g;
  };
  const tone = (t, f, dur, vol, o = {}) => {
    const s = ctx.createOscillator(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur));
    s.connect(env(t, dur, vol, o.attack || .004, o.bus, o.wet)); s.start(t); s.stop(t + dur + .05);
  };
  const air = (t, dur, vol, o = {}) => {
    const s = ctx.createBufferSource(); s.buffer = hiss; s.loop = true; const q = ctx.createBiquadFilter(); q.type = o.type || 'bandpass'; q.Q.value = o.q || .8;
    q.frequency.setValueAtTime(o.f || 500, t); if (o.to) q.frequency.linearRampToValueAtTime(o.to, t + dur);
    s.connect(q); q.connect(env(t, dur, vol, o.attack || .003, o.bus, o.wet)); s.start(t, Math.random()); s.stop(t + dur + .05);
  };
  const bell = (t, f, vol, long = 1, bus) => [[1, 1, 1.9], [2, .35, 1.1], [2.76, .22, .7], [5.4, .1, .3]].forEach(([m, v, d]) => tone(t, f * m, d * long, vol * v, { wet: .8, bus }));
  const box = (t, f, vol, bus) => { tone(t, f, 1.3, vol, { wet: .7, bus }); tone(t, f * 4, .35, vol * .22, { wet: .5, bus }); tone(t, f * 2, .7, vol * .2, { bus }); };
  const pluck = (t, f, vol, bus) => { tone(t, f * 1.03, 1.6, vol, { type: 'triangle', to: f, glide: .06, wet: .7, bus }); tone(t, f * 2, .7, vol * .4, { type: 'triangle', bus }); air(t, .03, vol * .5, { type: 'highpass', f: 2500, bus }); };

  // 每一层开门后的一小段声音
  const PLACE = {
    ballroom: (t, b) => [[0, 392], [.3, 392], [.5, 440], [1, 392], [1.5, 523.25], [2, 493.88]].forEach(([d, f]) => box(t + d, f * 2, .24, b)),     // 八音盒：生日歌第一句
    seaside: (t, b) => { [0, 2.3].forEach(d => air(t + d, 2.9, .75, { type: 'lowpass', f: 400, to: 1700, attack: 1.1, bus: b })); [1.1, 1.45].forEach(d => tone(t + d, 1500, .24, .1, { to: 1050, attack: .04, wet: .8, bus: b })); },   // 海浪
    greenhouse: (t, b) => [0, .13, .26, .95, 1.08, 1.9, 2.02, 2.14, 2.26].forEach((d, i) => tone(t + d, 2700 + (i * 370) % 900, .13, .24, { to: 3700 + (i * 230) % 700, attack: .015, wet: .7, bus: b })),   // 鸟叫
    observatory: (t, b) => { [220, 329.63, 440].forEach(f => tone(t, f, 4, .08, { attack: 1.2, wet: .8, bus: b })); [0, .35, .6, 1.1, 1.5, 2.1].forEach((d, i) => tone(t + d, [1760, 2637, 2217, 3520, 2960, 2637][i], 1.2, .1, { wet: 1, bus: b })); },   // 星光
    moongate: (t, b) => [[0, 293.66], [.09, 329.63], [.18, 392], [.27, 440], [.36, 493.88], [.45, 587.33], [1.2, 440], [1.6, 392], [2.05, 293.66]].forEach(([d, f]) => pluck(t + d, f, .15, b)),   // 古筝
    attic: (t, b) => [0, .5, 1, 1.5, 2, 2.5].forEach((d, i) => { tone(t + d, i % 2 ? 1050 : 1400, .07, .36, { type: 'triangle', to: i % 2 ? 700 : 950, wet: .5, bus: b }); air(t + d, .025, .5, { f: 2600, q: 1.5, bus: b }); }),   // 钟摆
    soon: (t, b) => [659.25, 783.99, 987.77, 1318.51].forEach((f, i) => tone(t + i * .22, f, 1.6, .09, { wet: 1, bus: b })),   // 幕布前：轻轻几个音
    // 元旦皮肤：八音盒版《友谊地久天长》第一句，远处有烟花
    newyearAttic: (t, b) => {
      [[0, 261.63], [.5, 349.23], [1.25, 349.23], [1.5, 349.23], [2, 440], [2.5, 392], [3.25, 349.23], [3.5, 392], [4, 440], [4.5, 349.23], [5.25, 349.23], [5.5, 440], [6, 523.25], [6.5, 587.33]].forEach(([d, f]) => box(t + d, f * 2, .23, b));
      [[.5, 174.61], [1.5, 220], [2.5, 130.81], [3.5, 196], [4.5, 174.61], [5.5, 220], [6.5, 116.54]].forEach(([d, f]) => tone(t + d, f * 2, 1.5, .1, { type: 'triangle', attack: .03, wet: .5, bus: b }));
      [.2, 2.1, 3.7, 5.2, 7.1].forEach((d, i) => { tone(t + d, 90 + i * 6, .5, .12, { to: 38, wet: .8, bus: b }); for (let k = 0; k < 6; k++) air(t + d + .12 + k * .07, .07, .035, { type: 'highpass', f: 5200 + k * 300, wet: .7, bus: b }); });
    },
    // 圣诞皮肤：八音盒版《平安夜》，远处有雪橇铃
    christmasAttic: (t, b) => {
      [[0, 392], [.54, 440], [.72, 392], [1.08, 329.63], [2.16, 392], [2.7, 440], [2.88, 392], [3.24, 329.63], [4.32, 587.33], [5.04, 587.33], [5.4, 493.88], [6.48, 523.25], [7.2, 523.25], [7.56, 392]].forEach(([d, f]) => box(t + d, f * 2, .23, b));
      [[0, 130.81], [1.08, 164.81], [2.16, 130.81], [3.24, 164.81], [4.32, 98], [5.4, 146.83], [6.48, 130.81], [7.56, 164.81]].forEach(([d, f]) => tone(t + d, f * 2, 1.5, .1, { type: 'triangle', attack: .03, wet: .5, bus: b }));
      for (let i = 0; i < 12; i++) air(t + i * .36, .09, i % 3 ? .06 : .13, { type: 'highpass', f: 6500, wet: .5, bus: b });
    },
  };

  const tunnel = from => { const t0 = ctx.currentTime + .02;   // 时间从电梯失控算起，1.15 秒开门
      if (amb) { amb.gain.setTargetAtTime(0, t0, .15); amb = null; }
      const at = (d, f) => { if (d >= from) f(t0 + d - from); }, G = 1.15, long = (a, b, f) => { const s = Math.max(a, from); if (b - s > .2) f(t0 + s - from, b - s); };
      long(0, G + .2, (t, d) => { air(t, d, .6, { type: 'lowpass', f: 90, to: 260, attack: .4 }); tone(t, 42, d, .3, { type: 'sawtooth', to: 74, attack: .3 }); }); for (let i = 0, d = 0; d < G; i++, d += Math.max(.045, .16 - i * .012)) at(d, t => tone(t, 900 + i * 130, .06, .22, { type: 'square', to: 500, wet: .5 }));
      at(G, t => { air(t, .95, .5, { f: 800, to: 420, q: 1.1, attack: .25, wet: .3 }); air(t, 1.6, .6, { f: 260, to: 1500, attack: .9, wet: .6 }); });
      long(G, G + 4.7, (t, d) => { air(t, d, .34, { f: 420, to: 1300, q: .7, attack: .8, wet: .5 }); [110, 164.81, 220, 277.18].forEach((f, i) => tone(t, f, d + .4, .07, { type: i % 2 ? 'triangle' : 'sine', to: f * 1.5, glide: d, attack: 1, wet: .9 })); });
      for (let d = G + .3, gap = .42; d < G + 3.5; d += gap, gap = Math.max(.085, gap * .87)) at(d, t => { tone(t, 1900, .05, .2, { type: 'triangle', to: 1200, wet: .5 }); air(t, .02, .3, { f: 3200, q: 1.5 }); });
      [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24].forEach((n, i) => at(G + 1.1 + i * .2, t => box(t, 440 * 2 ** (n / 12), .085)));
      for (let i = 0; i < 6; i++) at(G + 3.5 + i * .1, t => { tone(t, 240 + i * 26, .09, .4, { to: 120, wet: .4 }); air(t, .035, .7, { f: 2300, q: 1.2 }); });
      at(G + 4.14, t => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(t + i * .045, f, .26, 1.2)); tone(t, 70, .4, .5, { to: 40 }); });
      long(G + 4.6, G + 5.75, (t, d) => { air(t, d, .8, { type: 'highpass', f: 400, to: 7000, attack: d * .9, wet: .5 }); tone(t, 180, d, .22, { to: 1500, attack: d * .8, wet: .6 }); });
      at(G + 5.75, t => { tone(t, 110, 1.1, .8, { to: 32 }); air(t, 1.8, .6, { type: 'highpass', f: 3000, to: 1200, wet: .8 }); [1046.5, 1318.5, 1568, 2093, 2637, 3136].forEach((f, i) => box(t + .1 + i * .085, f, .15)); });
      [6.3, 6.42].forEach(d => at(G + d - .55 + .0, t => { tone(t, 300, .12, .4, { to: 70 }); air(t, .1, .7, { type: 'lowpass', f: 2400, wet: .4 }); }));
    };

  return {
    wire, PLACE,
    click: () => play(t => { air(t, .04, .7, { type: 'highpass', f: 1800 }); tone(t, 1150, .09, .42, { to: 700, wet: .4 }); }),
    close: () => play(t => {
      if (amb) { amb.gain.cancelScheduledValues(t); amb.gain.setTargetAtTime(0, t, .18); amb = null; }
      air(t, .95, .5, { f: 480, to: 950, q: 1, attack: .35, wet: .3 }); air(t, .98, .3, { type: 'lowpass', f: 130, attack: .3 });
      tone(t + .9, 95, .22, .5, { to: 46 }); tone(t + .9, 260, .13, .4, { to: 120, wet: .5 }); air(t + .9, .08, .8, { type: 'lowpass', f: 1100, wet: .5 }); tone(t + .9, 620, .35, .1, { wet: .8 }); tone(t + .9, 1187, .25, .06, { wet: .8 });
    }),
    move: sec => play(t => {
      const g = ctx.createGain(), q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 620; q.Q.value = .9; q.connect(g); g.connect(out);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .35); g.gain.setValueAtTime(.3, t + Math.max(.4, sec - .45)); g.gain.linearRampToValueAtTime(0, t + sec + .1);
      hum = [['sawtooth', 1, .35], ['sine', 2, .5], ['sawtooth', 4.02, .22], ['triangle', 6.03, .3]].map(([type, m, v]) => {
        const s = ctx.createOscillator(), a = ctx.createGain(); s.type = type; a.gain.value = v; s.connect(a); a.connect(q);
        s.frequency.setValueAtTime(38 * m, t); s.frequency.linearRampToValueAtTime(58 * m, t + Math.min(.8, sec * .4)); s.frequency.setValueAtTime(58 * m, t + sec * .6); s.frequency.linearRampToValueAtTime(36 * m, t + sec + .1);
        s.start(t); s.stop(t + sec + .15); return s;
      });
    }),
    tick: () => play(t => { tone(t, 2100, .07, .5, { to: 1500, wet: .6 }); air(t, .025, .9, { f: 3000, q: 1.2 }); }),
    // 和真电梯一样：上行响一声，下行响两声
    ding: up => play(t => { bell(t, 1174.66, .42); if (!up) bell(t + .4, 932.33, .4); }),
    open: name => play(t => {
      tone(t, 70, .14, .32, { to: 48 }); tone(t, 210, .1, .3, { to: 120, wet: .4 }); air(t, .06, .6, { type: 'lowpass', f: 1000, wet: .4 });
      air(t + .03, .95, .48, { f: 800, to: 420, q: 1.1, attack: .25, wet: .3 });
      amb = ctx.createGain(); amb.gain.value = 1; amb.connect(out); PLACE[name]?.(t + .55, amb);
    }),
    // ---- 圣诞彩蛋 ----
    knock: n => play(t => { tone(t, 150 - n * 6, .16, .4, { to: 70, wet: .4 }); air(t, .3, .35, { type: 'lowpass', f: 900 - n * 60, to: 260, wet: .3 }); if (n > 3) for (let i = 0; i < n; i++) air(t + .1 + i * .07, .08, .1, { type: 'highpass', f: 6500, wet: .6 }); if (n > 4) tone(t + .2, 95, .3, .25, { type: 'sawtooth', to: 80, wet: .6 }); }),
    land: () => play(t => { air(t, .32, .5, { f: 900, to: 260, attack: .1 }); tone(t + .26, 120, .35, .7, { to: 42 }); air(t + .26, .9, .5, { type: 'lowpass', f: 1400, to: 300, wet: .5 }); for (let i = 0; i < 6; i++) air(t + .3 + i * .06, .1, .14, { type: 'highpass', f: 6000, wet: .7 }); }),
    steps: () => play(t => [0, .3, .6, .9].forEach((d, i) => { tone(t + d, 140, .1, .3, { to: 70 }); air(t + d, .05, .3, { type: 'lowpass', f: 800 }); air(t + d + .05, .08, .1, { type: 'highpass', f: 6500, wet: .5 }); })),
    // 呵呵呵：用共振峰合成的低嗓音
    hoho: () => play(t => [0, .36, .72].forEach((d, i) => {
      air(t + d, .1, .22, { f: 700, q: .6, attack: .03 });
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(128 - i * 5, t + d + .05); o.frequency.exponentialRampToValueAtTime(92 - i * 4, t + d + .32);
      [[430, 7, 1], [820, 9, .65], [2500, 10, .09]].forEach(([f, q, v]) => { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; o.connect(b); b.connect(env(t + d + .05, .3, v * 1.5, .04, null, .35)); }); o.start(t + d + .05); o.stop(t + d + .4);
    })),
    gift: i => play(t => { [1047, 1319, 1568, 2093, 2637].forEach((f, k) => box(t + k * .07, f * (i ? 1.122 : 1), .13)); air(t, .8, .16, { type: 'highpass', f: 2000, to: 7000, attack: .5, wet: .6 }); }),
    // 铃儿响叮当，八音盒版
    carol: () => play(t => { if (amb) amb.gain.setTargetAtTime(0, t, .2); amb = ctx.createGain(); amb.connect(out); const q = .26; [[0, 659], [1, 659], [2, 659], [4, 659], [5, 659], [6, 659], [8, 659], [9, 784], [10, 523], [11.5, 587], [12, 659], [16, 698], [17, 698], [18, 698], [19.5, 698], [20, 698], [21, 659], [22, 659], [24, 784], [25, 784], [26, 698], [27, 587], [28, 523]].forEach(([b, f]) => box(t + b * q, f * 2, .2, amb)); for (let b = 0; b < 30; b++) air(t + b * q, .07, b % 2 ? .05 : .1, { type: 'highpass', f: 6500, wet: .5, bus: amb }); }),
    // ---- 换年的时空隧道 ---- clock() 是动画走到第几秒。手机什么时候放行，就从那一刻的画面接着放，不会整段丢掉
    warp(clock) {
      if (!on || !start()) return; let done = false;
      const go = () => { if (done || ctx.state !== 'running') return; done = true; const from = clock(); if (from < 7.4) tunnel(from); };
      ctx.addEventListener('statechange', go); ctx.resume().catch(() => { }); go();
    },
    // 现在能不能出声（关了声音也算可以，反正不用响）；最多等 ms 毫秒
    ready: async (ms = 420) => { if (!on || !start()) return true; ctx.resume().catch(() => { }); for (const end = Date.now() + ms; ctx.state !== 'running' && Date.now() < end;) await new Promise(r => setTimeout(r, 25)); return ctx.state === 'running'; },
    firework: (wait = 0) => play(s => { const t = s + wait; tone(t, 520, .72, .09, { to: 1700, attack: .1, wet: .5 }); air(t, .7, .1, { f: 900, to: 2600, attack: .3 }); const b = t + .75; tone(b, 130, .7, .6, { to: 36, wet: .5 }); air(b, .5, .5, { type: 'lowpass', f: 1600, to: 260, wet: .6 }); for (let i = 0; i < 14; i++) air(b + .18 + i * .055 + Math.random() * .03, .05, .13, { type: 'highpass', f: 4200 + Math.random() * 3000, wet: .6 }); }),
    whoosh: () => play(t => { air(t, .5, .6, { f: 300, to: 2200, attack: .1, wet: .5 }); tone(t, 180, .45, .2, { to: 900 }); }),
    enter: () => play(t => { [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => tone(t + i * .065, f, .9, .14, { wet: 1 })); air(t, .9, .2, { type: 'highpass', f: 1500, to: 6000, attack: .6, wet: .5 }); }),
    // 第一次碰屏幕时悄悄把声音打开，本身不出声；之后按按钮、换楼层、点东西才响
    unlock: () => { if (on && start() && ctx.state !== 'running') ctx.resume().catch(() => { }); },
    get on() { return on; }, get awake() { return !on || ctx?.state === 'running'; },
    toggle() {
      on = !on; try { localStorage.setItem('zzsoq-sound', on ? 'on' : 'off'); } catch { }
      if (ctx) out.gain.setTargetAtTime(on ? .75 : 0, ctx.currentTime, .04);
      if (on) this.click(); return on;
    },
    sleep: hidden => { if (ctx) hidden ? ctx.suspend() : on && ctx.resume(); },
  };
})();
