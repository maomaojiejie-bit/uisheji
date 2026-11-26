/* MOTION ATLAS — core.js
   工具函数、偏好、路由、检索面板、提示条、揭示观察器、demo 挂载。 */
window.ATLAS = window.ATLAS || {};
(function (A) {
  'use strict';

  /* ---------- 错误采集（静默，便于排查） ---------- */
  A.errors = [];
  window.addEventListener('error', function (e) {
    A.errors.push('error: ' + (e.message || '') + ' @' + (e.filename || '') + ':' + (e.lineno || ''));
  });
  window.addEventListener('unhandledrejection', function (e) {
    A.errors.push('rejection: ' + (e.reason && e.reason.message ? e.reason.message : e.reason));
  });

  /* ---------- 基础工具 ---------- */
  A.qs = function (s, r) { return (r || document).querySelector(s); };
  A.qsa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  A.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  A.raf = function (fn) {
    var id = 0;
    return function () {
      if (id) return;
      id = requestAnimationFrame(function () { id = 0; fn(); });
    };
  };
  A.clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  A.pad2 = function (n) { return n < 10 ? '0' + n : '' + n; };

  /* ---------- 偏好（主题 / 动效） ---------- */
  var KEY = 'atlas.prefs.v1';
  var prefs = { theme: 'light', motion: 'on' };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (saved.theme === 'dark' || saved.theme === 'light') prefs.theme = saved.theme;
    if (saved.motion === 'off' || saved.motion === 'on') prefs.motion = saved.motion;
  } catch (e) { /* 隐私模式忽略 */ }

  if (!localStorage.getItem(KEY)) {
    prefs.theme = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    prefs.motion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on';
  }
  A.prefs = prefs;
  A.reduced = function () { return false; };
  A.motionOn = function () { return prefs.motion === 'on'; };

  A.applyPrefs = function () {
    document.documentElement.setAttribute('data-theme', prefs.theme);
    document.documentElement.setAttribute('data-motion', prefs.motion);
    var mb = A.qs('#motionBtn'), tb = A.qs('#themeBtn');
    if (mb) {
      mb.setAttribute('aria-pressed', prefs.motion === 'on' ? 'true' : 'false');
      var t = A.qs('#motionBtnTxt');
      if (t) t.textContent = prefs.motion === 'on' ? '动效开' : '动效关';
    }
    if (tb) tb.setAttribute('aria-pressed', prefs.theme === 'dark' ? 'true' : 'false');
  };

  A.savePrefs = function () {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
  };

  /* ---------- 提示条 ---------- */
  A.toast = function (msg) {
    var wrap = A.qs('#toastWrap');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="toast-ico">' + icon('check') + '</span><span>' + A.esc(msg) + '</span>';
    wrap.appendChild(el);
    setTimeout(function () {
      el.setAttribute('data-out', '1');
      setTimeout(function () { el.remove(); }, 220);
    }, 1900);
  };

  function icon(name) {
    if (name === 'check') return '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3 8.4 6.4 12 13 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    if (name === 'arrow') return '<svg class="arrow" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3 8h9M8.6 4.4 12.4 8l-3.8 3.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    if (name === 'replay') return '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.7-3.8M13 3v2.4h-2.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    if (name === 'copy') return '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><rect x="5.4" y="5.4" width="7.2" height="7.2" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.4"></rect><path d="M10.6 4.2V3.4A1.4 1.4 0 0 0 9.2 2H3.4A1.4 1.4 0 0 0 2 3.4v5.8a1.4 1.4 0 0 0 1.4 1.4h.8" fill="none" stroke="currentColor" stroke-width="1.4"></path></svg>';
    return '';
  }
  A.icon = icon;

  /* ---------- 复制 ---------- */
  A.copy = function (text, okMsg) {
    var done = function () { A.toast(okMsg || '已复制'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { A.toast('复制失败，请手动选择'); }
      ta.remove();
    }
  };

  /* ---------- 揭示观察器 ---------- */
  var io = null;
  A.reveal = function (root) {
    var nodes = A.qsa('.rv:not([data-in])', root || document);
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.setAttribute('data-in', '1'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.setAttribute('data-in', '1');
          io.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.04 });
    }
    nodes.forEach(function (n) { io.observe(n); });
  };

  /* ---------- 索引与查找 ---------- */
  A.motion = function (id) {
    for (var i = 0; i < ATLAS.motions.length; i++) if (ATLAS.motions[i].id === id) return ATLAS.motions[i];
    return null;
  };
  A.layout = function (id) {
    for (var i = 0; i < ATLAS.layouts.length; i++) if (ATLAS.layouts[i].id === id) return ATLAS.layouts[i];
    return null;
  };
  A.style = function (id) {
    for (var i = 0; i < ATLAS.styles.length; i++) if (ATLAS.styles[i].id === id) return ATLAS.styles[i];
    return null;
  };
  A.appleItem = function (id) {
    for (var i = 0; i < ATLAS.apple.length; i++) if (ATLAS.apple[i].id === id) return ATLAS.apple[i];
    return null;
  };

  A.typeLabel = { motion: '动效', layout: '布局', style: '风格', apple: '法则', note: '见解', bg: '背景' };

  A.index = function () {
    var out = [];
    ATLAS.motions.forEach(function (m, i) {
      out.push({ type: 'motion', id: m.id, name: m.name, en: m.en, href: '#/motion/' + m.id, no: i + 1, tags: m.tags || [] });
    });
    ATLAS.layouts.forEach(function (m, i) {
      out.push({ type: 'layout', id: m.id, name: m.name, en: m.en, href: '#/layout/' + m.id, no: i + 1, tags: m.tags || [] });
    });
    ATLAS.styles.forEach(function (m, i) {
      out.push({ type: 'style', id: m.id, name: m.name, en: m.en, href: '#/styles/' + m.id, no: i + 1, tags: m.tags || [] });
    });
    ATLAS.apple.forEach(function (m, i) {
      out.push({ type: 'apple', id: m.id, name: m.name, en: m.en, href: '#/apple/' + m.id, no: i + 1, tags: [m.tag, m.summary] });
    });
    var catLabel = {};
    (ATLAS.noteCats || []).forEach(function (c) { catLabel[c.id] = c.label; });
    (ATLAS.notes || []).forEach(function (n, i) {
      out.push({
        type: 'note', id: n.id, name: n.title, en: catLabel[n.cat] || n.cat,
        href: '#/notes/' + n.id, no: i + 1, tags: [n.cat, n.why, n.bad]
      });
    });
    var bgCat = {};
    (ATLAS.bgCats || []).forEach(function (c) { bgCat[c.id] = c.label; });
    (ATLAS.bgs || []).forEach(function (b, i) {
      out.push({
        type: 'bg', id: b.id, name: b.name, en: b.en,
        href: '#/background/' + b.id, no: i + 1, tags: [bgCat[b.cat] || b.cat, b.summary].concat(b.tags || [])
      });
    });
    return out;
  };

  /* ---------- 路由 ---------- */
  A.routes = [
    { key: 'home', path: '/', label: '首页' },
    { key: 'motion', path: '/motion', label: '动效' },
    { key: 'layout', path: '/layout', label: '布局' },
    { key: 'styles', path: '/styles', label: '风格' },
    { key: 'apple', path: '/apple', label: '苹果法则' },
    { key: 'notes', path: '/notes', label: '见解' },
    { key: 'background', path: '/background', label: '背景' },
    { key: 'playground', path: '/playground', label: '实验台' },
    { key: 'checklist', path: '/checklist', label: '清单' }
  ];

  A.parseHash = function () {
    var raw = (location.hash || '#/').replace(/^#/, '');
    if (!raw || raw === '/') return { key: 'home', id: null, raw: '/' };
    var parts = raw.split('/').filter(Boolean);
    return { key: parts[0] || 'home', id: parts[1] || null, raw: '/' + parts.join('/') };
  };

  A.nav = function () {
    var nav = A.qs('#nav');
    if (!nav) return;
    var cur = A.parseHash();
    nav.innerHTML = A.routes.map(function (r) {
      var active = (r.key === cur.key) || (cur.key === 'home' && r.key === 'home');
      return '<a href="#' + r.path + '"' + (active ? ' aria-current="page"' : '') + '>' + r.label + '</a>';
    }).join('');
  };

  /* ---------- 顶栏滚动进度 ---------- */
  function progressBar() {
    var bar = A.qs('#topProgress');
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? A.clamp(window.scrollY / h, 0, 1) : 0;
    bar.style.width = (p * 100).toFixed(2) + '%';
  }

  /* ---------- 检索面板 ---------- */
  var pal = { open: false, items: [], active: 0 };

  function palEls() {
    return { root: A.qs('#palette'), input: A.qs('#paletteInput'), list: A.qs('#paletteList'), count: A.qs('#paletteCount') };
  }

  function score(item, q) {
    var hay = (item.name + ' ' + item.en + ' ' + (item.tags || []).join(' ') + ' ' + A.typeLabel[item.type]).toLowerCase();
    var needle = q.toLowerCase();
    if (!needle) return 1;
    if (item.name.toLowerCase().indexOf(needle) === 0) return 100;
    if (item.name.toLowerCase().indexOf(needle) > -1) return 80;
    if (item.en.toLowerCase().indexOf(needle) > -1) return 60;
    if (hay.indexOf(needle) > -1) return 40;
    // 逐字符模糊
    var i = 0;
    for (var c = 0; c < hay.length && i < needle.length; c++) if (hay[c] === needle[i]) i++;
    return i === needle.length ? 10 : 0;
  }

  function renderPalette() {
    var els = palEls();
    if (!els.list) return;
    var q = els.input.value.trim();
    var all = A.index();
    var hits;
    if (!q) {
      /* 空查询给一份四层混编的起手清单，而不是把前 14 条动效倒出来 */
      var want = { motion: 5, layout: 3, style: 3, apple: 3 };
      hits = all.filter(function (it) {
        if (want[it.type] > 0) { want[it.type]--; return true; }
        return false;
      });
    } else {
      hits = all
        .map(function (it) { return { it: it, s: score(it, q) }; })
        .filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 14)
        .map(function (x) { return x.it; });
    }
    pal.items = hits;
    pal.active = Math.min(pal.active, Math.max(0, hits.length - 1));
    if (!hits.length) {
      els.list.innerHTML = '<div class="palette-empty">没有匹配的条目。试试「弹簧」「网格」「玻璃」。</div>';
      if (els.count) els.count.textContent = '0 条';
      return;
    }
    els.list.innerHTML = hits.map(function (it, i) {
      return '<a class="palette-item" role="option" href="' + it.href + '" data-i="' + i + '"' +
        (i === pal.active ? ' data-active="1" aria-selected="true"' : ' aria-selected="false"') + '>' +
        '<span class="pi-type">' + A.typeLabel[it.type] + '</span>' +
        '<span class="pi-name">' + A.esc(it.name) + '</span>' +
        '<span class="pi-en">' + A.esc(it.en) + '</span></a>';
    }).join('');
    if (els.count) {
      els.count.textContent = q
        ? hits.length + ' 条结果'
        : '共 ' + all.length + ' 条 · 输入关键词筛';
    }
  }

  function openPalette() {
    var els = palEls();
    if (!els.root || pal.open) return;
    pal.open = true;
    pal.active = 0;
    els.root.hidden = false;
    els.input.value = '';
    renderPalette();
    setTimeout(function () { els.input.focus(); }, 20);
  }

  function closePalette() {
    var els = palEls();
    if (!els.root) return;
    pal.open = false;
    els.root.hidden = true;
  }

  A.openPalette = openPalette;
  A.closePalette = closePalette;

  function wirePalette() {
    var els = palEls();
    if (!els.root) return;
    els.input.addEventListener('input', function () { pal.active = 0; renderPalette(); });
    els.input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        var dir = e.key === 'ArrowDown' ? 1 : -1;
        pal.active = (pal.active + dir + pal.items.length) % (pal.items.length || 1);
        renderPalette();
        var act = A.qs('[data-active="1"]', els.list);
        if (act) act.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        var it = pal.items[pal.active];
        if (it) { closePalette(); location.hash = it.href.replace(/^#/, '#'); }
      }
    });
    els.root.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-palette]')) closePalette();
      var item = e.target.closest('.palette-item');
      if (item) closePalette();
    });
    els.list.addEventListener('pointerenter', function (e) {
      var item = e.target.closest('.palette-item');
      if (!item) return;
      pal.active = Number(item.dataset.i);
      A.qsa('.palette-item', els.list).forEach(function (n) {
        var on = Number(n.dataset.i) === pal.active;
        n.toggleAttribute('data-active', on);
        n.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }, true);
  }

  /* ---------- 快捷键 ---------- */
  function wireKeys() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault(); openPalette(); return;
      }
      if (e.key === '/' && !typing && !pal.open) { e.preventDefault(); openPalette(); return; }
      if (e.key === 'Escape') {
        if (pal.open) { closePalette(); return; }
      }
    });
  }

  /* ---------- demo 挂载 ---------- */
  A.mountAll = function (root) {
    var scope = root || document;
    A.qsa('[data-m]', scope).forEach(function (stage) {
      var item = A.motion(stage.dataset.m);
      if (!item || !item.demo) return;
      mount(stage, item.demo, item);
    });
    A.qsa('[data-k]', scope).forEach(function (stage) {
      /* 只挂真正注册过的引擎，别把无关节点当舞台 */
      if (!A.engines || !A.engines[stage.dataset.k]) return;
      mount(stage, { engine: stage.dataset.k, mode: stage.dataset.mode }, A.appleItem(stage.dataset.apple));
    });
  };

  function mount(stage, cfg, item) {
    var eng = A.engines && A.engines[cfg.engine];
    if (!eng) { stage.innerHTML = '<span class="stage-label">missing demo: ' + A.esc(cfg.engine) + '</span>'; return; }
    var api = null;
    try { api = eng(stage, cfg, item) || {}; } catch (err) {
      A.errors.push('engine ' + cfg.engine + ': ' + err.message);
      stage.innerHTML = '<span class="stage-label">demo error: ' + A.esc(cfg.engine) + '</span>';
      return;
    }
    stage.__play = api.play || null;
    stage.__api = api;
    // 目录卡片：指针进入时播放一次
    var card = stage.closest('.mcard, .p-card, .lcard, .scard');
    if (card) {
      card.addEventListener('pointerenter', function () { if (api.play) api.play(); });
      card.addEventListener('focusin', function () { if (api.play) api.play(); });
    }
  }
  A.mountDemo = mount;

  /* ---------- 代码块复制（事件委托） ---------- */
  function wireCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn) return;
      var sel = btn.getAttribute('data-copy');
      var src = sel === 'self'
        ? (btn.closest('.code') || {}).querySelector
          ? btn.closest('.code').querySelector('pre')
          : null
        : A.qs(sel);
      var text = src ? src.textContent : '';
      if (text) A.copy(text);
    });
  }

  /* ---------- 启动 ---------- */
  A.boot = function () {
    A.applyPrefs();
    A.nav();
    wirePalette();
    wireKeys();
    wireCopy();
    progressBar();

    var mb = A.qs('#motionBtn');
    if (mb) mb.addEventListener('click', function () {
      prefs.motion = prefs.motion === 'on' ? 'off' : 'on';
      A.applyPrefs(); A.savePrefs();
      A.toast(prefs.motion === 'on' ? '动效已开启' : '已切换为减弱动效');
    });
    var tb = A.qs('#themeBtn');
    if (tb) tb.addEventListener('click', function () {
      prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
      A.applyPrefs(); A.savePrefs();
    });
    var sb = A.qs('#searchBtn');
    if (sb) sb.addEventListener('click', openPalette);

    var y = A.qs('#year');
    if (y) y.textContent = new Date().getFullYear();

    window.addEventListener('scroll', A.raf(progressBar), { passive: true });
    window.addEventListener('resize', A.raf(progressBar));

    // 内部链接：记录滚动位置以还原
    A.render();
    window.addEventListener('hashchange', function () {
      A.render();
    });
  };

  A.render = function () {
    var route = A.parseHash();
    var app = A.qs('#app');
    if (!app || !A.pages) return;
    A.closePalette();
    var out = A.pages(route) || '';
    app.innerHTML = out;
    A.nav();
    A.mountAll(app);
    A.reveal(app);
    if (A.afterRender) A.afterRender(route, app);
    if (!route.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
    progressBar();
    document.title = (A.pageTitle ? A.pageTitle(route) : 'MOTION ATLAS');
  };

  document.addEventListener('DOMContentLoaded', function () { A.boot(); });
})(window.ATLAS);
