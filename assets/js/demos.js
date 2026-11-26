/* MOTION ATLAS — demos.js
   每个条目对应一个 demo 渲染器：engine(stage, cfg, item) -> { play() }
   统一遵守：只动 transform / opacity / filter；减弱动效时直接落到终态。 */
window.ATLAS = window.ATLAS || {};
(function (A) {
  'use strict';

  var E = A.engines = {};
  function on() { return A.motionOn(); }
  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
  function once(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  /* 弹簧驱动：response(秒) + damping(1 = 不过冲) */
  A.springTo = function (o) {
    var k = Math.pow(2 * Math.PI / (o.response || 0.35), 2);
    var zeta = o.damping == null ? 1 : o.damping;
    var c = 2 * zeta * Math.sqrt(k);
    var x = o.from || 0, v = o.velocity || 0, last = performance.now();
    if (!on()) { o.onFrame(o.to); if (o.onDone) o.onDone(); return; }
    function frame(t) {
      var dt = Math.min(0.05, (t - last) / 1000) || 0.016;
      last = t;
      var a = -k * (x - o.to) - c * v;
      v += a * dt; x += v * dt;
      if (Math.abs(v) < 0.6 && Math.abs(x - o.to) < 0.4) { o.onFrame(o.to); if (o.onDone) o.onDone(); return; }
      o.onFrame(x);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };

  /* ---------- 1. 按下反馈 ---------- */
  E.press = function (stage) {
    stage.innerHTML = '<div class="d-center"><button class="d-btn" type="button">按下我</button><span class="d-hint">按下即变，不等松手</span></div>';
    var btn = stage.querySelector('.d-btn');
    btn.addEventListener('pointerdown', function () { btn.dataset.on = '1'; });
    btn.addEventListener('pointerup', function () { btn.removeAttribute('data-on'); });
    btn.addEventListener('pointerleave', function () { btn.removeAttribute('data-on'); });
    return {
      play: function () {
        btn.dataset.on = '1';
        setTimeout(function () { btn.removeAttribute('data-on'); }, 180);
      }
    };
  };

  /* ---------- 2. 涟漪 ---------- */
  E.ripple = function (stage) {
    stage.innerHTML = '<button class="d-rip" type="button">点我试试</button>';
    var box = stage.querySelector('.d-rip');
    function spawn(x, y) {
      var r = box.getBoundingClientRect();
      var size = Math.max(r.width, r.height) * 2.2;
      var s = document.createElement('span');
      s.className = 'd-rip-dot';
      s.style.width = s.style.height = size + 'px';
      s.style.left = (x - r.left) + 'px';
      s.style.top = (y - r.top) + 'px';
      s.style.margin = (-size / 2) + 'px 0 0 ' + (-size / 2) + 'px';
      box.appendChild(s);
      s.addEventListener('animationend', function () { s.remove(); });
    }
    box.addEventListener('pointerdown', function (e) { if (on()) spawn(e.clientX, e.clientY); });
    return {
      play: function () {
        var r = box.getBoundingClientRect();
        spawn(r.left + r.width * .34, r.top + r.height * .5);
        setTimeout(function () { spawn(r.left + r.width * .72, r.top + r.height * .46); }, 160);
      }
    };
  };

  /* ---------- 3. 悬浮抬升 ---------- */
  E.lift = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-liftrow">' +
      '<button class="d-mini" type="button"><b>模板 A</b><span>12 个页面</span></button>' +
      '<button class="d-mini" type="button"><b>模板 B</b><span>8 个页面</span></button>' +
      '<button class="d-mini" type="button"><b>模板 C</b><span>16 个页面</span></button>' +
      '</div></div>';
    var cards = A.qsa('.d-mini', stage);
    return {
      play: function () {
        cards.forEach(function (c, i) { c.removeAttribute('data-hover'); });
        setTimeout(function () { cards[1].dataset.hover = '1'; }, 60);
        setTimeout(function () { cards[1].removeAttribute('data-hover'); }, 1400);
      }
    };
  };

  /* ---------- 4. 磁吸按钮 ---------- */
  E.magnetic = function (stage) {
    stage.innerHTML = '<div class="d-center d-magzone"><button class="d-btn d-mag" type="button">靠近我</button></div>';
    var zone = stage.querySelector('.d-magzone'), btn = stage.querySelector('.d-mag');
    var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 }, running = false;
    function tick() {
      cur.x += (tgt.x - cur.x) * .18;
      cur.y += (tgt.y - cur.y) * .18;
      btn.style.transform = 'translate(' + cur.x.toFixed(2) + 'px,' + cur.y.toFixed(2) + 'px)';
      if (Math.abs(tgt.x - cur.x) > .2 || Math.abs(tgt.y - cur.y) > .2) requestAnimationFrame(tick);
      else running = false;
    }
    function go(x, y) {
      tgt.x = A.clamp(x, -12, 12); tgt.y = A.clamp(y, -10, 10);
      if (!running && on()) { running = true; requestAnimationFrame(tick); }
    }
    zone.addEventListener('pointermove', function (e) {
      var r = zone.getBoundingClientRect();
      go((e.clientX - r.left - r.width / 2) * .18, (e.clientY - r.top - r.height / 2) * .18);
    });
    zone.addEventListener('pointerleave', function () { go(0, 0); });
    return {
      play: function () {
        btn.style.transition = 'none';
        go(11, -8); setTimeout(function () { go(0, 0); }, 620);
      }
    };
  };

  /* ---------- 5. 开关 ---------- */
  E.toggle = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-toggle-wrap">' +
      '<button class="d-switch" type="button" role="switch" aria-checked="false" aria-label="示例开关"><span class="d-knob"></span></button>' +
      '<button class="d-switch" type="button" role="switch" aria-checked="false" aria-label="示例开关"><span class="d-knob"></span></button>' +
      '<button class="d-switch" type="button" role="switch" aria-checked="true" aria-label="示例开关"><span class="d-knob"></span></button>' +
      '</div><span class="d-hint">320ms · 带一点过冲</span></div>';
    var sws = A.qsa('.d-switch', stage);
    sws.forEach(function (s) {
      s.addEventListener('click', function () {
        s.setAttribute('aria-checked', s.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      });
    });
    return {
      play: function () {
        sws.forEach(function (s, i) {
          setTimeout(function () {
            s.setAttribute('aria-checked', s.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
          }, i * 90);
        });
        setTimeout(function () { sws[0].setAttribute('aria-checked', 'false'); }, 900);
      }
    };
  };

  /* ---------- 6. 提示条 ---------- */
  E.toast = function (stage) {
    stage.innerHTML = '<div class="d-center"><button class="d-btn" type="button">保存更改</button></div>';
    var btn = stage.querySelector('.d-btn');
    function fire() {
      var t = h('<div class="d-toast"><span class="d-toast-dot"></span>已保存到草稿箱</div>');
      stage.appendChild(t);
      setTimeout(function () {
        t.dataset.out = '1';
        setTimeout(function () { t.remove(); }, 300);
      }, 1800);
    }
    btn.addEventListener('click', fire);
    var timers = [];
    return {
      play: function () {
        timers.forEach(clearTimeout); timers.length = 0;
        A.qsa('.d-toast', stage).forEach(function (n) { n.remove(); });
        btn.dataset.on = '1';
        timers.push(setTimeout(function () { btn.removeAttribute('data-on'); fire(); }, 120));
      }
    };
  };

  /* ---------- 7. 图标变形 ---------- */
  E.iconmorph = function (stage) {
    stage.innerHTML = '<div class="d-center"><button class="d-burger" type="button" aria-expanded="false" aria-label="菜单"><span></span><span></span><span></span></button><span class="d-hint">同一条线转身</span></div>';
    var b = stage.querySelector('.d-burger');
    function flip() { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); }
    b.addEventListener('click', flip);
    return { play: function () { flip(); setTimeout(flip, 700); } };
  };

  /* ---------- 8~11. 入场（up / blur / pop） ---------- */
  E.entr = function (stage, cfg) {
    var mode = (cfg && cfg.mode) || 'up';
    stage.innerHTML = '<div class="d-center"><div class="d-enter d-enter--' + mode + '">' +
      '<div class="d-enter-art"></div>' +
      '<div class="d-enter-body"><b>Night Session</b><span>3 tracks · 12 min</span></div>' +
      '</div></div>';
    var box = stage.querySelector('.d-enter');
    function play() {
      if (!on()) { box.setAttribute('data-in', '1'); return; }
      box.removeAttribute('data-in');
      box.style.animation = 'none';
      void box.offsetWidth;
      box.style.animation = '';
      requestAnimationFrame(function () { box.setAttribute('data-in', '1'); });
    }
    return { play: play };
  };

  /* ---------- 12. 依次入场 ---------- */
  E.stagger = function (stage) {
    stage.innerHTML = '<div class="d-stag">' +
      ['通知设置', '播放列表', '下载管理', '外观', '快捷键'].map(function (t) {
        return '<div class="d-stag-row"><i></i><span>' + t + '</span></div>';
      }).join('') + '</div>';
    var rows = A.qsa('.d-stag-row', stage);
    function play() {
      rows.forEach(function (r) { r.removeAttribute('data-in'); r.style.transitionDelay = ''; });
      void stage.offsetWidth;
      rows.forEach(function (r, i) {
        r.style.transitionDelay = (i * 55) + 'ms';
        r.setAttribute('data-in', '1');
      });
    }
    return { play: play };
  };

  /* ---------- 13. 遮罩揭示 ---------- */
  E.mask = function (stage) {
    stage.innerHTML = '<div class="d-maskbox"><span class="d-maskline">The light</span><span class="d-maskline d-maskline--2">has direction.</span></div>';
    var lines = A.qsa('.d-maskline', stage);
    function play() {
      lines.forEach(function (l) { l.removeAttribute('data-in'); });
      void stage.offsetWidth;
      lines.forEach(function (l, i) { setTimeout(function () { l.setAttribute('data-in', '1'); }, i * 130); });
    }
    return { play: play };
  };

  /* ---------- 14. 文字解码 ---------- */
  E.typewriter = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-decode" aria-label="DECODING SIGNAL">DECODING SIGNAL</div></div>';
    var out = stage.querySelector('.d-decode');
    var pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+';
    var full = 'DECODING SIGNAL', shown = 0;
    function play() {
      shown = 0;
      if (!on()) { out.textContent = full; return; }
      var t = setInterval(function () {
        shown++;
        out.textContent = full.split('').map(function (c, i) {
          if (c === ' ') return ' ';
          if (i < shown) return c;
          return pool[(Math.random() * pool.length) | 0];
        }).join('');
        if (shown >= full.length) clearInterval(t);
      }, 42);
    }
    return { play: play };
  };

  /* ---------- 15. 数字滚动 ---------- */
  E.countup = function (stage) {
    stage.innerHTML = '<div class="d-center d-count"><div class="d-count-num">0</div><div class="d-count-cap">本周新增文件</div></div>';
    var out = stage.querySelector('.d-count-num');
    var target = 1284;
    function play() {
      if (!on()) { out.textContent = target.toLocaleString(); return; }
      var t0 = performance.now(), dur = 1200;
      function frame(t) {
        var p = Math.min(1, (t - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        out.textContent = Math.round(target * e).toLocaleString();
        if (p < 1) requestAnimationFrame(frame);
      }
      out.textContent = '0';
      requestAnimationFrame(frame);
    }
    return { play: play };
  };

  /* ---------- 16. 编排出场 ---------- */
  E.choreo = function (stage) {
    stage.innerHTML = '<div class="d-choreo">' +
      '<div class="d-choreo-bg" data-c="1"></div>' +
      '<div class="d-choreo-card" data-c="2"><i></i></div>' +
      '<div class="d-choreo-t1" data-c="3">Light has direction.</div>' +
      '<div class="d-choreo-t2" data-c="4">top lit · bottom shaded</div>' +
      '</div>';
    var parts = A.qsa('[data-c]', stage);
    function play() {
      parts.forEach(function (p) { p.removeAttribute('data-in'); });
      void stage.offsetWidth;
      parts.forEach(function (p, i) { setTimeout(function () { p.setAttribute('data-in', '1'); }, i * 90); });
    }
    return { play: play };
  };

  /* ---------- 17. 同路径退场 ---------- */
  E.exitpair = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-exit-panel" data-state="in"><b>已移动到归档</b><span>撤销</span></div>' +
      '<div class="d-exit-arrow">进 ↔ 出 同一条路径</div></div>';
    var p = stage.querySelector('.d-exit-panel');
    function play() {
      p.setAttribute('data-state', 'out');
      setTimeout(function () { p.setAttribute('data-state', 'in'); }, 1200);
    }
    return { play: play };
  };

  /* ---------- 18. 标签指示器 ---------- */
  E.tabs = function (stage) {
    stage.innerHTML = '<div class="d-tabs" role="tablist">' +
      ['概览', '参数', '历史'].map(function (t, i) {
        return '<button role="tab" class="d-tab" type="button" aria-selected="' + (i === 0) + '">' + t + '</button>';
      }).join('') + '<span class="d-ind" aria-hidden="true"></span></div>';
    var wrap = stage.querySelector('.d-tabs'), ind = stage.querySelector('.d-ind');
    var tabs = A.qsa('.d-tab', stage);
    function move(tab) {
      var r = tab.getBoundingClientRect(), w = wrap.getBoundingClientRect();
      ind.style.transform = 'translateX(' + (r.left - w.left) + 'px)';
      ind.style.width = r.width + 'px';
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { tabs.forEach(function (o) { o.setAttribute('aria-selected', 'false'); }); t.setAttribute('aria-selected', 'true'); move(t); });
    });
    var idx = 0;
    return {
      play: function () {
        idx = (idx + 1) % tabs.length;
        tabs.forEach(function (o) { o.setAttribute('aria-selected', 'false'); });
        tabs[idx].setAttribute('aria-selected', 'true');
        move(tabs[idx]);
      }
    };
  };

  /* ---------- 19. 手风琴 ---------- */
  E.accordion = function (stage) {
    stage.innerHTML = '<div class="d-acc-wrap">' +
      ['这个面板为什么能自增高', '因为用了 grid-template-rows', '0fr → 1fr 不需要测量内容'].map(function (t, i) {
        return '<div class="d-acc-item"><button class="d-acc-h" type="button" aria-expanded="' + (i === 0) + '"><span>' + t + '</span><i></i></button>' +
          '<div class="d-acc-b"><div><p>展开高度由内容决定，动画只改 grid-template-rows，因此不需要 JS 测量。</p></div></div></div>';
      }).join('') + '</div>';
    var items = A.qsa('.d-acc-item', stage);
    items.forEach(function (it) {
      var b = it.querySelector('.d-acc-h');
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', open ? 'false' : 'true');
        it.toggleAttribute('data-open', !open);
      });
    });
    return {
      play: function () {
        items.forEach(function (it, i) {
          var b = it.querySelector('.d-acc-h');
          if (i === 1) { it.toggleAttribute('data-open', true); b.setAttribute('aria-expanded', 'true'); }
          if (i === 2) { it.removeAttribute('data-open'); b.setAttribute('aria-expanded', 'false'); }
        });
      }
    };
  };

  /* ---------- 20. 底部面板（可拖拽） ---------- */
  E.sheet = function (stage) {
    stage.innerHTML = '<div class="d-sheetstage"><div class="d-sheet-scrim"></div>' +
      '<div class="d-sheet" data-open="0">' +
      '<div class="d-sheet-grip"><i></i></div>' +
      '<div class="d-sheet-h">筛选</div>' +
      '<div class="d-sheet-rows"><div class="d-sheet-row"><i></i><span>价格区间</span></div><div class="d-sheet-row"><i></i><span>交付时间</span></div><div class="d-sheet-row"><i></i><span>仅限在线</span></div></div>' +
      '<div class="d-hint">拖动把手 · 松手按动量决定去向</div>' +
      '</div></div>';
    var sheet = stage.querySelector('.d-sheet');
    var grip = stage.querySelector('.d-sheet-grip');
    var box = stage.querySelector('.d-sheetstage');
    var H = 0, y = 0, startY = 0, startPos = 0, vel = 0, lastY = 0, lastT = 0, dragging = false;

    function measure() { H = sheet.offsetHeight; }
    function setY(v) { y = v; sheet.style.transform = 'translateY(' + v + 'px)'; }
    function open(v) {
      measure();
      sheet.dataset.open = v < H / 2 ? '1' : '0';
      A.springTo({ from: y, to: v, velocity: vel, response: .34, damping: .82, onFrame: setY });
    }
    grip.addEventListener('pointerdown', function (e) {
      measure();
      dragging = true; startY = e.clientY; startPos = y; vel = 0; lastY = e.clientY; lastT = performance.now();
      grip.setPointerCapture(e.pointerId);
      sheet.style.transition = 'none';
    });
    grip.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var now = performance.now();
      var dt = Math.max(1, now - lastT);
      vel = (e.clientY - lastY) / dt * 1000;
      lastY = e.clientY; lastT = now;
      var raw = startPos + (e.clientY - startY);
      if (raw < 0) raw = raw * .35;                     // 上边界橡皮筋
      if (raw > H) raw = H + (raw - H) * .35;           // 下边界橡皮筋
      setY(raw);
    });
    grip.addEventListener('pointerup', function () {
      dragging = false;
      var shouldClose = (y > H * .3) || vel > 520;
      open(shouldClose ? H : 0);
      vel = 0;
    });
    open(0);
    function openAnim() {
      measure(); setY(H);
      sheet.dataset.open = '1';
      open(0);
      setTimeout(function () { open(H); }, 1400);
    }
    return { play: function () { if (!dragging) openAnim(); } };
  };

  /* ---------- 21. 共享元素 ---------- */
  E.shared = function (stage) {
    stage.innerHTML = '<div class="d-shared">' +
      '<button class="d-thumb" type="button" aria-label="打开详情"><i></i></button>' +
      '<div class="d-full" hidden><div class="d-full-img"></div><div class="d-full-t"><b>Light has direction</b><span>Top edge lit · bottom shaded</span></div></div>' +
      '</div>';
    var thumb = stage.querySelector('.d-thumb'), full = stage.querySelector('.d-full');
    var img = stage.querySelector('.d-full-img');
    var open = false;
    function toggle() {
      if (!open) {
        var a = thumb.getBoundingClientRect(), b = full.getBoundingClientRect();
        full.hidden = false;
        var d = full.getBoundingClientRect();
        var imgB = img.getBoundingClientRect();
        var sx = a.width / Math.max(1, imgB.width), sy = a.height / Math.max(1, imgB.height);
        img.animate([
          { transform: 'translate(' + (a.left - imgB.left) + 'px,' + (a.top - imgB.top) + 'px) scale(' + sx + ',' + sy + ')', borderRadius: '10px' },
          { transform: 'none', borderRadius: '0px' }
        ], { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)' });
        full.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'both' });
        open = true;
      } else {
        full.hidden = true;
        open = false;
      }
    }
    thumb.addEventListener('click', toggle);
    full.addEventListener('click', toggle);
    function play() { if (open) toggle(); setTimeout(toggle, 120); setTimeout(function () { if (open) toggle(); }, 1100); }
    return { play: play };
  };

  /* ---------- 22. 页面横移 ---------- */
  E.pageview = function (stage) {
    stage.innerHTML = '<div class="d-pv"><div class="d-pv-frame">' +
      '<div class="d-pv-page" data-p="1"><span>页面 A</span></div>' +
      '<div class="d-pv-page d-pv-page--b" data-p="2"><span>页面 B</span></div>' +
      '</div><div class="d-pv-btns"><button class="d-tb" type="button" data-go="1">前进</button><button class="d-tb" type="button" data-go="-1">返回</button></div></div>';
    var a = stage.querySelector('[data-p="1"]'), b = stage.querySelector('[data-p="2"]');
    var p = 0; // 0 = A 可见
    function set(v) {
      p = v;
      if (p === 0) {
        a.style.transform = 'none'; a.style.opacity = '1';
        b.style.transform = 'translateX(100%)'; b.style.opacity = '0';
      } else {
        a.style.transform = 'translateX(-16%)'; a.style.opacity = '.55';
        b.style.transform = 'none'; b.style.opacity = '1';
      }
    }
    A.qsa('[data-go]', stage).forEach(function (btn) {
      btn.addEventListener('click', function () { set(btn.dataset.go === '1' ? 1 : 0); });
    });
    setTimeout(function () { set(0); }, 0);
    return {
      play: function () {
        set(1); setTimeout(function () { set(0); }, 1200);
      }
    };
  };

  /* ---------- 23. 锚点弹出 ---------- */
  E.popover = function (stage) {
    stage.innerHTML = '<div class="d-center d-pop-wrap"><button class="d-btn d-pop-btn" type="button" aria-expanded="false">样式</button>' +
      '<div class="d-menu" hidden><div class="d-menu-row"><i></i>浅色</div><div class="d-menu-row"><i></i>深色</div><div class="d-menu-row"><i></i>跟随系统</div></div></div>';
    var btn = stage.querySelector('.d-pop-btn'), menu = stage.querySelector('.d-menu');
    function toggle() {
      if (menu.hidden) {
        menu.hidden = false;
        menu.animate([{ opacity: 0, transform: 'scale(.96) translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'cubic-bezier(.2,.9,.3,1)' });
        btn.setAttribute('aria-expanded', 'true');
      } else {
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }
    }
    btn.addEventListener('click', toggle);
    return { play: function () { if (!menu.hidden) toggle(); setTimeout(toggle, 120); setTimeout(toggle, 1500); } };
  };

  /* ---------- 24/25/26. 滚动：显现 / 视差 / 钉住 / 进度 ---------- */
  E.reveal = function (stage) {
    stage.innerHTML = '<div class="d-scroll"><div class="d-scroll-in">' +
      [1, 2, 3, 4, 5].map(function (i) {
        return '<div class="d-scroll-row" data-rv><i></i><span>第 ' + i + ' 屏内容</span></div>';
      }).join('') + '</div></div>';
    var sc = stage.querySelector('.d-scroll');
    var rows = A.qsa('.d-scroll-row', stage);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.setAttribute('data-in', '1');
        io.unobserve(e.target);
      });
    }, { root: sc, rootMargin: '0px 0px -14% 0px' });
    rows.forEach(function (r) { io.observe(r); });
    return {
      play: function () {
        rows.forEach(function (r) { r.removeAttribute('data-in'); });
        sc.scrollTop = sc.scrollHeight;
        sc.scrollTo({ top: 0, behavior: on() ? 'smooth' : 'auto' });
        rows.forEach(function (r, i) { setTimeout(function () { r.setAttribute('data-in', '1'); }, 120 + i * 130); });
      }
    };
  };

  E.parallax = function (stage) {
    stage.innerHTML = '<div class="d-par"><div class="d-par-l d-par-l--1"></div><div class="d-par-l d-par-l--2"></div><div class="d-par-l d-par-l--3"></div><div class="d-par-t">视差 12%</div></div>';
    var layers = A.qsa('.d-par-l', stage);
    var sc = stage.querySelector('.d-par');
    sc.addEventListener('pointermove', function (e) {
      var r = sc.getBoundingClientRect();
      var dx = (e.clientX - r.left - r.width / 2) / r.width;
      var dy = (e.clientY - r.top - r.height / 2) / r.height;
      layers.forEach(function (l, i) {
        var k = (i + 1) * 6;
        l.style.transform = 'translate3d(' + (dx * k) + 'px,' + (dy * k) + 'px,0)';
      });
    });
    return {
      play: function () {
        var t0 = performance.now();
        function frame(t) {
          var p = (t - t0) / 1000;
          if (p > 1.2) return;
          layers.forEach(function (l, i) {
            var k = (i + 1) * 6;
            l.style.transform = 'translate3d(' + Math.sin(p * 3) * k + 'px,' + Math.cos(p * 3) * k * .7 + 'px,0)';
          });
          requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      }
    };
  };

  E.pin = function (stage) {
    stage.innerHTML = '<div class="d-pin"><div class="d-pin-spacer"></div>' +
      '<div class="d-pin-sticky"><b>钉住的内容</b><span>滚动变成时间轴</span><div class="d-pin-bar"><i></i></div></div>' +
      '<div class="d-pin-spacer"></div></div>';
    var box = stage.querySelector('.d-pin'), bar = stage.querySelector('.d-pin-bar i');
    box.addEventListener('scroll', function () {
      var p = box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight);
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      bar.style.transformOrigin = 'left';
    });
    return {
      play: function () {
        box.scrollTo({ top: 0, behavior: 'auto' });
        box.scrollTo({ top: box.scrollHeight, behavior: on() ? 'smooth' : 'auto' });
        setTimeout(function () { box.scrollTo({ top: 0, behavior: on() ? 'smooth' : 'auto' }); }, 1600);
      }
    };
  };

  E.progress = function (stage) {
    stage.innerHTML = '<div class="d-prog"><div class="d-prog-line"><i></i></div>' +
      '<div class="d-prog-body">' +
      '<p>滚动决定进度</p><p>一条 2px 的线就够了</p><p>它回答「还有多少」</p><p>不占视觉预算</p><p>继续阅读…</p><p>接近结尾</p><p>结束</p>' +
      '</div></div>';
    var body = stage.querySelector('.d-prog-body'), line = stage.querySelector('.d-prog-line i');
    function upd() {
      var p = body.scrollTop / Math.max(1, body.scrollHeight - body.clientHeight);
      line.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    }
    body.addEventListener('scroll', upd);
    upd();
    return {
      play: function () {
        body.scrollTo({ top: 0, behavior: 'auto' });
        body.scrollTo({ top: body.scrollHeight, behavior: on() ? 'smooth' : 'auto' });
        setTimeout(function () { body.scrollTo({ top: 0, behavior: on() ? 'smooth' : 'auto' }); }, 1800);
      }
    };
  };

  /* ---------- 27~29. 加载 ---------- */
  E.skeleton = function (stage) {
    stage.innerHTML = '<div class="d-sk-wrap">' +
      '<div class="d-sk" data-loaded="0"><div class="d-sk-img"></div><div class="d-sk-l1"></div><div class="d-sk-l2"></div></div>' +
      '<div class="d-sk-real"><div class="d-sk-img d-sk-img--real"></div><div class="d-sk-t">Night Session</div><div class="d-sk-s">3 tracks · 12 min</div></div>' +
      '</div>';
    var box = stage.querySelector('.d-sk');
    return {
      play: function () {
        box.dataset.loaded = '0';
        setTimeout(function () { box.dataset.loaded = '1'; }, 1500);
      }
    };
  };

  E.spinner = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-spin-wrap"><svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle class="d-spin-track" cx="20" cy="20" r="15" fill="none" stroke-width="3.4"></circle><circle class="d-spin-arc" cx="20" cy="20" r="15" fill="none" stroke-width="3.4" stroke-linecap="round"></circle></svg><span>保存中…</span></div></div>';
    return { play: function () { } };
  };

  E.bar = function (stage) {
    stage.innerHTML = '<div class="d-center d-bar-wrap"><div class="d-indet"><i></i></div><span class="d-hint">路由切换 · 批量任务</span></div>';
    return { play: function () { } };
  };

  /* ---------- 30~32. 手势：跟手 / 橡皮筋 / 动量 ---------- */
  E.drag = function (stage, cfg) {
    var mode = (cfg && cfg.mode) || 'track';
    stage.innerHTML = '<div class="d-drag"><div class="d-drag-track"><div class="d-drag-rail"><span></span><span></span><span></span></div>' +
      '<div class="d-drag-puck" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="拖拽示例"></div></div>' +
      '<div class="d-hint">' + (mode === 'track' ? '1:1 跟手' : mode === 'rubber' ? '越界阻尼 · 松手回弹' : '松手按速度预测终点') + '</div></div>';
    var track = stage.querySelector('.d-drag-track');
    var puck = stage.querySelector('.d-drag-puck');
    var x = 0, dragging = false, startX = 0, startPos = 0, lastX = 0, lastT = 0, vel = 0;

    function mx() { return Math.max(0, track.clientWidth - puck.offsetWidth); }
    function set(v) { x = v; puck.style.transform = 'translateX(' + v + 'px)'; }
    function rubber(over, dim, c) { c = c || .55; return (over * dim * c) / (dim + c * Math.abs(over)); }
    function clampV(v) { return A.clamp(v, 0, mx()); }

    puck.addEventListener('pointerdown', function (e) {
      dragging = true; startX = e.clientX; startPos = x; lastX = e.clientX; lastT = performance.now(); vel = 0;
      puck.setPointerCapture(e.pointerId);
      puck.dataset.drag = '1';
    });
    puck.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var now = performance.now(), dt = Math.max(1, now - lastT);
      vel = (e.clientX - lastX) / dt * 1000;
      lastX = e.clientX; lastT = now;
      var raw = startPos + (e.clientX - startX);
      if (mode === 'rubber' || mode === 'momentum') {
        if (raw < 0) raw = rubber(raw, mx() || 1);
        else if (raw > mx()) raw = mx() + rubber(raw - mx(), mx() || 1);
      } else {
        raw = clampV(raw);
      }
      set(raw);
    });
    puck.addEventListener('pointerup', function () {
      dragging = false;
      puck.removeAttribute('data-drag');
      if (mode === 'momentum') {
        var d = .998;
        var projected = x + (vel / 1000) * d / (1 - d);
        var point = nearestSnap(projected);
        A.springTo({ from: x, to: point, velocity: vel, response: .45, damping: .85, onFrame: set });
      } else if (mode === 'rubber') {
        A.springTo({ from: x, to: clampV(x), velocity: vel, response: .4, damping: .7, onFrame: set });
      }
      vel = 0;
    });
    function nearestSnap(v) {
      var m = mx(), pts = [0, m / 2, m];
      var best = pts[0];
      pts.forEach(function (p) { if (Math.abs(p - v) < Math.abs(best - v)) best = p; });
      return best;
    }
    set(0);
    return {
      play: function () {
        if (dragging) return;
        if (mode === 'momentum') {
          set(0);
          A.springTo({ from: 0, to: mx(), velocity: 1400, response: .5, damping: .85, onFrame: set });
          setTimeout(function () { A.springTo({ from: x, to: 0, response: .4, damping: .9, onFrame: set }); }, 1200);
        } else if (mode === 'rubber') {
          set(mx() * .5);
          A.springTo({ from: x, to: mx() + 26, response: .5, damping: 1, onFrame: set });
          setTimeout(function () { A.springTo({ from: x, to: mx(), response: .4, damping: .7, onFrame: set }); }, 700);
        } else {
          set(0);
          A.springTo({ from: 0, to: mx(), response: .6, damping: 1, onFrame: set });
          setTimeout(function () { A.springTo({ from: x, to: 0, response: .5, damping: 1, onFrame: set }); }, 900);
        }
      }
    };
  };

  /* ---------- 33. 拖拽排序 ---------- */
  E.sortlist = function (stage) {
    stage.innerHTML = '<div class="d-sort" role="list">' +
      ['第一段', '第二段', '第三段', '第四段'].map(function (t, i) {
        return '<div class="d-sort-item" role="listitem" tabindex="0"><i>' + (i + 1) + '</i><span>' + t + '</span><b>⠿</b></div>';
      }).join('') + '</div>';
    var list = stage.querySelector('.d-sort');
    var dragging = null, startY = 0, offset = 0;

    function items() { return A.qsa('.d-sort-item', list); }
    function flip(before) {
      items().forEach(function (it, i) {
        var b = before[i]; if (!b) return;
        var a = it.getBoundingClientRect();
        var d = b.top - a.top;
        if (Math.abs(d) < 1) return;
        it.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.3,1.1,.45,1)' });
      });
    }
    list.addEventListener('pointerdown', function (e) {
      var it = e.target.closest('.d-sort-item');
      if (!it) return;
      dragging = it;
      var r = it.getBoundingClientRect();
      startY = e.clientY;
      offset = e.clientY - r.top;
      it.dataset.drag = '1';
      it.setPointerCapture(e.pointerId);
    });
    list.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var r = list.getBoundingClientRect();
      var y = e.clientY - r.top - offset;
      dragging.style.transform = 'translateY(' + y + 'px)';
      var others = items().filter(function (n) { return n !== dragging; });
      var target = null;
      others.forEach(function (n) {
        var b = n.getBoundingClientRect();
        if (e.clientY > b.top + b.height / 2) target = n;
      });
      if (target && target.nextElementSibling !== dragging) {
        var before = {};
        items().forEach(function (n, i) { before[i] = n.getBoundingClientRect(); });
        target.after(dragging);
        dragging.style.transform = 'translateY(' + y + 'px)';
        flip(before);
      }
    });
    list.addEventListener('pointerup', function () {
      if (!dragging) return;
      var el = dragging;
      dragging = null;
      var r = el.getBoundingClientRect(), lr = list.getBoundingClientRect();
      var home = r.top - lr.top;
      el.removeAttribute('data-drag');
      el.animate([{ transform: 'translateY(' + (r.top - lr.top) + 'px)' }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.3,1.1,.45,1)' });
    });
    return {
      play: function () {
        var all = items();
        if (all.length < 3) return;
        var before = {};
        all.forEach(function (n, i) { before[i] = n.getBoundingClientRect(); });
        all[0].after(all[2]);
        flip(before);
      }
    };
  };

  /* ---------- 34. 可打断 ---------- */
  E.interrupt = function (stage) {
    stage.innerHTML = '<div class="d-center d-int"><div class="d-int-track"><div class="d-int-box" data-state="a"></div></div>' +
      '<div class="d-hint">再点一次，会从当前位置立刻接管</div></div>';
    var box = stage.querySelector('.d-int-box'), track = stage.querySelector('.d-int-track');
    var pos = 0, settled = false;
    function size() { return track.clientWidth - box.clientWidth; }
    function to(v) {
      settled = false;
      A.springTo({ from: pos, to: v, response: .45, damping: .9, onFrame: function (x) { pos = x; box.style.transform = 'translateX(' + x + 'px)'; }, onDone: function () { settled = true; } });
    }
    box.addEventListener('click', function () {
      box.dataset.state = box.dataset.state === 'a' ? 'b' : 'a';
      to(pos > size() / 2 ? 0 : size());
    });
    return {
      play: function () {
        pos = 0; box.style.transform = 'translateX(0)';
        setTimeout(function () { to(size()); }, 80);
        setTimeout(function () { to(0); }, 700);   // 中途反向，从当前位置接管
        setTimeout(function () { to(size()); }, 1200);
      }
    };
  };

  /* ---------- 35. 弹簧三连 ---------- */
  E.springtrio = function (stage) {
    stage.innerHTML = '<div class="d-trio">' +
      [[1, 'damping 1.0 · 不过冲'], [.8, 'damping 0.8 · 手势感'], [.6, 'damping 0.6 · 明显回弹']].map(function (p, i) {
        return '<div class="d-trio-row"><div class="d-trio-cap"><b>' + p[0].toFixed(1) + '</b><span>' + p[1] + '</span></div>' +
          '<div class="d-trio-track"><i data-d="' + p[0] + '"></i></div></div>';
      }).join('') + '</div>';
    var pucks = A.qsa('.d-trio-track i', stage);
    function play() {
      pucks.forEach(function (p) {
        var track = p.parentElement;
        var max = track.clientWidth - p.offsetWidth;
        var d = Number(p.dataset.d);
        p.style.transform = 'translateX(0)';
        A.springTo({ from: 0, to: max, response: .5, damping: d, onFrame: function (x) { p.style.transform = 'translateX(' + x + 'px)'; } });
      });
    }
    return { play: play };
  };

  /* ---------- 36. 速度交接 ---------- */
  E.velocity = function (stage) {
    stage.innerHTML = '<div class="d-vel">' +
      '<div class="d-vel-row"><b>无交接</b><div class="d-vel-track"><i data-i="0"></i></div></div>' +
      '<div class="d-vel-row"><b>有交接</b><div class="d-vel-track"><i data-i="1"></i></div></div>' +
      '<div class="d-hint">同样的手势速度，下面那条延续了动量</div></div>';
    var pucks = A.qsa('.d-vel-track i', stage);
    function play() {
      pucks.forEach(function (p) {
        var track = p.parentElement;
        var max = track.clientWidth - p.offsetWidth;
        var handoff = p.dataset.k === '1';
        p.style.transform = 'translateX(0)';
        A.springTo({ from: 0, to: max, velocity: handoff ? 1100 : 0, response: .55, damping: .9, onFrame: function (x) { p.style.transform = 'translateX(' + x + 'px)'; } });
      });
    }
    return { play: play };
  };

  /* ---------- 37. 字体光学尺寸 ---------- */
  E.type = function (stage) {
    stage.innerHTML = '<div class="d-type">' +
      '<div class="d-type-block" data-t="1"><span class="d-type-k">默认字距</span><p class="d-type-big">The light</p><p class="d-type-small">The light has direction. Deep night scenes, directional edge light, film grain.</p></div>' +
      '<div class="d-type-block d-type-block--fix" data-t="2"><span class="d-type-k">按尺寸调整</span><p class="d-type-big">The light</p><p class="d-type-small">The light has direction. Deep night scenes, directional edge light, film grain.</p></div>' +
      '</div>';
    return {
      play: function () {
        var fix = stage.querySelector('.d-type-block--fix');
        fix.toggleAttribute('data-on');
      }
    };
  };

  /* ---------- 38. 减弱动效 ---------- */
  E.reduced = function (stage) {
    stage.innerHTML = '<div class="d-trio">' +
      '<div class="d-trio-row"><div class="d-trio-cap"><b>常规</b><span>位移 + 缩放</span></div><div class="d-red-track"><i class="d-red-a"></i></div></div>' +
      '<div class="d-trio-row"><div class="d-trio-cap"><b>减弱</b><span>只留透明度</span></div><div class="d-red-track"><i class="d-red-b"></i></div></div>' +
      '</div>';
    var a = stage.querySelector('.d-red-a'), b = stage.querySelector('.d-red-b');
    function play() {
      a.style.opacity = '0'; a.style.transform = 'translateX(-24px) scale(.9)';
      b.style.opacity = '0'; b.style.transform = 'none';
      requestAnimationFrame(function () {
        a.style.transform = 'none'; a.style.opacity = '1';
        b.style.opacity = '1';
      });
    }
    return { play: play };
  };

  /* ==========================================================
     第二批：24 个补充引擎
     ========================================================== */

  /* 39. 指针倾斜 */
  E.tilt = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-tilt-wrap"><div class="d-tilt-card">' +
      '<b>Hover</b><span>跟随指针倾斜</span></div></div></div>';
    var wrap = stage.querySelector('.d-tilt-wrap'), card = stage.querySelector('.d-tilt-card');
    function to(x, y, s) {
      card.style.transition = s;
      card.style.transform = 'perspective(700px) rotateX(' + (-y * 9).toFixed(2) + 'deg) rotateY(' +
        (x * 11).toFixed(2) + 'deg) translateZ(0)';
    }
    wrap.addEventListener('pointermove', function (e) {
      var r = wrap.getBoundingClientRect();
      to((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5, 'transform 90ms linear');
    });
    wrap.addEventListener('pointerleave', function () { to(0, 0, 'transform 420ms cubic-bezier(.2,1,.3,1)'); });
    return {
      play: function () {
        var t = 0;
        (function loop() {
          t += .06;
          if (t > Math.PI * 2) { to(0, 0, 'transform 420ms cubic-bezier(.2,1,.3,1)'); return; }
          to(Math.sin(t) * .9, Math.cos(t) * .7, 'transform 60ms linear');
          setTimeout(loop, 60);
        })();
      }
    };
  };

  /* 40. 长按确认 */
  E.hold = function (stage) {
    stage.innerHTML = '<div class="d-center"><button type="button" class="d-hold">按住 600ms 删除<i></i></button>' +
      '<span class="d-hint">松手即取消 · 满了才执行</span></div>';
    var btn = stage.querySelector('.d-hold'), fill = btn.querySelector('i');
    var raf = 0, start = 0, DUR = 600;
    function stop() {
      cancelAnimationFrame(raf); fill.style.transform = 'scaleX(0)';
      btn.removeAttribute('data-done');
    }
    btn.addEventListener('pointerdown', function () {
      start = performance.now(); btn.setAttribute('data-holding', '1');
      (function tick(now) {
        var p = Math.min(1, (now - start) / DUR);
        fill.style.transform = 'scaleX(' + p + ')';
        if (p < 1) raf = requestAnimationFrame(tick);
        else { btn.setAttribute('data-done', '1'); btn.removeAttribute('data-holding'); setTimeout(stop, 700); }
      })(start);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { btn.addEventListener(ev, stop); });
    return { play: stop };
  };

  /* 41. 边缘辉光 */
  E.glow = function (stage) {
    stage.innerHTML = '<div class="d-center"><button type="button" class="d-glow">Hover me</button></div>';
    var btn = stage.querySelector('.d-glow');
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      btn.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      btn.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    });
    return { play: function () { btn.classList.toggle('is-on'); setTimeout(function () { btn.classList.remove('is-on'); }, 900); } };
  };

  /* 42. 错误抖动 */
  E.shake = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-shake-field"><input class="d-shake-in" value="wrong@mail" spellcheck="false">' +
      '<span class="d-shake-msg">邮箱格式不对</span></div></div>';
    var field = stage.querySelector('.d-shake-field'), input = stage.querySelector('.d-shake-in');
    function play() {
      field.classList.remove('is-err'); void field.offsetWidth; field.classList.add('is-err');
      input.focus();
    }
    input.addEventListener('input', function () { field.classList.remove('is-err'); });
    return { play: play };
  };

  /* 43. 复制反馈 */
  E.copyflash = function (stage) {
    stage.innerHTML = '<div class="d-center"><button type="button" class="d-copy-btn">复制参数' +
      '<span class="d-copy-bar"></span><span class="d-copy-done">已复制</span></button></div>';
    var btn = stage.querySelector('.d-copy-btn');
    return {
      play: function () {
        btn.classList.remove('is-done'); void btn.offsetWidth; btn.classList.add('is-done');
        setTimeout(function () { btn.classList.remove('is-done'); }, 1400);
      }
    };
  };

  /* 44. 侧滑入场 */
  E.slide = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-slide"><i></i><div><b>New chapter</b><span>从右侧滑入，不缩放</span></div></div></div>';
    var box = stage.querySelector('.d-slide');
    function play() {
      box.removeAttribute('data-in'); void box.offsetWidth;
      requestAnimationFrame(function () { box.setAttribute('data-in', '1'); });
    }
    return { play: play };
  };

  /* 45. 缩放入场 */
  E.scale = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-scale"><i></i><div><b>Scale in</b><span>从 .94 到 1，别从 0</span></div></div></div>';
    var box = stage.querySelector('.d-scale');
    function play() {
      box.removeAttribute('data-in'); void box.offsetWidth;
      requestAnimationFrame(function () { box.setAttribute('data-in', '1'); });
    }
    return { play: play };
  };

  /* 46. 旋转入场 */
  E.rotat = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-rot"><i></i><div><b>Rotate in</b><span>-6° 起步，回正</span></div></div></div>';
    var box = stage.querySelector('.d-rot');
    function play() {
      box.removeAttribute('data-in'); void box.offsetWidth;
      requestAnimationFrame(function () { box.setAttribute('data-in', '1'); });
    }
    return { play: play };
  };

  /* 47. 逐字入场 */
  E.splittext = function (stage) {
    var text = 'Light has direction';
    stage.innerHTML = '<div class="d-center"><div class="d-split">' +
      text.split('').map(function (c) {
        return '<span>' + (c === ' ' ? '&nbsp;' : c) + '</span>';
      }).join('') + '</div></div>';
    var chars = A.qsa('.d-split span', stage);
    function play() {
      chars.forEach(function (c) { c.removeAttribute('data-in'); });
      void stage.offsetWidth;
      chars.forEach(function (c, i) {
        c.style.transitionDelay = (i * 26) + 'ms';
        c.setAttribute('data-in', '1');
      });
    }
    return { play: play };
  };

  /* 48. 幕帘揭示 */
  E.curtain = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-curtain"><div class="d-curtain-img"></div>' +
      '<b>Reveal</b><span>遮罩从上往下让开</span></div></div>';
    var box = stage.querySelector('.d-curtain');
    function play() {
      box.removeAttribute('data-in'); void box.offsetWidth;
      requestAnimationFrame(function () { box.setAttribute('data-in', '1'); });
    }
    return { play: play };
  };

  /* 49. 步骤条 */
  E.stepper = function (stage) {
    stage.innerHTML = '<div class="d-stepper">' +
      ['选择', '配置', '确认'].map(function (t, i) {
        return '<div class="d-step' + (i === 0 ? ' is-now' : '') + '" data-i="' + i + '">' +
          '<i>' + (i + 1) + '</i><span>' + t + '</span></div>';
      }).join('') + '</div>';
    var steps = A.qsa('.d-step', stage), idx = 0;
    function set(n) {
      steps.forEach(function (s, i) {
        s.classList.toggle('is-now', i === n);
        s.classList.toggle('is-done', i < n);
      });
    }
    return { play: function () { idx = (idx + 1) % steps.length; set(idx); } };
  };

  /* 50. 卡片翻转 */
  E.flip = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-flip"><div class="d-flip-in">' +
      '<div class="d-flip-face d-flip-front"><b>正面</b><span>点一下翻到背面</span></div>' +
      '<div class="d-flip-face d-flip-back"><b>背面</b><span>rotateY(180deg)</span></div>' +
      '</div></div></div>';
    var box = stage.querySelector('.d-flip');
    box.addEventListener('click', function () { box.classList.toggle('is-back'); });
    return { play: function () { box.classList.toggle('is-back'); } };
  };

  /* 51. 侧滑面板 */
  E.panel = function (stage) {
    stage.innerHTML = '<div class="d-panel-wrap"><div class="d-panel-page">' +
      '<b>页面</b><button type="button" class="d-mini d-panel-open">打开面板</button></div>' +
      '<div class="d-panel-scrim"></div>' +
      '<div class="d-panel"><b>侧滑面板</b><span>从右侧 24px 位移 + 遮罩淡入</span>' +
      '<button type="button" class="d-mini d-panel-close">关闭</button></div></div>';
    var wrap = stage.querySelector('.d-panel-wrap');
    function open() { wrap.classList.add('is-open'); }
    function close() { wrap.classList.remove('is-open'); }
    stage.querySelector('.d-panel-open').addEventListener('click', open);
    stage.querySelector('.d-panel-close').addEventListener('click', close);
    stage.querySelector('.d-panel-scrim').addEventListener('click', close);
    return { play: open };
  };

  /* 52. 下拉菜单 */
  E.menu = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-menu-wrap">' +
      '<button type="button" class="d-mini d-menu-btn">更多 ▾</button>' +
      '<div class="d-menu-pop" role="menu"><a>重命名</a><a>复制链接</a><a>移到归档</a>' +
      '<span class="d-menu-sep"></span><a class="d-menu-danger">删除</a></div></div></div>';
    var wrap = stage.querySelector('.d-menu-wrap');
    function play() { wrap.classList.toggle('is-open'); }
    stage.querySelector('.d-menu-btn').addEventListener('click', play);
    return { play: play };
  };

  /* 53. 命令栏 */
  E.cmdbar = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-cmd">' +
      '<div class="d-cmd-in"><span class="d-cmd-ic">⌘</span><input class="d-cmd-field" placeholder="输入命令…" spellcheck="false"><kbd>esc</kbd></div>' +
      '<div class="d-cmd-list">' +
      ['跳转到…', '新建文件', '切换主题', '搜索文档'].map(function (t, i) {
        return '<div class="d-cmd-row' + (i === 0 ? ' is-active' : '') + '"><i>' + (i + 1) + '</i><span>' + t + '</span><em>⌘' + (i + 1) + '</em></div>';
      }).join('') + '</div></div></div>';
    var rows = A.qsa('.d-cmd-row', stage), n = 0;
    return {
      play: function () {
        n = (n + 1) % rows.length;
        rows.forEach(function (r, i) { r.classList.toggle('is-active', i === n); });
      }
    };
  };

  /* 54. 横向滚动 */
  E.hscroll = function (stage) {
    stage.innerHTML = '<div class="d-hs"><div class="d-hs-track">' +
      [1, 2, 3, 4, 5].map(function (i) {
        return '<div class="d-hs-card"><b>0' + i + '</b><span>横向轨道</span></div>';
      }).join('') + '</div><span class="d-hint">滚轮 / 拖动 → 竖直滚动映射成横向位移</span></div>';
    var track = stage.querySelector('.d-hs-track');
    var x = 0;
    stage.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) < 1) return;
      e.preventDefault();
      var max = track.scrollWidth - stage.clientWidth + 24;
      x = Math.max(0, Math.min(max, x + e.deltaY * .8));
      track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
    }, { passive: false });
    return {
      play: function () {
        var max = Math.max(0, track.scrollWidth - stage.clientWidth + 24);
        var t0 = performance.now(), from = x, to = x > max / 2 ? 0 : max;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - p, 3);
          x = from + (to - from) * e;
          track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      }
    };
  };

  /* 55. 滚动文字 */
  E.texttrack = function (stage) {
    stage.innerHTML = '<div class="d-tt"><p class="d-tt-line">Deep night scenes, directional edge light, film grain and one champagne accent.</p>' +
      '<span class="d-hint">每行按进度填充：opacity 跟随 scroll</span></div>';
    var p = stage.querySelector('.d-tt-line');
    var words = p.textContent.split(' ');
    p.innerHTML = words.map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
    var spans = A.qsa('.d-tt-line span', stage);
    stage.addEventListener('wheel', function (e) { e.preventDefault(); step(e.deltaY > 0 ? 1 : -1); }, { passive: false });
    var k = 0;
    function render() {
      spans.forEach(function (s, i) { s.style.opacity = i < k ? '1' : '.18'; });
    }
    function step(d) { k = Math.max(0, Math.min(spans.length, k + d * 2)); render(); }
    render();
    return { play: function () { k = 0; render(); var t = 0; (function loop() { t += 1; step(1); if (t < spans.length / 2) setTimeout(loop, 90); })(); } };
  };

  /* 56. 叠卡滚动 */
  E.stack = function (stage) {
    stage.innerHTML = '<div class="d-stk">' +
      [1, 2, 3].map(function (i) {
        return '<div class="d-stk-card" data-i="' + i + '"><b>Card 0' + i + '</b><span>滚到这张时，上一张缩到 94% 并后退</span></div>';
      }).join('') + '</div>';
    var cards = A.qsa('.d-stk-card', stage), top = 0;
    function render() {
      cards.forEach(function (c, i) {
        var d = i - top;
        c.style.transform = 'translateY(' + (d * 14) + 'px) scale(' + (1 - Math.max(0, d) * .04) + ')';
        c.style.opacity = d < 0 ? '0' : (d > 2 ? '0' : '1');
        c.style.zIndex = String(20 - i);
      });
    }
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      top = Math.max(0, Math.min(cards.length - 1, top + (e.deltaY > 0 ? 1 : -1)));
      render();
    }, { passive: false });
    render();
    return { play: function () { top = 0; render(); var t = 0; (function loop() { t++; top = Math.min(cards.length - 1, t); render(); if (t < cards.length - 1) setTimeout(loop, 520); })(); } };
  };

  /* 57. 滚动缩放 */
  E.zoomin = function (stage) {
    stage.innerHTML = '<div class="d-zoom"><div class="d-zoom-img"></div><b>Scroll zoom</b></div>';
    var img = stage.querySelector('.d-zoom-img'), p = 0;
    function render() { img.style.transform = 'scale(' + (1 + p * .35) + ')'; img.style.filter = 'brightness(' + (1 - p * .25) + ')'; }
    stage.addEventListener('wheel', function (e) { e.preventDefault(); p = Math.max(0, Math.min(1, p + (e.deltaY > 0 ? .08 : -.08))); render(); }, { passive: false });
    render();
    return { play: function () { p = 0; render(); var t0 = performance.now(); (function tick(now) { var q = Math.min(1, (now - t0) / 900); p = q; render(); if (q < 1) requestAnimationFrame(tick); })(t0); } };
  };

  /* 58. 跑马灯 */
  E.marquee = function (stage) {
    stage.innerHTML = '<div class="d-mq"><div class="d-mq-track">' +
      ['MOTION', 'ATLAS', 'FIELD', 'GUIDE', '2026'].map(function (t) { return '<span>' + t + '</span><i>·</i>'; }).join('') +
      ['MOTION', 'ATLAS', 'FIELD', 'GUIDE', '2026'].map(function (t) { return '<span>' + t + '</span><i>·</i>'; }).join('') +
      '</div></div>';
    return { play: function () { var t = stage.querySelector('.d-mq-track'); t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; } };
  };

  /* 59. 三点加载 */
  E.dots = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-dots"><i></i><i></i><i></i></div></div>';
    return { play: function () { var d = stage.querySelector('.d-dots'); d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; } };
  };

  /* 60. 环形进度 */
  E.ringprog = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-ring"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" class="d-ring-bg"></circle>' +
      '<circle cx="22" cy="22" r="18" class="d-ring-fg"></circle></svg><b class="d-ring-num">0%</b></div>' +
      '<span class="d-hint">stroke-dashoffset 从满到 0</span></div>';
    var fg = stage.querySelector('.d-ring-fg'), num = stage.querySelector('.d-ring-num');
    var C = 2 * Math.PI * 18;
    fg.style.strokeDasharray = C;
    function set(p) {
      fg.style.strokeDashoffset = C * (1 - p);
      num.textContent = Math.round(p * 100) + '%';
    }
    set(0);
    return {
      play: function () {
        var t0 = performance.now();
        (function tick(now) {
          var p = Math.min(1, (now - t0) / 1200);
          set(p);
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      }
    };
  };

  /* 61. 卡片滑动 */
  E.swipe = function (stage) {
    stage.innerHTML = '<div class="d-center"><div class="d-sw-wrap"><div class="d-sw-card">' +
      '<b>Swipe</b><span>拖动，超过 40% 或速度够快就飞走</span></div>' +
      '<span class="d-hint">松手回弹或飞出</span></div></div>';
    var wrap = stage.querySelector('.d-sw-wrap'), card = stage.querySelector('.d-sw-card');
    var sx = 0, sy = 0, dx = 0, dy = 0, dragging = false, lx = 0, lt = 0, v = 0;
    card.addEventListener('pointerdown', function (e) {
      dragging = true; card.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY; lx = e.clientX; lt = performance.now();
      card.style.transition = 'none';
    });
    card.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      var now = performance.now();
      v = (e.clientX - lx) / Math.max(1, now - lt) * 1000;
      lx = e.clientX; lt = now;
      card.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dx * .04) + 'deg)';
    });
    function release() {
      if (!dragging) return;
      dragging = false;
      var w = wrap.clientWidth, far = Math.abs(dx) > w * .4 || Math.abs(v) > 500;
      card.style.transition = 'transform 420ms cubic-bezier(.2,1,.3,1), opacity 420ms';
      if (far) {
        card.style.transform = 'translate(' + (Math.sign(dx || v) * w) + 'px,' + dy + 'px) rotate(' + (Math.sign(dx) * 22) + 'deg)';
        card.style.opacity = '0';
        setTimeout(function () {
          card.style.transition = 'none';
          card.style.transform = 'none'; card.style.opacity = '1';
        }, 460);
      } else {
        card.style.transform = 'none';
      }
      dx = dy = 0;
    }
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
    return {
      play: function () {
        card.style.transition = 'transform 380ms cubic-bezier(.2,1,.3,1)';
        card.style.transform = 'translate(64px,-16px) rotate(8deg)';
        setTimeout(function () { card.style.transform = 'none'; }, 500);
      }
    };
  };

  /* 62. 下拉刷新 */
  E.pull = function (stage) {
    stage.innerHTML = '<div class="d-pull"><div class="d-pull-head"><i></i><span>下拉刷新</span></div>' +
      '<div class="d-pull-body">' +
      ['今天的模型调用', '昨天的日志', '本周的报警'].map(function (t) {
        return '<div class="d-pull-row">' + t + '</div>';
      }).join('') + '</div></div>';
    var wrap = stage.querySelector('.d-pull'), head = stage.querySelector('.d-pull-head');
    var sy = 0, pulled = 0, on = false, start = 0;
    wrap.addEventListener('pointerdown', function (e) { on = true; sy = e.clientY; wrap.style.transition = 'none'; });
    wrap.addEventListener('pointermove', function (e) {
      if (!on) return;
      var raw = Math.max(0, e.clientY - sy);
      pulled = Math.min(72, raw * .5);
      head.style.height = pulled + 'px';
      head.style.opacity = String(Math.min(1, pulled / 40));
    });
    function up() {
      on = false;
      if (pulled > 48) {
        head.style.transition = 'height 240ms ease-out'; head.style.height = '52px';
        setTimeout(function () {
          head.style.height = '0px';
          setTimeout(function () { head.style.height = '0px'; }, 300);
        }, 700);
      } else {
        head.style.transition = 'height 240ms cubic-bezier(.2,1,.3,1)'; head.style.height = '0px';
      }
      pulled = 0;
    }
    wrap.addEventListener('pointerup', up);
    wrap.addEventListener('pointercancel', up);
    return {
      play: function () {
        head.style.transition = 'height 260ms ease-out'; head.style.height = '52px'; head.style.opacity = '1';
        setTimeout(function () { head.style.transition = 'height 260ms ease-in'; head.style.height = '0px'; }, 900);
      }
    };
  };

})(window.ATLAS);
