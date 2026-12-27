/* 右上角的刷新按钮，和“有新版本”的提示。主页和 apps/ 里的小工具共用。
   做法：隔一阵悄悄取一次当前网页，和现在打开的这份比一比。主页比的是引用的文件版本（?v=）和开头的网站目录，
   小工具还会比页面上的文字和按钮，所以换代码、加页面、改小黑板都能发现，不用另外维护版本号。
   只提示，不会自己刷新，免得打断正在看的人。
   小工具页面没有现成的按钮和提示条，由这里补上；页面用 window.WORKING() 告诉这里手上有没有没保存的东西。 */
{
  const EVERY = 5 * 60e3, GAP = 15e3;   // 每 5 分钟查一次；切回网页时也查，但两次至少隔 15 秒
  const btn = document.getElementById('fresh'), tool = !btn; let tip = document.getElementById('newver');
  const text = doc => tool ? [...doc.querySelectorAll('body>header,body>main,body>footer,body>dialog')].map(e => e.outerHTML).join('\n') : '';
  const code = doc => [...doc.querySelectorAll('link[rel=stylesheet],script[src*="?v="]')].map(e => e.getAttribute('href') || e.getAttribute('src')).concat([...doc.querySelectorAll('script:not([src]),style:not([data-newver])')].map(s => s.textContent.trim())).join('\n');
  const asIs = text(document);   // 趁页面还没被脚本改动，先记下来
  let mine = null, last = 0, found = false, sure = false; const trip = !tool && window.TRIP;   // trip：换年的时空隧道，第一次来时用同一个提示条邀请

  if (tool) {
    document.head.insertAdjacentHTML('beforeend', `<style data-newver>
#newver{position:fixed;z-index:9;top:calc(60px + env(safe-area-inset-top));left:50%;display:flex;width:max-content;max-width:calc(100% - 24px);border-radius:22px;background:#7a2b3f;color:#fff;box-shadow:0 0 0 1px #d9b877,0 8px 20px rgb(60 14 28/.4);opacity:0;transform:translate(-50%,-8px);transition:opacity .3s,transform .3s}
#newver[hidden]{display:none}#newver.in{opacity:1;transform:translate(-50%,0)}
#newver button{min-height:44px;padding:0 4px 0 17px;border:0;border-radius:22px;background:none;color:inherit;font:600 15px/1.300 var(--cn,serif);text-align:left;cursor:pointer}#newver [data-later]{min-width:42px;padding:0 6px 0 4px;display:grid;place-items:center;opacity:.8}</style>`);
    tip = document.createElement('div'); tip.id = 'newver'; tip.setAttribute('role', 'status'); tip.hidden = true;
    tip.innerHTML = '<button type="button">有新版本，点这里刷新</button><button type="button" data-later aria-label="以后再说"><svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>';
    document.body.append(tip);
  }

  const show = t => { tip.firstElementChild.textContent = t; btn?.classList.add('new'); tip.hidden = false; requestAnimationFrame(() => tip.classList.add('in')); }, hide = () => { tip.classList.remove('in'); setTimeout(() => { if (!tip.classList.contains('in')) tip.hidden = true; }, 300); };
  let left = !!trip; const leave = () => { left = false; hide(); btn.classList.remove('new'); trip.go(); };
  const reload = () => {
    if (left && !found) return leave();
    if (!sure && window.WORKING?.()) { sure = true; tip.firstElementChild.textContent = '没保存的会丢掉，再点一次刷新'; return; }
    window.LEAVING = true; btn?.classList.add('spin'); if (typeof SOUND === 'object') SOUND.click(); setTimeout(() => location.reload(), btn ? 350 : 0);
  };
  const check = async () => {
    if (mine === null || found || document.hidden || Date.now() - last < GAP) return;
    last = Date.now();
    try {
      const r = await fetch(location.pathname, { cache: 'no-store' }); if (!r.ok) return;
      const html = await r.text(); if (!/<main/.test(html)) return;   // 取到的不是这个网页（比如连着要登录的 Wi-Fi）
      const doc = new DOMParser().parseFromString(html, 'text/html'); if (text(doc) + code(doc) === mine) return;
      found = true; btn?.setAttribute('aria-label', '有新版本，刷新网页'); show('有新版本，点这里刷新');
    } catch { }   // 没网就算了，下次再查
  };

  btn?.addEventListener('click', reload);
  tip.addEventListener('click', e => { if (e.target.closest('[data-later]')) hide(); else reload(); });
  // 刚点过更新（网页是刷新出来的）：能出声就直接出发，不能出声就在门上放个大按钮。平常打开只用提示条问一句
  if (trip) { if (performance.getEntriesByType('navigation')[0]?.type === 'reload') SOUND.ready().then(ok => { if (ok) return leave(); left = false; trip.invite(); }); else setTimeout(() => left && show(trip.label), 1900); }
  const start = () => { mine = asIs + code(document); setTimeout(check, 6000); setInterval(check, EVERY); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
  document.addEventListener('visibilitychange', check); addEventListener('pageshow', check); addEventListener('online', check);
}
