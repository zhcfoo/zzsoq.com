/* 小工具左上角的“返回”：回到上一页。直接打开的没有上一页，就按链接去主页的常用工具（#tools） */
document.querySelector('header a').addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || history.length < 2 || !document.referrer.startsWith(location.origin + '/')) return;
  e.preventDefault(); history.back();
});
