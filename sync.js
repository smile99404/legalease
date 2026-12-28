/* 前端内容自动同步：SSE 实时推送 + 每 6 秒版本轮询兜底。
 * 后台保存后前端自动更新，保留当前板块与滚动位置；输入中则提示手动刷新。
 * 在纯静态托管（无 /api/version）下静默退出。
 */
(function () {
  'use strict';
  if (location.protocol === 'file:') return;
  if (location.pathname === '/admin' || location.pathname === '/admin/' || location.pathname.endsWith('admin.html')) return;

  var banner = null;
  var knownVersion = null;
  var reloading = false;

  function showBanner(info) {
    if (banner) return;
    banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:9999;background:#16222e;color:#f4f1ea;' +
      'border:1px solid #9a7b47;padding:10px 14px;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;' +
      'box-shadow:0 4px 16px rgba(0,0,0,.2);display:flex;align-items:center;gap:12px';
    var text = document.createElement('span');
    text.textContent = '内容已更新：' + (info.label || '') + '（' + (info.at || '') + '）';
    var btn = document.createElement('button');
    btn.textContent = '立即刷新';
    btn.style.cssText = 'border:1px solid #9a7b47;background:transparent;color:#f4f1ea;padding:3px 9px;cursor:pointer';
    btn.onclick = function () { reload(); };
    banner.appendChild(text);
    banner.appendChild(btn);
    document.body.appendChild(banner);
  }

  function reload() {
    if (reloading) return;
    reloading = true;
    try {
      sessionStorage.setItem('__le_scroll_y', String(window.scrollY));
      sessionStorage.setItem('__le_hash', location.hash || '');
    } catch (e) {}
    location.reload();
  }

  function hasActiveInput() {
    var el = document.activeElement;
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function onChange(info) {
    if (reloading) return;
    if (hasActiveInput()) { showBanner(info); return; }
    reload();
  }

  function fetchVersion() {
    return fetch('/api/version', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).catch(function () { return null; });
  }

  fetchVersion().then(function (v) {
    if (!v) return;
    knownVersion = v.version;
    try {
      var es = new EventSource('/api/events');
      es.addEventListener('change', function (e) {
        try {
          var info = JSON.parse(e.data);
          if (typeof info.version === 'number' && info.version === knownVersion) return;
          if (typeof info.version === 'number') knownVersion = info.version;
          onChange(info);
        } catch (err) {}
      });
      es.onerror = function () { try { es.close(); } catch (e) {} };
    } catch (e) {}
    setInterval(function () {
      if (document.hidden || reloading) return;
      fetchVersion().then(function (now) {
        if (now && typeof now.version === 'number' && knownVersion !== null && now.version !== knownVersion) {
          knownVersion = now.version;
          onChange(now.lastChange || {});
        }
      });
    }, 6000);
  });

  try {
    window.addEventListener('load', function () {
      var y = sessionStorage.getItem('__le_scroll_y');
      var h = sessionStorage.getItem('__le_hash');
      sessionStorage.removeItem('__le_scroll_y');
      sessionStorage.removeItem('__le_hash');
      if (h && location.hash !== h) {
        try { history.replaceState(null, '', h); } catch (e) {}
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
      if (y !== null) setTimeout(function () { window.scrollTo(0, Number(y) || 0); }, 120);
    });
  } catch (e) {}
})();
