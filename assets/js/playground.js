/* MOTION ATLAS — playground.js
   曲线实验台：可拖拽的贝塞尔编辑器 + 弹簧模式 + 实时代码输出。 */
(function (A) {
  'use strict';

  var PRESETS = [
    { id: 'standard', label: '标准', p: [0.2, 0.8, 0.2, 1], dur: 320 },
    { id: 'smooth', label: '平滑', p: [0.4, 0, 0.2, 1], dur: 380 },
    { id: 'decelerate', label: '强减速', p: [0.16, 1, 0.3, 1], dur: 420 },
    { id: 'accelerate', label: '加速', p: [0.4, 0, 1, 1], dur: 300 },
    { id: 'linear', label: '线性', p: [0, 0, 1, 1], dur: 320 },
    { id: 'overshoot', label: '过冲', p: [0.34, 1.12, 0.64, 1], dur: 460 }
  ];

  /* 画布几何：画布 220，四周留 18 的内边距，纵向多留一点给过冲 */
  var S = 220, PAD = 18, MINY = -0.18, MAXY = 1.16;
  var W = S - PAD * 2;

  function xPx(x) { return PAD + x * W; }
  function yPx(y) { return (S - PAD) - ((y - MINY) / (MAXY - MINY)) * W; }

  function bez(p, t) {
    var u = 1 - t;
    return [
      3 * u * u * t * p[0] + 3 * u * t * t * p[2] + t * t * t,
      3 * u * u * t * p[1] + 3 * u * t * t * p[3] + t * t * t
    ];
  }

  function curvePath(p, n) {
    var d = '';
    for (var i = 0; i <= n; i++) {
      var pt = bez(p, i / n);
      d += (i ? 'L' : 'M') + xPx(pt[0]).toFixed(1) + ' ' + yPx(pt[1]).toFixed(1);
    }
    return d;
  }

  function metrics(p) {
    var over = 0, peak = 0, prev = bez(p, 0), steps = 160;
    for (var i = 1; i <= steps; i++) {
      var cur = bez(p, i / steps);
      if (cur[1] > over) over = cur[1];
      var dx = cur[0] - prev[0], dy = cur[1] - prev[1];
      if (dx > 1e-6) peak = Math.max(peak, dy / dx);
      prev = cur;
    }
    return { over: over, peak: peak };
  }

  function fmt(n) {
    var s = (Math.round(n * 100) / 100).toString();
    return s === '-0' ? '0' : s;
  }

  function springStep(response, damping, n) {
    var k = Math.pow(2 * Math.PI / response, 2);
    var c = 2 * damping * Math.sqrt(k);
    var x = 0, v = 0, dt = 1 / 240, pts = [];
    for (var i = 0; i < n; i++) {
      var a = -k * (x - 1) - c * v;
      v += a * dt; x += v * dt;
      pts.push(x);
    }
    return pts;
  }

  A.playground = function (app) {
    var holder = A.qs('#pgEditor', app);
    var obj = A.qs('#pgObj', app);
    if (!holder || !obj) return;

    var durEl = A.qs('#pgDur', app), distEl = A.qs('#pgDist', app);
    var durV = A.qs('#pgDurV', app), distV = A.qs('#pgDistV', app);
    var cubicEl = A.qs('#pgCubic', app), cssEl = A.qs('#pgCssShort', app);
    var overEl = A.qs('#pgOvershoot', app), peakEl = A.qs('#pgPeak', app);
    var codeEl = A.qs('#pgCode', app), presetsEl = A.qs('#pgPresets', app);
    var hintEl = A.qs('#pgHint', app);

    var st = { mode: 'bezier', p: [0.2, 0.8, 0.2, 1], dur: 420, dist: 160, resp: 0.4, damp: 1 };

    /* ---------- 画布 ---------- */
    var grid = '', gx = [0.25, 0.5, 0.75];
    gx.forEach(function (v) {
      grid += '<line class="ce-grid" x1="' + xPx(v).toFixed(1) + '" y1="' + PAD + '" x2="' + xPx(v).toFixed(1) + '" y2="' + (S - PAD) + '"></line>';
      grid += '<line class="ce-grid" x1="' + PAD + '" y1="' + yPx(v).toFixed(1) + '" x2="' + (S - PAD) + '" y2="' + yPx(v).toFixed(1) + '"></line>';
    });
    grid += '<line class="ce-grid" x1="' + PAD + '" y1="' + yPx(0).toFixed(1) + '" x2="' + (S - PAD) + '" y2="' + yPx(0).toFixed(1) + '" stroke-dasharray="3 4"></line>';

    holder.innerHTML =
      '<svg viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="缓动曲线编辑器">' +
      grid +
      '<line class="ce-guide" id="ceG1" x1="' + xPx(0) + '" y1="' + yPx(0) + '"></line>' +
      '<line class="ce-guide" id="ceG2" x1="' + xPx(1) + '" y1="' + yPx(1) + '"></line>' +
      '<path class="ce-curve" id="cePath" d=""></path>' +
      '<circle class="ce-handle" id="ceH1" data-h="1" r="7" cx="' + xPx(0.2) + '" cy="' + yPx(0.8) + '"></circle>' +
      '<circle class="ce-handle" id="ceH2" data-h="2" r="7" cx="' + xPx(0.2) + '" cy="' + yPx(1) + '"></circle>' +
      '</svg>';

    var svg = holder.querySelector('svg');
    var path = A.qs('#cePath', holder);
    var h1 = A.qs('#ceH1', holder), h2 = A.qs('#ceH2', holder);
    var g1 = A.qs('#ceG1', holder), g2 = A.qs('#ceG2', holder);

    function relabel(a, b) {
      var tops = A.qsa('.pg-slider-top span', app);
      if (tops[0]) tops[0].textContent = a;
      if (tops[1]) tops[1].textContent = b;
    }

    /* ---------- 渲染 ---------- */
    function render() {
      var isB = st.mode === 'bezier';
      [h1, h2, g1, g2].forEach(function (el) { el.style.display = isB ? '' : 'none'; });

      if (isB) {
        var a = [xPx(st.p[0]), yPx(st.p[1])], b = [xPx(st.p[2]), yPx(st.p[3])];
        h1.setAttribute('cx', a[0].toFixed(1)); h1.setAttribute('cy', a[1].toFixed(1));
        h2.setAttribute('cx', b[0].toFixed(1)); h2.setAttribute('cy', b[1].toFixed(1));
        g1.setAttribute('x2', a[0].toFixed(1)); g1.setAttribute('y2', a[1].toFixed(1));
        g2.setAttribute('x2', b[0].toFixed(1)); g2.setAttribute('y2', b[1].toFixed(1));
        path.setAttribute('d', curvePath(st.p, 48));

        var m = metrics(st.p);
        cubicEl.textContent = '(' + st.p.map(fmt).join(', ') + ')';
        cssEl.textContent = 'cubic-bezier';
        overEl.textContent = m.over > 1.004 ? '+' + Math.round((m.over - 1) * 100) + '%' : '无';
        peakEl.textContent = m.peak.toFixed(2) + ' ×';
        codeEl.textContent =
          '.el {\n  transition: transform ' + st.dur + 'ms cubic-bezier(' + st.p.map(fmt).join(', ') + ');\n}\n' +
          '.el:hover {\n  transform: translateX(' + st.dist + 'px);\n}';
        durEl.min = 80; durEl.max = 1200; durEl.step = 10;
        durEl.value = st.dur;
        durV.textContent = st.dur + 'ms';
        distEl.min = 40; distEl.max = 320; distEl.step = 10;
        distEl.value = st.dist;
        distV.textContent = st.dist + 'px';
        relabel('时长 duration', '距离 distance');
      } else {
        var pts = springStep(st.resp, st.damp, 220);
        var top = 1.16, base = S - PAD;
        var maxV = 0;
        var d = pts.map(function (x, i) {
          var px = PAD + (i / (pts.length - 1)) * W;
          var py = base - (Math.min(top, Math.max(-0.18, x)) / top) * (W * 0.94);
          if (i) maxV = Math.max(maxV, Math.abs(x - pts[i - 1]) * 240);
          return (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
        }).join(' ');
        path.setAttribute('d', d);
        var overS = Math.max.apply(null, pts);
        cubicEl.textContent = 'response ' + fmt(st.resp) + 's';
        cssEl.textContent = 'spring';
        overEl.textContent = overS > 1.004 ? '+' + Math.round((overS - 1) * 100) + '%' : '无';
        peakEl.textContent = maxV.toFixed(1) + ' /s';
        codeEl.textContent =
          '// 弹簧参数（Apple 风格的两参数写法）\nspring({\n  response: ' + fmt(st.resp) + ',   // 越小越快\n  damping: ' + fmt(st.damp) + ',    // 1 = 无过冲\n  distance: ' + st.dist + '\n});';
        durEl.min = 150; durEl.max = 1200; durEl.step = 10;
        durEl.value = Math.round(st.resp * 1000);
        durV.textContent = fmt(st.resp) + 's';
        distEl.min = 300; distEl.max = 1000; distEl.step = 10;
        distEl.value = Math.round(st.damp * 1000);
        distV.textContent = fmt(st.damp);
        relabel('响应 response', '阻尼 damping');
      }
    }

    /* ---------- 播放 ---------- */
    function play() {
      if (!A.motionOn()) { obj.style.transform = ''; return; }
      var half = st.dist / 2;
      if (st.mode === 'bezier') {
        if (obj.getAnimations) obj.getAnimations().forEach(function (x) { x.cancel(); });
        obj.style.transform = '';
        var anim = obj.animate(
          [{ transform: 'translateX(' + (-half) + 'px) scale(.94)' },
           { transform: 'translateX(' + half + 'px) scale(1)' }],
          { duration: st.dur, easing: 'cubic-bezier(' + st.p.join(', ') + ')', fill: 'none' }
        );
        if (anim && anim.finished) anim.finished.catch(function () { });
      } else {
        A.springTo({
          from: -half, to: half, response: st.resp, damping: st.damp,
          onFrame: function (t) { obj.style.transform = 'translateX(' + t.toFixed(1) + 'px)'; }
        });
      }
    }

    /* ---------- 拖拽控制点 ---------- */
    function bindDrag(handle) {
      var which = handle.dataset.h;
      var onMove = function (e) {
        var r = svg.getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width) * S;
        var py = ((e.clientY - r.top) / r.height) * S;
        var x = A.clamp((px - PAD) / W, 0, 1);
        var y = A.clamp(MINY + ((S - PAD) - py) / W * (MAXY - MINY), 0, MAXY);
        if (which === '1') { st.p[0] = x; st.p[1] = y; }
        else { st.p[2] = x; st.p[3] = y; }
        render();
      };
      var onUp = function () {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        play();
      };
      handle.addEventListener('pointerdown', function (e) {
        if (st.mode !== 'bezier') return;
        e.preventDefault();
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }
    bindDrag(h1); bindDrag(h2);

    /* ---------- 预设 ---------- */
    presetsEl.innerHTML = PRESETS.map(function (p) {
      return '<button class="chip" type="button" data-preset="' + p.id + '" aria-pressed="false">' + A.esc(p.label) + '</button>';
    }).join('');

    presetsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-preset]');
      if (!b) return;
      var p = null;
      PRESETS.forEach(function (x) { if (x.id === b.dataset.preset) p = x; });
      if (!p) return;
      st.mode = 'bezier';
      syncMode();
      st.p = p.p.slice();
      st.dur = p.dur;
      render();
      play();
      A.qsa('[data-preset]', presetsEl).forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    });

    /* ---------- 模式 ---------- */
    var modeBtns = A.qsa('[data-pgmode]', app);
    function syncMode() {
      modeBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.pgmode === st.mode ? 'true' : 'false');
      });
      if (hintEl) {
        hintEl.textContent = st.mode === 'bezier'
          ? '拖动曲线上的两个圆点即时生效；点方块可以重播。'
          : '弹簧模式：调响应（越快越小）与阻尼（1 = 无过冲），曲线是算出来的真实响应。';
      }
    }
    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        st.mode = b.dataset.pgmode;
        syncMode(); render(); play();
      });
    });

    /* ---------- 滑块 ---------- */
    durEl.addEventListener('input', function () {
      var v = Number(durEl.value);
      if (st.mode === 'bezier') st.dur = v; else st.resp = v / 1000;
      render(); play();
    });
    distEl.addEventListener('input', function () {
      var v = Number(distEl.value);
      if (st.mode === 'bezier') st.dist = v; else st.damp = v / 1000;
      render(); play();
    });

    var playBtn = A.qs('#pgPlay', app);
    if (playBtn) playBtn.addEventListener('click', play);
    obj.addEventListener('click', play);

    var copyBtn = A.qs('#pgCopy', app);
    if (copyBtn) copyBtn.addEventListener('click', function () {
      A.copy(st.mode === 'bezier'
        ? 'cubic-bezier(' + st.p.map(fmt).join(', ') + ')'
        : 'spring(response: ' + fmt(st.resp) + ', damping: ' + fmt(st.damp) + ')',
        '参数已复制');
    });

    syncMode();
    render();
    setTimeout(function () { if (A.motionOn()) play(); }, 320);
  };
})(window.ATLAS);
