/* 前端内容自动同步：监听管理后台的数据变更，自动刷新页面。
 * 在 GitHub Pages 等纯静态托管下无 /api/version，脚本静默退出，不影响线上版。
 */
(function () {
  'use strict';
  if (location.protocol === 'file:') return;
  if (location.pathname === '/admin' || location.pathname === '/admin/' || location.pathname.endsWith('admin.html')) return;

  var banner = null;

  function showBanner(info) {
    if (banner) return;
    banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:9999;background:#16222e;color:#f4f1ea;' +
      'border:1px solid #9a7b47;padding:10px 14px;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;' +
      'box-shadow:0 4px 16px rgba(0,0,0,.2);display:flex;align-items:center;gap:12px';
    var text = document.createElement('span');
    text.textContent = '内容已更新：' + (info.label || '') + ' ' + (info.action || '') + '（' + (info.at || '') + '）';
    var btn = document.createElement('button');
    btn.textContent = '立即刷新';
    btn.style.cssText = 'border:1px solid #9a7b47;background:transparent;color:#f4f1ea;padding:3px 9px;cursor:pointer';
    btn.onclick = function () { reload(); };
    banner.appendChild(text);
    banner.appendChild(btn);
    document.body.appendChild(banner);
  }

  function reload() {
    var y = window.scrollY;
    var hash = location.hash;
    try { sessionStorage.setItem('__le_scroll_y', String(y)); } catch (e) {}
    location.reload();
    if (hash) location.hash = hash;
  }

  function hasActiveInput() {
    var el = document.activeElement;
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function onChange(info) {
    if (hasActiveInput()) { showBanner(info); return; }
    reload();
  }

  fetch('/api/version', { cache: 'no-store' }).then(function (r) {
    if (!r.ok) throw new Error('no backend');
    return r.json();
  }).then(function () {
    var es = new EventSource('/api/events');
    es.addEventListener('change', function (e) {
      try { onChange(JSON.parse(e.data)); } catch (err) {}
    });
    es.onerror = function () {
      es.close();
      setTimeout(function () {
        fetch('/api/version', { cache: 'no-store' }).then(function (r) {
          if (r.ok) location.reload();
        }).catch(function () {});
      }, 3000);
    };
  }).catch(function () {});

  try {
    var y = sessionStorage.getItem('__le_scroll_y');
    if (y !== null) {
      sessionStorage.removeItem('__le_scroll_y');
      window.addEventListener('load', function () { window.scrollTo(0, Number(y) || 0); }, { once: true });
    }
  } catch (e) {}
})();
