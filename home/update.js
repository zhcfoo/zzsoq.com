/* 右上角的刷新按钮，和“有新版本”的提示。
   做法：隔一阵悄悄取一次首页，和现在打开的这份比一比。比的是引用的文件版本（?v=）和开头的网站目录，
   所以换代码、加页面、改小黑板都能发现，不用另外维护版本号。只提示，不会自己刷新，免得打断正在看的人。 */
{
  const EVERY = 5 * 60e3, GAP = 15e3;   // 每 5 分钟查一次；切回网页时也查，但两次至少隔 15 秒
  const btn = document.getElementById('fresh'), tip = document.getElementById('newver');
  const mark = doc => [...doc.querySelectorAll('link[rel=stylesheet],script[src*="?v="]')].map(e => e.getAttribute('href') || e.getAttribute('src')).concat([...doc.querySelectorAll('script:not([src])')].map(s => s.textContent.trim())).join('\n');
  const mine = mark(document);
  let last = 0, found = false;

  const reload = () => { btn.classList.add('spin'); SOUND.click(); setTimeout(() => location.reload(), 350); };
  const check = async () => {
    if (found || document.hidden || Date.now() - last < GAP) return;
    last = Date.now();
    try {
      const r = await fetch(location.pathname, { cache: 'no-store' }); if (!r.ok) return;
      const html = await r.text(); if (!/<main/.test(html)) return;   // 取到的不是首页（比如连着要登录的 Wi-Fi）
      if (mark(new DOMParser().parseFromString(html, 'text/html')) === mine) return;
      found = true; btn.classList.add('new'); btn.setAttribute('aria-label', '有新版本，刷新网页'); tip.hidden = false; requestAnimationFrame(() => tip.classList.add('in'));
    } catch { }   // 没网就算了，下次再查
  };

  btn.addEventListener('click', reload);
  tip.addEventListener('click', e => { if (e.target.closest('[data-later]')) { tip.classList.remove('in'); setTimeout(() => { tip.hidden = true; }, 300); } else reload(); });
  setTimeout(check, 6000); setInterval(check, EVERY);
  document.addEventListener('visibilitychange', check); addEventListener('pageshow', check); addEventListener('online', check);
}
