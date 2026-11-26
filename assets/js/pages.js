/* MOTION ATLAS — pages.js
   路由渲染 + 目录筛选 + 详情页交互 + 首页标本。所有 HTML 在这里生成。 */
(function (A) {
  'use strict';

  var esc = A.esc;

  /* ==========================================================
     小工具
     ========================================================== */
  function tags(list, cls) {
    if (!list || !list.length) return '';
    return '<div class="tag-row">' + list.map(function (t) {
      return '<span class="tag' + (cls ? ' ' + cls : '') + '">' + esc(t) + '</span>';
    }).join('') + '</div>';
  }

  function catLabel(id) {
    var c = (ATLAS.motionCats || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }

  function codeBlock(code, label) {
    if (!code) return '';
    return '<div class="code">' +
      '<div class="code-head">' + esc(label || 'CSS') +
      '<button class="copy" type="button" data-copy="self">复制</button></div>' +
      '<pre>' + esc(code) + '</pre></div>';
  }

  function dsec(n, id, title, note, inner) {
    return '<section class="dsec" id="' + id + '" data-sec="' + id + '">' +
      '<div class="dsec-head"><span class="num">' + String(n).padStart(2, '0') + '</span>' +
      '<h2>' + esc(title) + '</h2>' +
      (note ? '<span class="dsec-note">' + esc(note) + '</span>' : '') + '</div>' +
      inner + '</section>';
  }

  function crumbs(parts) {
    return '<nav class="crumbs" aria-label="路径">' + parts.map(function (p, i) {
      var last = i === parts.length - 1;
      var node = last
        ? '<span>' + esc(p.label) + '</span>'
        : '<a href="' + p.href + '">' + esc(p.label) + '</a>';
      return (i ? '<span class="sep">/</span>' : '') + node;
    }).join('') + '</nav>';
  }

  function sectionHead(crumbParts, title, lede, count) {
    return crumbs(crumbParts) +
      '<header class="page-head"><div class="page-head-top"><div>' +
      '<h1 class="h1">' + title + '</h1></div>' +
      (count ? '<div class="page-count">' + count + '</div>' : '') +
      '</div><p class="lede">' + lede + '</p></header>';
  }

  function chipRow(id, items, active) {
    return '<div class="chip-row" role="group" aria-label="筛选">' + items.map(function (it) {
      return '<button class="chip" type="button" data-chip="' + esc(it.id) + '" aria-pressed="' +
        (it.id === active ? 'true' : 'false') + '">' + esc(it.label) +
        (it.n ? '<span class="chip-n">' + it.n + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }

  function searchBox(q, ph) {
    return '<label class="search-inline">' +
      '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M10.2 10.2 14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"></path></svg>' +
      '<input id="catQ" type="search" placeholder="' + esc(ph) + '" value="' + esc(q) + '" aria-label="筛选"></label>';
  }

  function emptyState(q) {
    return '<div class="empty-state"><b>没有匹配</b>换个词试试：' + esc(q || '弹簧') + '、网格、玻璃。</div>';
  }

  /* ==========================================================
     卡片：动效
     ========================================================== */
  function motionCard(m) {
    return '<div class="mcard card card--hover rv">' +
      '<div class="stage" data-m="' + m.id + '"></div>' +
      '<div class="mcard-body">' +
      '<div class="mcard-top"><span>' + esc(catLabel(m.cat)) + '</span>' +
      '<span class="mc-dur">' + esc(m.ms) + '</span></div>' +
      '<h3><a href="#/motion/' + m.id + '">' + esc(m.name) + '</a>' +
      ' <span class="en">' + esc(m.en) + '</span></h3>' +
      '<p><a href="#/motion/' + m.id + '">' + esc(m.summary) + '</a></p>' +
      tags(m.tags) + '</div></div>';
  }

  /* ==========================================================
     卡片：布局 + 线框图
     ========================================================== */
  function wireframe(variant) {
    var bar = '<div class="wf-bar"><i></i><i></i><i></i><i></i></div>';
    var body = '';
    if (variant === 'split') {
      body = '<div class="wf-stack">' +
        '<div class="wf-b wf-b--strong" style="height:16px"></div>' +
        '<div class="wf-b wf-b--line" style="width:86%"></div>' +
        '<div class="wf-b wf-b--line" style="width:64%"></div>' +
        '<div class="wf-b wf-b--accent" style="height:14px;width:46%;margin-top:4px"></div>' +
        '</div><div class="wf-tile wf-tile--photo"></div>';
    } else if (variant === 'editorial') {
      body = '<div class="wf-col">' +
        '<div class="wf-b wf-b--line"></div><div class="wf-b wf-b--line" style="width:70%"></div>' +
        '<div class="wf-b wf-b--line" style="width:48%"></div></div>' +
        '<div class="wf-stack">' +
        '<div class="wf-b wf-b--strong" style="height:18px;width:78%"></div>' +
        '<div class="wf-b wf-b--line" style="width:100%"></div>' +
        '<div class="wf-b wf-b--line" style="width:92%"></div>' +
        '<div class="wf-tile wf-tile--photo" style="flex:1;margin-top:4px"></div>' +
        '</div><div class="wf-col">' +
        '<div class="wf-b wf-b--line" style="width:60%"></div><div class="wf-b wf-b--line" style="width:80%"></div></div>';
    } else if (variant === 'sidebar' || variant === 'masterdetail') {
      body = '<div class="wf-col">' +
        '<div class="wf-b wf-b--line"></div><div class="wf-b wf-b--line" style="width:76%"></div>' +
        '<div class="wf-b wf-b--line" style="width:88%"></div>' +
        '<div class="wf-b wf-b--accent" style="height:10px;width:52%;margin-top:3px"></div>' +
        '<div class="wf-b wf-b--line" style="width:70%"></div></div>' +
        '<div class="wf-stack">' +
        '<div class="wf-b wf-b--strong" style="height:12px;width:52%"></div>' +
        '<div class="wf-tile" style="flex:1"></div>' +
        '<div class="wf-b wf-b--line" style="width:64%"></div></div>';
    } else if (variant === 'tri') {
      body = '<div class="wf-col">' +
        '<div class="wf-b wf-b--line"></div><div class="wf-b wf-b--line" style="width:74%"></div>' +
        '<div class="wf-b wf-b--line" style="width:86%"></div><div class="wf-b wf-b--line" style="width:62%"></div></div>' +
        '<div class="wf-stack"><div class="wf-b wf-b--strong" style="height:13px;width:44%"></div>' +
        '<div class="wf-tile" style="flex:1"></div><div class="wf-tile" style="flex:1"></div></div>' +
        '<div class="wf-stack"><div class="wf-b wf-b--line" style="width:70%"></div>' +
        '<div class="wf-tile wf-tile--accent" style="flex:1"></div>' +
        '<div class="wf-b wf-b--line" style="width:88%"></div><div class="wf-b wf-b--line" style="width:56%"></div></div>';
    } else if (variant === 'splitscroll') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile wf-tile--ink"></div>' +
        '<div class="wf-tile wf-tile--accent"></div><div class="wf-tile"></div>';
    } else if (variant === 'masonry') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile"></div><div class="wf-tile wf-tile--accent"></div>' +
        '<div class="wf-tile"></div><div class="wf-tile wf-tile--photo"></div><div class="wf-tile"></div>' +
        '<div class="wf-tile wf-tile--ink"></div><div class="wf-tile"></div>';
    } else if (variant === 'timeline') {
      body = '<div class="wf-tile"></div><div class="wf-tile wf-tile--accent"></div>' +
        '<div class="wf-tile"></div><div class="wf-tile"></div>';
    } else if (variant === 'auth') {
      body = '<div class="wf-tile wf-tile--photo"></div>' +
        '<div class="wf-stack wf-stack--center">' +
        '<div class="wf-b wf-b--strong" style="height:11px;width:46%"></div>' +
        '<div class="wf-tile" style="height:12px"></div><div class="wf-tile" style="height:12px"></div>' +
        '<div class="wf-b wf-b--accent" style="height:11px;width:100%"></div>' +
        '<div class="wf-b wf-b--line" style="width:56%;margin:0 auto"></div></div>';
    } else if (variant === 'feed') {
      body = '<div class="wf-tile wf-tile--ink"></div><div class="wf-tile"></div><div class="wf-tile"></div><div class="wf-tile"></div>' +
        '<div class="wf-tile"></div><div class="wf-tile"></div>';
    } else if (variant === 'landing') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile"></div>' +
        '<div class="wf-tile wf-tile--accent"></div><div class="wf-tile"></div>';
    } else if (variant === 'kanban') {
      body = '<div class="wf-stack"><div class="wf-b wf-b--strong" style="height:8px;width:60%"></div>' +
        '<div class="wf-tile" style="flex:1"></div><div class="wf-tile" style="flex:1"></div></div>' +
        '<div class="wf-stack"><div class="wf-b wf-b--strong" style="height:8px;width:60%"></div>' +
        '<div class="wf-tile wf-tile--accent" style="flex:1"></div><div class="wf-tile" style="flex:1"></div>' +
        '<div class="wf-tile" style="flex:1"></div></div>' +
        '<div class="wf-stack"><div class="wf-b wf-b--strong" style="height:8px;width:60%"></div>' +
        '<div class="wf-tile" style="flex:1"></div></div>' +
        '<div class="wf-stack"><div class="wf-b wf-b--strong" style="height:8px;width:60%"></div>' +
        '<div class="wf-tile" style="flex:1"></div><div class="wf-tile" style="flex:1"></div></div>';
    } else if (variant === 'settings') {
      body = '<div class="wf-col">' +
        '<div class="wf-b wf-b--line"></div><div class="wf-b wf-b--accent" style="height:6px;width:64%"></div>' +
        '<div class="wf-b wf-b--line" style="width:80%"></div><div class="wf-b wf-b--line" style="width:52%"></div>' +
        '<div class="wf-b wf-b--line" style="width:70%"></div></div>' +
        '<div class="wf-stack"><div class="wf-b wf-b--strong" style="height:10px;width:38%"></div>' +
        '<div class="wf-tile" style="flex:1"></div><div class="wf-tile" style="flex:1"></div>' +
        '<div class="wf-tile" style="flex:1"></div><div class="wf-b wf-b--line" style="width:44%"></div></div>';
    } else if (variant === 'fullbleed') {
      body = '<div class="wf-tile wf-tile--photo"></div>';
    } else if (variant === 'focus') {
      body = '<div class="wf-tile wf-tile--ink"></div>';
    } else if (variant === 'overlap') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile"></div>';
    } else if (variant === 'sticky') {
      body = '<div class="wf-tile"></div><div class="wf-tile"></div><div class="wf-tile"></div><div class="wf-tile"></div>';
    } else if (variant === 'offset') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile wf-tile--accent"></div><div class="wf-tile"></div>';
    } else if (variant === 'asym') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile wf-tile--accent"></div>' +
        '<div class="wf-tile"></div><div class="wf-tile wf-tile--ink"></div>';
    } else if (variant === 'magazine') {
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile wf-tile--accent"></div><div class="wf-tile"></div>';
    } else if (variant === 'dashboard') {
      body = '<div class="wf-tile wf-tile--ink"></div><div class="wf-tile wf-tile--accent"></div>' +
        '<div class="wf-tile"></div><div class="wf-tile"></div><div class="wf-tile"></div><div class="wf-tile"></div>';
    } else {
      /* bento / grid3 默认 */
      body = '<div class="wf-tile wf-tile--photo"></div><div class="wf-tile"></div><div class="wf-tile wf-tile--accent"></div>' +
        '<div class="wf-tile"></div><div class="wf-tile"></div>' +
        (variant === 'grid3' ? '<div class="wf-tile wf-tile--ink"></div>' : '');
    }
    return '<div class="wf" data-variant="' + variant + '" aria-hidden="true">' + bar +
      '<div class="wf-body">' + body + '</div></div>';
  }

  function layoutCard(l) {
    return '<div class="lcard card card--hover rv">' +
      '<div class="wf-wrap">' + wireframe(l.wf.variant) + '</div>' +
      '<div class="lcard-body">' +
      '<h3><a href="#/layout/' + l.id + '">' + esc(l.name) + '</a>' +
      ' <span class="en">' + esc(l.en) + '</span></h3>' +
      '<p><a href="#/layout/' + l.id + '">' + esc(l.summary) + '</a></p>' +
      tags(l.tags) + '</div></div>';
  }

  /* ==========================================================
     卡片：风格 + 组件标本
     ========================================================== */
  function specimen(s) {
    return '<div class="sf" data-style="' + s.id + '">' +
      '<div class="sf-scene"></div>' +
      '<div class="sf-card">' +
      '<div class="sf-top"><span class="sf-chip">' + esc(s.name) + '</span>' +
      '<span class="sf-dots"><i></i><i></i><i></i></span></div>' +
      '<div class="sf-title">' + esc(s.name) + '</div>' +
      '<div class="sf-sub">' + esc(s.summary) + '</div>' +
      '<div class="sf-line"></div>' +
      '<div class="sf-row"><span class="sf-input">搜索组件…</span>' +
      '<button class="sf-btn" type="button">预览</button></div>' +
      '<div class="sf-bars"><i></i><i></i><i></i></div>' +
      '</div></div>';
  }

  function styleCard(s) {
    return '<div class="scard card card--hover rv">' + specimen(s) +
      '<div class="scard-body">' +
      '<h3><a href="#/styles/' + s.id + '">' + esc(s.name) + '</a>' +
      ' <span class="en">' + esc(s.en) + '</span></h3>' +
      '<p><a href="#/styles/' + s.id + '">' + esc(s.summary) + '</a></p>' +
      '<div class="swatches">' + (s.swatches || []).map(function (c) {
        return '<i style="background:' + esc(c) + '" title="' + esc(c) + '"></i>';
      }).join('') + '</div>' +
      tags(s.tags) + '</div></div>';
  }

  /* ==========================================================
     卡片：苹果法则
     ========================================================== */
  function appleCard(p) {
    var demo = p.demo
      ? '<div class="demo-mini"><div class="stage" style="min-height:158px;padding:16px" data-k="' +
        p.demo.engine + '"' + (p.demo.mode ? ' data-mode="' + p.demo.mode + '"' : '') +
        ' data-apple="' + p.id + '"></div></div>'
      : '';
    return '<article class="p-card rv">' +
      '<div class="p-card-top"><span class="num">' + esc(p.tag) + '</span>' +
      '<span class="tag' + (p.group === 'principle' ? ' tag--accent' : '') + '">' +
      (p.group === 'principle' ? '原则' : '法则') + '</span></div>' +
      '<h3>' + esc(p.name) + ' <span class="en">' + esc(p.en) + '</span></h3>' +
      '<p>' + esc(p.summary) + '</p>' + demo +
      '<div class="row-10"><a class="btn btn--ghost btn--sm" href="#/apple/' + p.id + '">细则' +
      '<span class="arrow">→</span></a></div></article>';
  }

  /* ==========================================================
     1. 首页
     ========================================================== */
  function evCurve() {
    return '<svg viewBox="0 0 120 80" aria-hidden="true">' +
      '<path d="M6 74 C 34 74, 44 6, 114 6"></path>' +
      '<circle class="dot" cx="6" cy="74" r="2.6"></circle>' +
      '<circle class="dot" cx="114" cy="6" r="2.6"></circle></svg>';
  }

  function pageHome() {
    var n = {
      m: ATLAS.motions.length, l: ATLAS.layouts.length,
      s: ATLAS.styles.length, a: ATLAS.apple.length,
      t: (ATLAS.notes || []).length, g: (ATLAS.bgs || []).length
    };
    var entries = [
      {
        href: '#/motion', no: '01', title: '动效图鉴', en: 'Motion',
        desc: '33 条常用动效加 12 块背景底，每条都能现场播放：按下反馈、入场、转场、滚动、手势。给的是参数和代码，不是形容词。',
        visual: '<div class="ev"><div class="ev-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>',
        link: '看全部动效'
      },
      {
        href: '#/layout', no: '02', title: '布局范式', en: 'Layout',
        desc: '12 种页面级排布：便当网格、左右分栏、杂志、仪表盘、不对称。线框图让你先看骨架，再看代码。',
        visual: '<div class="ev"><div class="ev-wire">' +
          '<div class="r" style="grid-template-columns:2fr 1fr"><i class="b"></i><i class="b b--accent"></i></div>' +
          '<div class="r" style="grid-template-columns:1fr 1fr 1fr"><i class="b"></i><i class="b"></i><i class="b"></i></div>' +
          '<div class="r" style="grid-template-columns:1fr 2fr"><i class="b b--accent"></i><i class="b"></i></div>' +
          '</div></div>',
        link: '看全部布局'
      },
      {
        href: '#/styles', no: '03', title: '视觉风格', en: 'Style',
        desc: '14 套风格用同一组组件对照：玻璃、液态玻璃、新拟物、野兽派、瑞士网格、编辑体、霓虹、极光、终端、孔版……',
        visual: '<div class="ev"><div class="ev-cards"><i></i><i></i><i></i></div></div>',
        link: '看全部风格'
      },
      {
        href: '#/apple', no: '04', title: '苹果法则', en: 'Apple',
        desc: '八条设计原则 + 十二条动效法则：弹簧参数、速度交接、投影落点、橡皮筋、可打断、减弱动效。',
        visual: '<div class="ev"><div class="ev-curve">' + evCurve() + '</div></div>',
        link: '看苹果法则'
      },
      {
        href: '#/notes', no: '05', title: '实战见解', en: 'Field notes',
        desc: n.t + ' 条做完项目回头写的判断：100+/天零动画、200ms 分水岭、按 8ms 设计帧预算、320px 与 200% 缩放验收。每条都配了反例，说清这么做会坏在哪。',
        visual: '<div class="ev"><div class="ev-notes"><i></i><i></i><i class="i--accent"></i><i></i></div></div>',
        link: '看全部见解'
      },
      {
        href: '#/background', no: '06', title: '背景与氛围', en: 'Atmosphere',
        desc: n.g + ' 块可以搬走的纯 CSS 底：渐变网格、极光带、点阵聚光、颗粒、锥形光束。只动 transform，能暂停，也吃 reduced-motion。',
        visual: '<div class="ev"><div class="bgp" data-bg="aurora" aria-hidden="true"><i></i><i></i><i></i></div></div>',
        link: '看全部背景'
      }
    ];

    return '<div class="wrap"><section class="hero"><div class="hero-grid">' +
      '<div class="hero-copy rv">' +
      '<div class="kicker">UI 决策图鉴 · 动效 / 布局 / 风格 / 法则 / 见解 / 背景</div>' +
      '<h1 class="display hero-title">把「感觉对」<br>变成<em>可选的参数</em>。<span class="en">Motion Atlas — a field guide to interface motion</span></h1>' +
      '<p class="lede">这里没有玄学。每条动效都能当场播放，每个布局都有骨架图，每套风格用同一组组件横向对照，每个数值都标了出处：要么来自苹果的公开设计原则，要么来自真实产品的共识做法。选之前先看，看完直接抄走。</p>' +
      '<div class="hero-meta">' +
      '<span><i class="dot-live"></i>' + n.m + ' 条动效</span><span class="sep"></span>' +
      '<span>' + n.l + ' 种布局</span><span class="sep"></span>' +
      '<span>' + n.s + ' 套风格</span><span class="sep"></span>' +
      '<span>' + n.a + ' 条法则</span><span class="sep"></span>' +
      '<span>' + n.t + ' 条见解</span><span class="sep"></span>' +
      '<span>' + n.g + ' 块背景</span>' +
      '</div>' +
      '<div class="btn-row mt-16">' +
      '<a class="btn btn--primary" href="#/motion">开始挑选<span class="arrow">→</span></a>' +
      '<a class="btn btn--ghost" href="#/playground">调一条曲线</a>' +
      '<button class="btn btn--ghost" type="button" id="homeSearch">搜一下 <kbd>/</kbd></button>' +
      '</div></div>' +

      '<div class="hero-specimen rv rv-late" aria-label="弹性标本">' +
      '<div class="hs-head"><span class="hs-dot"></span><span>SPRING SPECIMEN</span>' +
      '<span class="hs-right"><span class="hs-chip">响应 / 阻尼</span></span></div>' +
      '<div class="hs-body">' +
      '<div class="hs-curve"><svg id="heroCurve" viewBox="0 0 240 104" preserveAspectRatio="none">' +
      '<path d="" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".85"></path>' +
      '<line x1="0" y1="26" x2="240" y2="26" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity=".25"></line>' +
      '</svg></div>' +
      '<div class="hs-slider"><div class="hs-slider-top"><span>response</span><b id="hsRespV">0.40s</b></div>' +
      '<input id="hsResp" type="range" min="0.15" max="0.9" step="0.05" value="0.4" aria-label="响应时长"></div>' +
      '<div class="hs-slider"><div class="hs-slider-top"><span>damping</span><b id="hsDampV">1.00</b></div>' +
      '<input id="hsDamp" type="range" min="0.3" max="1" step="0.05" value="1" aria-label="阻尼比"></div>' +
      '<div class="hs-puck-stage"><div class="hs-puck" id="hsPuck"></div></div>' +
      '<div class="hs-foot"><span>位移从 0 → 1</span><span id="hsNote">无过冲</span></div>' +
      '</div></div>' +
      '</div>' +

      '<div class="stats rv">' +
      '<div class="stat"><b>' + n.m + '</b><span>动效条目</span></div>' +
      '<div class="stat"><b>' + n.l + '</b><span>布局范式</span></div>' +
      '<div class="stat"><b>' + n.s + '</b><span>视觉风格</span></div>' +
      '<div class="stat"><b>' + n.a + '</b><span>原则与法则</span></div>' +
      '<div class="stat"><b>' + n.t + '</b><span>实战见解</span></div>' +
      '<div class="stat"><b>' + n.g + '</b><span>背景氛围</span></div>' +
      '</div></section>' +

      '<section class="section">' +
      '<div class="stack-16" style="margin-bottom:22px"><div class="kicker">六个入口</div>' +
      '<h2 class="h2">先决定改哪一层，再挑具体做法。</h2></div>' +
      '<div class="entry-grid">' + entries.map(function (e) {
        return '<a class="entry rv" href="' + e.href + '">' +
          '<div class="entry-visual">' + e.visual + '</div>' +
          '<div class="entry-body"><div class="entry-top"><span class="num">' + e.no + '</span>' +
          '<h3>' + esc(e.title) + '</h3></div>' +
          '<p>' + esc(e.desc) + '</p>' +
          '<span class="entry-link">' + esc(e.link) + '<span class="arrow">→</span></span>' +
          '</div></a>';
      }).join('') + '</div></section>' +

      '<section class="section section--tight">' +
      '<div class="cols-2">' +
      '<div class="stack-10"><div class="kicker">怎么用</div>' +
      '<h2 class="h2">三步选定，别在脑内空转。</h2>' +
      '<p class="body small">图鉴只解决一件事：把「这个界面感觉不对」拆成能改的旋钮。先定位层，再定参数，最后照抄代码。</p></div>' +
      '<div class="use-grid">' +
      '<div class="use-box"><h4><span class="mk" style="background:var(--accent)">1</span>先定位是哪一层</h4>' +
      '<p>骨架不对改布局；气氛不对改风格；动作生硬改动效；拿不准就回到苹果法则那一页，先问这条动效该不该存在。</p></div>' +
      '<div class="use-box"><h4><span class="mk" style="background:var(--accent)">2</span>再定参数</h4>' +
      '<p>每个条目都给时长、缓动、触发时机与适用/禁用。能用 120ms 的就别用 400ms，移动距离越大结果越容易过冲。</p></div>' +
      '<div class="use-box"><h4><span class="mk" style="background:var(--accent)">3</span>抄走再改成自己的</h4>' +
      '<p>代码块是完整可运行的，配色和圆角接你自己的 token。抄的是机制，不是皮。</p></div>' +
      '<div class="use-box"><h4><span class="mk" style="background:var(--accent)">4</span>最后真机看一遍</h4>' +
      '<p>低端机上掉帧的动效等于没有。动效开关就在顶栏右上角，打开它可以对照「关掉以后还剩什么」。</p></div>' +
      '</div></div></section>' +
      '</div>';
  }

  /* ==========================================================
     2. 动效目录
     ========================================================== */
  var S = {
    motion: { chip: 'all', q: '' },
    layout: { chip: 'all', q: '' },
    styles: { chip: 'all', q: '' },
    apple: { chip: 'all', q: '' },
    notes: { chip: 'all', q: '' },
    bg: { chip: 'all', q: '', paused: false }
  };

  function match(q, fields) {
    if (!q) return true;
    var hay = fields.join(' ').toLowerCase();
    return hay.indexOf(q) > -1;
  }

  function motionList() {
    var st = S.motion, q = st.q.trim().toLowerCase();
    return ATLAS.motions.filter(function (m) {
      if (st.chip !== 'all' && m.cat !== st.chip) return false;
      return match(q, [m.name, m.en, (m.tags || []).join(' '), m.summary, catLabel(m.cat)]);
    });
  }

  function renderMotionGrid() {
    var list = motionList();
    return list.length
      ? list.map(motionCard).join('')
      : '<div class="empty-state"><b>没有匹配的动效</b>换个词试试：弹簧、手势、入场。</div>';
  }

  function pageMotion() {
    var chips = (ATLAS.motionCats || []).map(function (c) {
      var n = c.id === 'all' ? ATLAS.motions.length
        : ATLAS.motions.filter(function (m) { return m.cat === c.id; }).length;
      return { id: c.id, label: c.label, n: n };
    });
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '动效' }],
        '动效图鉴：<em>' + ATLAS.motions.length + ' 种</em>动作，全部可播放',
        '按「它在回答什么问题」分类，而不是按技术实现。看中一条就点开，里面有参数、代码、以及什么时候别用。',
        '<b>' + ATLAS.motions.length + '</b> 条 · 8 类') +
      '<div class="controls" id="catControls">' + chipRow('cat', chips, S.motion.chip) +
      '<div class="controls-right">' + searchBox(S.motion.q, '搜动效…') + '</div></div>' +
      '<div class="grid-cards" id="catGrid">' + renderMotionGrid() + '</div>' +
      '</div>';
  }

  /* ==========================================================
     3. 动效详情
     ========================================================== */
  function pager(list, idx, base) {
    var prev = list[idx - 1], next = list[idx + 1];
    return '<div class="prev-next">' +
      (prev ? '<a class="pn" href="#/' + base + '/' + prev.id + '"><span>上一条</span><b>' + esc(prev.name) + '</b></a>' : '<div></div>') +
      (next ? '<a class="pn pn--next" href="#/' + base + '/' + next.id + '"><span>下一条</span><b>' + esc(next.name) + '</b></a>' : '<div></div>') +
      '</div>';
  }

  function curveSvg(curve, w, h) {
    var x1 = curve[0], y1 = curve[1], x2 = curve[2], y2 = curve[3];
    var pad = 8, W = w || 240, H = h || 132;
    var px = function (x) { return pad + x * (W - pad * 2); };
    var py = function (y) { return H - pad - y * (H - pad * 2); };
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="缓动曲线">' +
      '<rect x="' + pad + '" y="' + pad + '" width="' + (W - pad * 2) + '" height="' + (H - pad * 2) +
      '" fill="none" stroke="currentColor" stroke-width="1" opacity=".16"></rect>' +
      '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + px(x1) + '" y2="' + py(y1) +
      '" stroke="currentColor" stroke-width="1.2" opacity=".35"></line>' +
      '<line x1="' + px(1) + '" y1="' + py(1) + '" x2="' + px(x2) + '" y2="' + py(y2) +
      '" stroke="currentColor" stroke-width="1.2" opacity=".35"></line>' +
      '<path d="M' + px(0) + ' ' + py(0) + ' C' + px(x1) + ' ' + py(y1) + ', ' +
      px(x2) + ' ' + py(y2) + ', ' + px(1) + ' ' + py(1) + '" fill="none" stroke="#d33f1f" stroke-width="2"></path>' +
      '<circle cx="' + px(x1) + '" cy="' + py(y1) + '" r="3.4" fill="#d33f1f"></circle>' +
      '<circle cx="' + px(x2) + '" cy="' + py(y2) + '" r="3.4" fill="#d33f1f"></circle>' +
      '<circle cx="' + px(0) + '" cy="' + py(0) + '" r="2.6" fill="currentColor" opacity=".55"></circle>' +
      '<circle cx="' + px(1) + '" cy="' + py(1) + '" r="2.6" fill="currentColor" opacity=".55"></circle>' +
      '</svg>';
  }

  function rail(secs, meta) {
    return '<aside class="rail"><div class="rail-inner">' +
      '<div class="rail-box"><div class="rail-title">本页</div>' +
      '<nav class="rail-nav">' + secs.map(function (s, i) {
        return '<a href="#' + s.id + '" data-sec-link="' + s.id + '"' + (i === 0 ? ' data-active="1"' : '') + '>' + esc(s.label) + '</a>';
      }).join('') + '</nav></div>' +
      (meta ? '<div class="rail-box"><div class="rail-title">' + esc(meta.title) + '</div>' +
        '<div class="rail-meta">' + meta.rows.map(function (r) {
          return '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>';
        }).join('') + '</div></div>' : '') +
      '</div></aside>';
  }

  function pageMotionDetail(id) {
    var m = A.motion(id);
    if (!m) return notFound('动效', id);
    var list = ATLAS.motions, idx = list.indexOf(m);
    var same = list.filter(function (x) { return x.cat === m.cat && x.id !== m.id; }).slice(0, 3);
    var rel = same.concat(list.filter(function (x) { return x.cat !== m.cat && x.id !== m.id; }).slice(0, 4 - same.length));

    var secs = [
      { id: 'sec-demo', label: '预览' },
      { id: 'sec-curve', label: '曲线与参数' },
      { id: 'sec-use', label: '适用 / 禁用' },
      { id: 'sec-code', label: '代码' },
      { id: 'sec-rel', label: '同类动效' }
    ];

    var spec = '<table class="spec"><tbody>' +
      '<tr><th>分类</th><td>' + esc(catLabel(m.cat)) + '</td></tr>' +
      '<tr><th>触发时机</th><td>' + esc(m.trigger || '—') + '</td></tr>' +
      '<tr><th>时长</th><td>' + esc(m.ms) + '</td></tr>' +
      '<tr><th>缓动</th><td>' + esc(m.ease) + '</td></tr>' +
      (m.curve ? '<tr><th>贝塞尔</th><td>cubic-bezier(' + m.curve.join(', ') + ')</td></tr>' : '') +
      (m.params || []).map(function (p) {
        return '<tr><th>' + esc(p[0]) + '</th><td>' + esc(p[1]) + '</td></tr>';
      }).join('') +
      '</tbody></table>';

    return '<div class="wrap">' +
      crumbs([{ label: '首页', href: '#/' }, { label: '动效', href: '#/motion' }, { label: m.name }]) +
      '<header class="detail-head">' +
      '<div class="dh-top"><span class="kicker">' + esc(catLabel(m.cat)) + ' · ' + esc(m.en) + '</span>' +
      '<div class="detail-nums">' +
      '<div>时长<b>' + esc(m.ms) + '</b></div>' +
      '<div>缓动<b>' + esc(m.ease) + '</b></div>' +
      '<div>触发<b>' + esc(m.trigger || '—') + '</b></div></div></div>' +
      '<h1>' + esc(m.name) + '<span class="en">' + esc(m.en) + '</span></h1>' +
      '<p class="lede">' + esc(m.summary) + '</p>' +
      tags(m.tags) +
      '</header>' +
      '<div class="detail-grid"><div class="detail-main">' +

      dsec(1, 'sec-demo', '预览', 'hover / 点按试试',
        '<div class="demo-panel"><div class="stage stage--tall" data-m="' + m.id + '"></div>' +
        '<div class="demo-toolbar"><span>engine · ' + esc(m.demo ? m.demo.engine : '—') + '</span>' +
        '<span>' + esc(m.ms) + ' · ' + esc(m.ease) + '</span>' +
        '<div class="tb-right"><button class="tb-btn" type="button" data-replay>重播</button></div></div></div>' +
        '<p class="body small">' + esc(m.why || '') + '</p>') +

      dsec(2, 'sec-curve', '曲线与参数', '照着填就行',
        '<div class="curve-box"><div class="curve-svg">' + curveSvg(m.curve || [0.2, 0.8, 0.2, 1]) + '</div>' +
        '<div class="curve-vals">' +
        '<div><span>cubic-bezier</span><b>(' + (m.curve || []).join(', ') + ')</b></div>' +
        '<div><span>时长</span><b>' + esc(m.ms) + '</b></div>' +
        '<div><span>缓动</span><b>' + esc(m.ease) + '</b></div>' +
        '<div><span>触发</span><b>' + esc(m.trigger || '—') + '</b></div>' +
        '</div></div>' + spec) +

      dsec(3, 'sec-use', '适用 / 禁用', '先看这一栏再动手',
        '<div class="use-grid">' +
        '<div class="use-box use-box--yes"><h4><span class="mk">✓</span>该用</h4>' +
        '<ul class="use-list">' + (m.good || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="use-box use-box--no"><h4><span class="mk">✕</span>别用</h4>' +
        '<ul class="use-list">' + (m.bad || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '</div>') +

      dsec(4, 'sec-code', '代码', '可直接运行',
        codeBlock(m.code, 'CSS / JS')) +

      dsec(5, 'sec-rel', '同类动效', '同一分类里再看三条',
        '<div class="rel-grid">' + rel.map(function (x) {
          return '<a class="rel-item" href="#/motion/' + x.id + '"><span>' + esc(x.name) + '</span>' +
            '<span class="num">' + esc(x.ms) + '</span></a>';
        }).join('') + '</div>') +

      '</div>' + rail(secs, {
        title: '规格', rows: [
          ['编号', 'M-' + String(idx + 1).padStart(2, '0')],
          ['分类', catLabel(m.cat)],
          ['时长', m.ms],
          ['缓动', m.ease]
        ]
      }) + '</div>' +
      pager(list, idx, 'motion') +
      '</div>';
  }

  /* ==========================================================
     4. 布局目录 / 详情
     ========================================================== */
  function layoutTags() {
    var seen = {}, out = [];
    ATLAS.layouts.forEach(function (l) {
      (l.tags || []).forEach(function (t) {
        if (!seen[t]) { seen[t] = 1; out.push({ id: t, label: t, n: 0 }); }
      });
    });
    out.forEach(function (it) {
      it.n = ATLAS.layouts.filter(function (l) { return (l.tags || []).indexOf(it.id) > -1; }).length;
    });
    /* 只留能复用两条以上的标签，最多 9 个；否则筛选区会堆成五六行 */
    var keep = out.filter(function (it) { return it.n >= 2; })
      .sort(function (a, b) { return b.n - a.n; })
      .slice(0, 9);
    if (keep.length < 5) {
      keep = out.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
    }
    return [{ id: 'all', label: '全部', n: ATLAS.layouts.length }].concat(keep);
  }

  function layoutList() {
    var st = S.layout, q = st.q.trim().toLowerCase();
    return ATLAS.layouts.filter(function (l) {
      if (st.chip !== 'all' && (l.tags || []).indexOf(st.chip) === -1) return false;
      return match(q, [l.name, l.en, (l.tags || []).join(' '), l.summary]);
    });
  }

  function renderLayoutGrid() {
    var list = layoutList();
    return list.length ? list.map(layoutCard).join('')
      : '<div class="empty-state"><b>没有匹配的布局</b>换个词试试：分栏、网格、仪表盘。</div>';
  }

  function pageLayout() {
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '布局' }],
        '布局范式：<em>' + ATLAS.layouts.length + ' 种</em>骨架，先看图上代码',
        '布局解决的是「信息怎么排」：谁先被看到、怎么分栏、屏幕变窄先塌哪一块。线框图是抽象的，所以它不会骗你。',
        '<b>' + ATLAS.layouts.length + '</b> 种 · 按用途筛') +
      '<div class="controls" id="catControls">' + chipRow('cat', layoutTags(), S.layout.chip) +
      '<div class="controls-right">' + searchBox(S.layout.q, '搜布局…') + '</div></div>' +
      '<div class="grid-cards" id="catGrid">' + renderLayoutGrid() + '</div></div>';
  }

  function pageLayoutDetail(id) {
    var l = A.layout(id);
    if (!l) return notFound('布局', id);
    var list = ATLAS.layouts, idx = list.indexOf(l);
    var rel = list.filter(function (x) { return x.id !== l.id; }).slice(0, 4);
    var secs = [
      { id: 'sec-wf', label: '骨架图' },
      { id: 'sec-rule', label: '版式规则' },
      { id: 'sec-use', label: '适用 / 禁用' },
      { id: 'sec-code', label: '代码' },
      { id: 'sec-rel', label: '相关布局' }
    ];
    return '<div class="wrap">' +
      crumbs([{ label: '首页', href: '#/' }, { label: '布局', href: '#/layout' }, { label: l.name }]) +
      '<header class="detail-head"><div class="dh-top">' +
      '<span class="kicker">布局 · ' + esc(l.en) + '</span>' +
      '<div class="detail-nums"><div>编号<b>L-' + String(idx + 1).padStart(2, '0') + '</b></div>' +
      '<div>类型<b>页面级</b></div></div></div>' +
      '<h1>' + esc(l.name) + '<span class="en">' + esc(l.en) + '</span></h1>' +
      '<p class="lede">' + esc(l.summary) + '</p>' + tags(l.tags) + '</header>' +
      '<div class="detail-grid"><div class="detail-main">' +
      dsec(1, 'sec-wf', '骨架图', '灰块 = 内容，斜线 = 图片',
        '<div class="demo-panel"><div class="stage stage--tall" style="padding:clamp(16px,3vw,30px)">' +
        wireframe(l.wf.variant) + '</div>' +
        '<div class="demo-toolbar"><span>variant · ' + esc(l.wf.variant) + '</span>' +
        '<div class="tb-right"><span>' + esc(l.en) + '</span></div></div></div>' +
        '<p class="body small">' + esc(l.why || '') + '</p>') +
      dsec(2, 'sec-rule', '版式规则',
        '<table class="spec"><tbody>' + (l.params || []).map(function (p) {
          return '<tr><th>' + esc(p[0]) + '</th><td>' + esc(p[1]) + '</td></tr>';
        }).join('') + '</tbody></table>' +
        (l.grid ? codeBlock(l.grid, 'GRID') : '')) +
      dsec(3, 'sec-use', '适用 / 禁用', '',
        '<div class="use-grid">' +
        '<div class="use-box use-box--yes"><h4><span class="mk">✓</span>该用</h4>' +
        '<ul class="use-list">' + (l.use || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="use-box use-box--no"><h4><span class="mk">✕</span>别用</h4>' +
        '<ul class="use-list">' + (l.avoid || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' + (l.good && l.good.length ? '<div class="use-box" style="margin-top:12px"><h4><span class="mk" style="background:var(--ok)">+</span>优点</h4><div class="tag-row">' +
          l.good.map(function (x) { return '<span class="tag tag--ok">' + esc(x) + '</span>'; }).join('') + '</div></div>' : '') +
        (l.bad && l.bad.length ? '<div class="use-box" style="margin-top:10px"><h4><span class="mk" style="background:var(--accent)">!</span>代价</h4><div class="tag-row">' +
          l.bad.map(function (x) { return '<span class="tag tag--no">' + esc(x) + '</span>'; }).join('') + '</div></div>' : '')) +
      dsec(4, 'sec-code', '代码', 'CSS Grid',
        codeBlock(l.code, 'CSS')) +
      dsec(5, 'sec-rel', '相关布局', '',
        '<div class="rel-grid">' + rel.map(function (x) {
          return '<a class="rel-item" href="#/layout/' + x.id + '"><span>' + esc(x.name) + '</span>' +
            '<span class="num">' + esc(x.en) + '</span></a>';
        }).join('') + '</div>') +
      '</div>' + rail(secs, {
        title: '规格', rows: [
          ['编号', 'L-' + String(idx + 1).padStart(2, '0')],
          ['骨架', l.wf.variant],
          ['类型', '页面级']
        ]
      }) + '</div>' + pager(list, idx, 'layout') + '</div>';
  }

  /* ==========================================================
     5. 风格目录 / 详情
     ========================================================== */
  function styleTags() {
    var seen = {}, out = [];
    ATLAS.styles.forEach(function (s) {
      (s.tags || []).forEach(function (t) {
        if (!seen[t]) { seen[t] = 1; out.push({ id: t, label: t, n: 0 }); }
      });
    });
    out.forEach(function (it) {
      it.n = ATLAS.styles.filter(function (s) { return (s.tags || []).indexOf(it.id) > -1; }).length;
    });
    /* 标签太多会把筛选区堆成三行：只留能复用两个以上风格的标签，不够再按频次补 */
    var keep = out.filter(function (it) { return it.n >= 2; })
      .sort(function (a, b) { return b.n - a.n; })
      .slice(0, 9);
    if (keep.length < 6) {
      keep = out.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
    }
    return [{ id: 'all', label: '全部', n: ATLAS.styles.length }].concat(keep);
  }

  function styleList() {
    var st = S.styles, q = st.q.trim().toLowerCase();
    return ATLAS.styles.filter(function (s) {
      if (st.chip !== 'all' && (s.tags || []).indexOf(st.chip) === -1) return false;
      return match(q, [s.name, s.en, (s.tags || []).join(' '), s.summary, s.mood || '']);
    });
  }

  function renderStyleGrid() {
    var list = styleList();
    return list.length ? list.map(styleCard).join('')
      : '<div class="empty-state"><b>没有匹配的风格</b>换个词试试：玻璃、暗色、极简。</div>';
  }

  function pageStyles() {
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '风格' }],
        '视觉风格：<em>' + ATLAS.styles.length + ' 套</em>，同一组组件横向比',
        '每套风格用完全相同的卡片、标题、输入框、按钮来演示——这样你比较的是风格本身，而不是谁家组件更多。选中的那套，token 直接抄。',
        '<b>' + ATLAS.styles.length + '</b> 套 · 按气质筛') +
      '<div class="controls" id="catControls">' + chipRow('cat', styleTags(), S.styles.chip) +
      '<div class="controls-right">' + searchBox(S.styles.q, '搜风格…') + '</div></div>' +
      '<div class="grid-cards" id="catGrid">' + renderStyleGrid() + '</div></div>';
  }

  function pageStyleDetail(id) {
    var s = A.style(id);
    if (!s) return notFound('风格', id);
    var list = ATLAS.styles, idx = list.indexOf(s);
    var rel = list.filter(function (x) { return x.id !== s.id; }).slice(0, 4);
    var secs = [
      { id: 'sec-spec', label: '组件标本' },
      { id: 'sec-token', label: 'Token' },
      { id: 'sec-color', label: '配色' },
      { id: 'sec-code', label: '代码' },
      { id: 'sec-steps', label: '落地步骤' },
      { id: 'sec-use', label: '适用 / 禁用' }
    ];
    return '<div class="wrap">' +
      crumbs([{ label: '首页', href: '#/' }, { label: '风格', href: '#/styles' }, { label: s.name }]) +
      '<header class="detail-head"><div class="dh-top">' +
      '<span class="kicker">风格 · ' + esc(s.en) + '</span>' +
      '<div class="detail-nums"><div>编号<b>S-' + String(idx + 1).padStart(2, '0') + '</b></div>' +
      '<div>气质<b>' + esc(s.mood || '—') + '</b></div></div></div>' +
      '<h1>' + esc(s.name) + '<span class="en">' + esc(s.en) + '</span></h1>' +
      '<p class="lede">' + esc(s.summary) + '</p>' + tags(s.tags) + '</header>' +
      '<div class="detail-grid"><div class="detail-main">' +
      dsec(1, 'sec-spec', '组件标本', '卡片 / 标题 / 输入 / 按钮',
        '<div class="sf-hero">' + specimen(s) + '</div>' +
        '<p class="body small">' + esc(s.why || '') + '</p>') +
      dsec(2, 'sec-token', 'Token', esc(s.scene || ''),
        '<div class="token-grid">' + (s.tokens || []).map(function (t) {
          return '<div class="token"><span>' + esc(t[0]) + '</span><b>' + esc(t[1]) + '</b></div>';
        }).join('') + '</div>') +
      dsec(3, 'sec-color', '配色', '点击复制色值',
        '<div class="token-grid">' + (s.swatches || []).map(function (c) {
          return '<div class="token token--swatch"><i style="background:' + esc(c) + '"></i>' +
            '<b>' + esc(c) + '</b></div>';
        }).join('') + '</div>') +
      dsec(4, 'sec-code', '代码', 'CSS 变量 / 样式',
        codeBlock(s.code, 'CSS')) +
      dsec(5, 'sec-steps', '落地步骤', '按顺序做不会翻车',
        '<div class="dtree">' + (s.steps || []).map(function (t, i, arr) {
          return '<div class="dnode"><div class="dnode-rail"><span class="dnode-dot"></span>' +
            (i < arr.length - 1 ? '<span class="dnode-line"></span>' : '') + '</div>' +
            '<div class="dnode-body"><h4>' + String(i + 1).padStart(2, '0') + '</h4>' +
            '<p>' + esc(t) + '</p></div></div>';
        }).join('') + '</div>') +
      dsec(6, 'sec-use', '适用 / 禁用', '',
        '<div class="use-grid">' +
        '<div class="use-box use-box--yes"><h4><span class="mk">✓</span>该用</h4>' +
        '<ul class="use-list">' + (s.good || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="use-box use-box--no"><h4><span class="mk">✕</span>别用</h4>' +
        '<ul class="use-list">' + (s.bad || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '</div>') +
      '</div>' + rail(secs, {
        title: '规格', rows: [
          ['编号', 'S-' + String(idx + 1).padStart(2, '0')],
          ['气质', s.mood || '—'],
          ['场景', s.scene || '—']
        ]
      }) + '</div>' + pager(list, idx, 'styles') + '</div>';
  }

  /* ==========================================================
     6. 苹果页
     ========================================================== */
  var DUR = [
    ['按下反馈', '80–120ms', 'ease-out', '必须在 pointerdown 就开始，不能等 click'],
    ['悬停 / 聚焦', '150–200ms', 'ease-out', '只改颜色与阴影，别动布局'],
    ['小元素入场', '200–300ms', 'ease-out', '图标、标签、行'],
    ['卡片 / 面板入场', '300–420ms', 'cubic-bezier(.2,.8,.2,1)', '位移 ≤ 16px，再大就显得慢'],
    ['页面转场', '350–500ms', 'ease-in-out', '进出必须同路径'],
    ['抽屉 / 模态', '400–500ms', '跟随手指；松手用弹簧', '可打断是第一要求'],
    ['滚动揭示', '400–600ms', 'ease-out', '一次只动一层，别层层叠'],
    ['编排总时长', '≤ 900ms', '—', '单段 ≤ 400ms，先后差 30–60ms']
  ];

  var ASK = [
    ['它回答了什么问题', '这条动效让人更清楚发生了什么，还是只是好看？说不清就先删。'],
    ['能不能被中断', '超过 200ms 的动作，用户中途改主意时界面必须跟得上。'],
    ['从哪里来、回哪里去', '进出同一条路径，方向感才成立；从触发元素长出来，而不是从屏幕中心。'],
    ['有没有速度交接', '松手那一刻的速度要交给下一段动画，否则会有「被接住」的顿感。'],
    ['减弱动效还成立吗', '关掉位移和视差，界面是否仍然清楚？不成立说明信息全靠动效在撑。']
  ];

  function appleList() {
    var st = S.apple, q = st.q.trim().toLowerCase();
    return ATLAS.apple.filter(function (p) {
      if (st.chip !== 'all' && p.group !== st.chip) return false;
      return match(q, [p.name, p.en, p.summary, p.tag, (p.body || []).join(' ')]);
    });
  }

  function renderAppleGrid() {
    var list = appleList();
    return list.length ? list.map(appleCard).join('')
      : '<div class="empty-state"><b>没有匹配</b>换个词试试：弹簧、打断、减弱。</div>';
  }

  function pageApple() {
    var principles = ATLAS.apple.filter(function (p) { return p.group === 'principle'; }).length;
    var rules = ATLAS.apple.length - principles;
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '苹果法则' }],
        '苹果设计：<em>8 条原则</em>与 12 条动效法则',
        '这一页是判断标准，不是效果库。原则回答「该不该做」，法则回答「怎么做才不别扭」。每条都配了可视化的对照演示。',
        '<b>' + ATLAS.apple.length + '</b> 条 · ' + principles + ' 原则 / ' + rules + ' 法则') +
      '<div class="controls" id="catControls">' +
      chipRow('cat', [
        { id: 'all', label: '全部', n: ATLAS.apple.length },
        { id: 'principle', label: '设计原则', n: principles },
        { id: 'rule', label: '动效法则', n: rules }
      ], S.apple.chip) +
      '<div class="controls-right">' + searchBox(S.apple.q, '搜法则…') + '</div></div>' +
      '<div class="p-grid" id="catGrid">' + renderAppleGrid() + '</div>' +

      '<section class="section section--tight">' +
      '<div class="stack-16" style="margin-bottom:16px"><div class="kicker">时长参考</div>' +
      '<h2 class="h2">先背这张表，再谈手感。</h2>' +
      '<p class="body small">时长不是拍脑袋的。同类交互用同一档时长，界面才会像一个整体。</p></div>' +
      '<div style="overflow-x:auto"><table class="dur-table"><thead><tr>' +
      '<th>场景</th><th>时长</th><th>缓动</th><th>备注</th></tr></thead><tbody>' +
      DUR.map(function (r) {
        return '<tr><td>' + esc(r[0]) + '</td><td class="m">' + esc(r[1]) + '</td>' +
          '<td class="m">' + esc(r[2]) + '</td><td class="small">' + esc(r[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>' +

      '<section class="section section--tight">' +
      '<div class="stack-16" style="margin-bottom:16px"><div class="kicker">动手之前先问</div>' +
      '<h2 class="h2">五个自问，任一条答不上就别上。</h2></div>' +
      '<div class="q-row">' + ASK.map(function (q, i) {
        return '<div class="q"><b class="qn">' + String(i + 1).padStart(2, '0') + '</b>' +
          '<div><h4>' + esc(q[0]) + '</h4><p>' + esc(q[1]) + '</p></div></div>';
      }).join('') + '</div></section>' +
      '</div>';
  }

  function pageAppleDetail(id) {
    var p = A.appleItem(id);
    if (!p) return notFound('法则', id);
    var list = ATLAS.apple, idx = list.indexOf(p);
    var rel = list.filter(function (x) { return x.id !== p.id && x.group === p.group; }).slice(0, 4);
    var secs = [{ id: 'sec-body', label: '正文' }, { id: 'sec-do', label: '怎么做' }];
    if (p.demo) secs.push({ id: 'sec-demo', label: '对照演示' });
    secs.push({ id: 'sec-rel', label: '相关' });

    var demoHtml = p.demo ? dsec(3, 'sec-demo', '对照演示', '左右对比',
      '<div class="demo-panel"><div class="stage stage--tall" data-k="' + p.demo.engine + '"' +
      (p.demo.mode ? ' data-mode="' + p.demo.mode + '"' : '') + ' data-apple="' + p.id + '"></div>' +
      '<div class="demo-toolbar"><span>engine · ' + esc(p.demo.engine) + '</span>' +
      '<div class="tb-right"><button class="tb-btn" type="button" data-replay>重播</button></div></div></div>') : '';

    return '<div class="wrap">' +
      crumbs([{ label: '首页', href: '#/' }, { label: '苹果法则', href: '#/apple' }, { label: p.name }]) +
      '<header class="detail-head"><div class="dh-top">' +
      '<span class="kicker">' + esc(p.tag) + ' · ' + esc(p.en) + '</span>' +
      '<div class="detail-nums"><div>类型<b>' + (p.group === 'principle' ? '设计原则' : '动效法则') + '</b></div></div></div>' +
      '<h1>' + esc(p.name) + '<span class="en">' + esc(p.en) + '</span></h1>' +
      '<p class="lede">' + esc(p.summary) + '</p></header>' +
      '<div class="detail-grid"><div class="detail-main">' +
      dsec(1, 'sec-body', '正文', '',
        '<div class="stack-16">' + (p.body || []).map(function (t) {
          return '<p class="body">' + esc(t) + '</p>';
        }).join('') + '</div>') +
      dsec(2, 'sec-do', '怎么做', '',
        '<div class="use-box use-box--yes"><h4><span class="mk">✓</span>一句话记住</h4>' +
        '<p>' + esc(p.takeaway || '') + '</p></div>' +
        (p.params && p.params.length ? '<table class="spec" style="margin-top:14px"><tbody>' +
          p.params.map(function (x) { return '<tr><th>' + esc(x[0]) + '</th><td>' + esc(x[1]) + '</td></tr>'; }).join('') +
          '</tbody></table>' : '')) +
      demoHtml +
      dsec(p.demo ? 4 : 3, 'sec-rel', '相关', '',
        '<div class="rel-grid">' + rel.map(function (x) {
          return '<a class="rel-item" href="#/apple/' + x.id + '"><span>' + esc(x.name) + '</span>' +
            '<span class="num">' + esc(x.en) + '</span></a>';
        }).join('') + '</div>') +
      '</div>' + rail(secs, {
        title: '归类', rows: [
          ['类型', p.group === 'principle' ? '设计原则' : '动效法则'],
          ['编号', p.tag]
        ]
      }) + '</div>' + pager(list, idx, 'apple') + '</div>';
  }

  /* ==========================================================
     7. 实验台
     ========================================================== */
  function pagePlayground() {
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '实验台' }],
        '曲线实验台：<em>拖两个点</em>，调出自己的缓动',
        '四个控制点里的两个决定一切。拖动它们，看方块怎么走；觉得对了就把 cubic-bezier 抄走。下面还有现成的预设可以起步。',
        '<b>4</b> 个控制点 · 2 个可拖') +
      '<div class="pg">' +
      '<div class="pg-stage-card">' +
      '<div class="pg-stage"><button class="pg-obj" type="button" id="pgObj" aria-label="播放动画">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 19 12 7 19.5z" fill="currentColor"></path></svg>' +
      '</button></div>' +
      '<div class="pg-controls">' +
      '<div class="row-10"><div class="pg-seg" role="group" aria-label="模式">' +
      '<button type="button" data-pgmode="bezier" aria-pressed="true">贝塞尔</button>' +
      '<button type="button" data-pgmode="spring" aria-pressed="false">弹簧</button></div>' +
      '<button class="tb-btn" type="button" id="pgPlay">播放</button>' +
      '<button class="tb-btn" type="button" id="pgCopy">复制参数</button></div>' +
      '<div class="pg-presets" id="pgPresets"></div>' +
      '<p class="small" id="pgHint">点方块或按播放键都能重播。拖动右侧曲线的控制点即时生效。</p>' +
      '</div></div>' +

      '<div class="stack-16">' +
      '<div class="curve-editor" id="pgEditor" aria-label="贝塞尔曲线编辑器"></div>' +
      '<div class="pg-sliders">' +
      '<div><div class="pg-slider-top"><span>时长 duration</span><b id="pgDurV">420ms</b></div>' +
      '<input id="pgDur" type="range" min="80" max="1200" step="10" value="420" aria-label="时长"></div>' +
      '<div><div class="pg-slider-top"><span>距离 distance</span><b id="pgDistV">160px</b></div>' +
      '<input id="pgDist" type="range" min="40" max="320" step="10" value="160" aria-label="距离"></div>' +
      '</div>' +
      '<div class="pg-meta">' +
      '<div class="token"><span>cubic-bezier</span><b id="pgCubic">(.2, .8, .2, 1)</b></div>' +
      '<div class="token"><span>CSS</span><b id="pgCssShort">ease</b></div>' +
      '<div class="token"><span>过冲</span><b id="pgOvershoot">无</b></div>' +
      '<div class="token"><span>速度峰值</span><b id="pgPeak">—</b></div>' +
      '</div>' +
      '<div class="code"><div class="code-head">CSS<button class="copy" type="button" data-copy="self">复制</button></div>' +
      '<pre id="pgCode"></pre></div>' +
      '</div></div>' +
      '<p class="body small" style="margin-top:18px">经验值：界面元素用 <span class="mono">ease-out</span> 家族（先快后慢），超过 500ms 的动画要么换成弹簧，要么直接砍掉。想更细的物理感，去<a href="#/apple/r-spring" style="border-bottom:1px solid var(--line-2)">弹簧那一页</a>。</p>' +
      '</div>';
  }

  /* ==========================================================
     8. 清单
     ========================================================== */
  function pageChecklist() {
    var steps = [
      ['先删再添', '拿掉这条动效，任务完成率会下降吗？不会就先别加。', ['Purpose', '删掉测试']],
      ['确认触发时机', '按下就反馈，不要等 click；滚动类要在进入视口 10% 内开始。', ['pointerdown', 'IntersectionObserver']],
      ['选对属性', '只动 transform / opacity / filter；动 width、top、height 一定掉帧。', ['compositor', '不触发布局']],
      ['给上缓动与时长', '同类交互同一档时长；位移越大时长越长，但别超过 500ms。', ['ease-out', '200–420ms']],
      ['让它可打断', '超过 200ms 的动作必须能从当前值接管，而不是排队等播完。', ['interruptible', 'WAAPI']],
      ['进出同路径', '从哪来回哪去，方向保持一致；origin 用触发元素。', ['spatial', 'origin']],
      ['交接速度', '手势松手时把速度交给下一段，别硬切。', ['velocity', 'momentum']],
      ['尊重减弱动效', 'prefers-reduced-motion 下保留透明度变化，去掉位移与视差。', ['a11y', 'reduced-motion']],
      ['真机压一遍', '低端机、弱网、后台标签页都试；掉帧就是没有。', ['perf', '真机']]
    ];
    var anti = [
      ['为了「高级感」让所有东西都淡入', '整页都在淡入等于什么都没强调，用户只会觉得慢。'],
      ['入场 600ms 还不可跳过', '用户在等，界面在表演。'],
      ['hover 动布局', 'margin / width 一变，整块重排，鼠标划过就卡。'],
      ['同一屏叠三层动效', '信息会互相抢注意力，最后谁都看不清。'],
      ['忽略 reduced-motion', '视差和大幅位移会让部分人真的头晕。'],
      ['用手势却没做速度交接', '松手瞬间硬停，手感立刻变「塑料」。']
    ];
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '清单' }],
        '上线条清单：<em>九步</em>，照着过一遍',
        '这份清单是给「动效已经写完了，准备合并」那一刻用的。任何一步过不去，先回去改，别靠口头解释。',
        '<b>9</b> 步 + 6 条反面清单') +
      '<section class="dsec" style="padding-top:8px"><div class="dtree">' + steps.map(function (s, i, arr) {
        return '<div class="dnode"><div class="dnode-rail"><span class="dnode-dot"></span>' +
          (i < arr.length - 1 ? '<span class="dnode-line"></span>' : '') + '</div>' +
          '<div class="dnode-body"><h4>' + String(i + 1).padStart(2, '0') + ' · ' + esc(s[0]) + '</h4>' +
          '<p>' + esc(s[1]) + '</p>' + tags(s[2]) + '</div></div>';
      }).join('') + '</div></section>' +
      '<section class="section section--tight"><div class="kicker" style="margin-bottom:14px">反面清单</div>' +
      '<div class="anti">' + anti.map(function (a) {
        return '<div class="anti-item"><span class="x">✕</span><div><h4>' + esc(a[0]) + '</h4>' +
          '<p>' + esc(a[1]) + '</p></div></div>';
      }).join('') + '</div></section>' +
      '<div class="row-10" style="padding-block:10px 40px">' +
      '<a class="btn btn--primary" href="#/motion">回到动效图鉴<span class="arrow">→</span></a>' +
      '<a class="btn btn--ghost" href="#/apple">看苹果法则</a></div>' +
      '</div>';
  }

  /* ==========================================================
     见解（Field notes）—— 目录 + 详情
     ========================================================== */
  var NOTE_SRC = {
    mine: { label: '我的偏见', cls: 'nsrc--mine' },
    emil: { label: '手感派', cls: 'nsrc--emil' },
    apple: { label: '苹果', cls: 'nsrc--apple' },
    field: { label: '实战', cls: 'nsrc--field' }
  };

  function noteCatLabel(id) {
    var cats = ATLAS.noteCats || [];
    for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].label;
    return id;
  }

  function noteList() {
    var st = S.notes, q = st.q.trim().toLowerCase();
    return (ATLAS.notes || []).filter(function (n) {
      if (st.chip !== 'all' && n.cat !== st.chip) return false;
      return match(q, [n.title, n.why, n.bad, noteCatLabel(n.cat), (n.tag || '')]);
    });
  }

  function noteCard(n) {
    var src = NOTE_SRC[n.src] || NOTE_SRC.field;
    return '<a class="ncard rv" href="#/notes/' + n.id + '">' +
      '<div class="ncard-top"><span class="ncard-cat">' + esc(noteCatLabel(n.cat)) + '</span>' +
      '<span class="ncard-src ' + src.cls + '">' + src.label + '</span></div>' +
      '<h3>' + esc(n.title) + '</h3>' +
      '<p class="ncard-why">' + esc(n.why) + '</p>' +
      '<p class="ncard-bad"><b>反例</b>' + esc(n.bad) + '</p></a>';
  }

  function renderNoteGrid() {
    var list = noteList();
    if (!list.length) return '<div class="empty-state"><b>没有匹配的见解</b>换个词试试：时长、stagger、移动端、spring。</div>';
    return list.map(noteCard).join('');
  }

  function pageNotes() {
    var all = ATLAS.notes || [];
    var cats = (ATLAS.noteCats || []).map(function (c) {
      var n = c.id === 'all' ? all.length : all.filter(function (x) { return x.cat === c.id; }).length;
      return { id: c.id, label: c.label, n: n };
    }).filter(function (c) { return c.n > 0; });
    var groups = cats.length - 1;
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '见解' }],
        '实战见解：<em>' + all.length + ' 条</em>，每条都带反例',
        '这部分不是规范，是我做完项目回头写的判断：什么该动、什么一动就错、哪些数字可以直接抄、哪些「优化」其实是地雷。看得上的拿去改，不同意的欢迎反驳。',
        '<b>' + all.length + '</b> 条 · ' + groups + ' 组') +
      '<div class="controls" id="catControls">' + chipRow('cat', cats, S.notes.chip) +
      '<div class="controls-right">' + searchBox(S.notes.q, '搜见解…') + '</div></div>' +
      '<div class="note-grid" id="catGrid">' + renderNoteGrid() + '</div>' +
      '</div>';
  }

  function pageNoteDetail(id) {
    var list = ATLAS.notes || [], idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) idx = i;
    if (idx < 0) return notFound('见解', id);
    var n = list[idx], src = NOTE_SRC[n.src] || NOTE_SRC.field;
    var prev = list[idx - 1], next = list[idx + 1];
    var catLabel = noteCatLabel(n.cat);
    var kicker = catLabel + (src.label === catLabel ? '' : ' · ' + src.label);
    var rel = list.filter(function (x) { return x.cat === n.cat && x.id !== n.id; }).slice(0, 3);
    return '<div class="wrap">' +
      crumbs([{ label: '首页', href: '#/' }, { label: '见解', href: '#/notes' }, { label: catLabel }]) +
      '<article class="note-detail">' +
      '<div class="kicker">' + esc(kicker) + ' · <span class="mono">' + esc(n.id.toUpperCase()) + '</span></div>' +
      '<h1 class="h1 nd-title">' + esc(n.title) + '</h1>' +
      '<div class="nd-grid">' +
      '<div class="nd-block"><div class="nd-label">为什么</div><p>' + esc(n.why) + '</p></div>' +
      '<div class="nd-block nd-block--bad"><div class="nd-label">反例</div><p>' + esc(n.bad) + '</p></div>' +
      '</div>' +
      (rel.length ? '<div class="nd-rel"><div class="kicker">同组其他 · ' + esc(catLabel) + '</div>' +
        '<div class="rel-grid">' + rel.map(function (r) {
          return '<a class="rel-item" href="#/notes/' + r.id + '">' + esc(r.title) + '</a>';
        }).join('') + '</div></div>' : '') +
      '<div class="prev-next">' +
      (prev ? '<a class="pn" href="#/notes/' + prev.id + '"><span>上一条</span><b>' + esc(prev.title) + '</b></a>' : '<div></div>') +
      (next ? '<a class="pn pn--next" href="#/notes/' + next.id + '"><span>下一条</span><b>' + esc(next.title) + '</b></a>' : '<div></div>') +
      '</div></article></div>';
  }

  /* ==========================================================
     背景与氛围
     ========================================================== */
  function bgLabel(id) {
    var c = (ATLAS.bgCats || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }

  function bgLayers(id) {
    return '<div class="bgp" data-bg="' + esc(id) + '" aria-hidden="true"><i></i><i></i><i></i></div>';
  }

  function bgList() {
    var st = S.bg, q = st.q.trim().toLowerCase();
    return (ATLAS.bgs || []).filter(function (b) {
      if (st.chip !== 'all' && b.cat !== st.chip) return false;
      return match(q, [b.name, b.en, (b.tags || []).join(' '), b.summary, bgLabel(b.cat)]);
    });
  }

  function bgCard(b) {
    return '<a class="bcard rv" href="#/background/' + b.id + '">' +
      '<div class="bcard-scene">' + bgLayers(b.id) +
      '<div class="bcard-on"><b>' + esc(b.name) + '</b>' +
      '<span class="bo-sub">' + esc(b.en) + '</span></div></div>' +
      '<div class="bcard-body"><h3>' + esc(b.name) + ' <span class="en">' + esc(b.en) + '</span></h3>' +
      '<p>' + esc(b.summary) + '</p>' + tags(b.tags) + '</div></a>';
  }

  function renderBgGrid() {
    var list = bgList();
    if (!list.length) return '<div class="empty-state"><b>没有匹配的背景</b>换个词试试：网格、噪点、极光、聚光。</div>';
    return '<div class="bgp-grid"' + (S.bg.paused ? ' data-paused="1"' : '') + '>' + list.map(bgCard).join('') + '</div>';
  }

  function pageBackgrounds() {
    var all = ATLAS.bgs || [];
    var cats = (ATLAS.bgCats || []).map(function (c) {
      var n = c.id === 'all' ? all.length : all.filter(function (b) { return b.cat === c.id; }).length;
      return { id: c.id, label: c.label, n: n };
    }).filter(function (c) { return c.n > 0; });
    return '<div class="wrap">' +
      sectionHead([{ label: '首页', href: '#/' }, { label: '背景' }],
        '背景与氛围：<em>' + all.length + ' 块</em>可以搬走的底',
        '页面「空」通常不是内容不够，是底太干净。这里每一块都是纯 CSS：只动 transform，不 canvas、不 WebGL、不请求图片；点开能拿到完整代码和「什么时候别用」。',
        '<b>' + all.length + '</b> 块 · 4 类') +
      '<div class="controls" id="catControls">' + chipRow('cat', cats, S.bg.chip) +
      '<div class="controls-right">' + searchBox(S.bg.q, '搜背景…') +
      '<button class="chip" type="button" id="bgPause" aria-pressed="' + (S.bg.paused ? 'true' : 'false') + '">' +
      (S.bg.paused ? '继续动' : '暂停动') + '</button></div></div>' +
      '<div id="catGrid">' + renderBgGrid() + '</div>' +
      '</div>';
  }

  function pageBgDetail(id) {
    var list = ATLAS.bgs || [], idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) idx = i;
    if (idx < 0) return notFound('背景', id);
    var b = list[idx];
    var rel = list.filter(function (x) { return x.id !== b.id && x.cat === b.cat; }).slice(0, 3);
    var secs = [
      { id: 'sec-bg', label: '预览' },
      { id: 'sec-stack', label: '怎么叠' },
      { id: 'sec-code', label: '代码' },
      { id: 'sec-use', label: '适用 / 禁用' }
    ];
    return '<div class="wrap">' +
      crumbs([{ label: '首页', href: '#/' }, { label: '背景', href: '#/background' }, { label: b.name }]) +
      '<header class="detail-head"><div class="dh-top"><div>' +
      '<div class="kicker">' + esc(bgLabel(b.cat)) + ' · ' + esc(b.en) + '</div>' +
      '<h1 class="h1">' + esc(b.name) + '</h1>' +
      '<p class="lede">' + esc(b.summary) + '</p>' + tags(b.tags) + '</div>' +
      '<div class="detail-nums">' +
      '<div><span>类别</span><b>' + esc(bgLabel(b.cat)) + '</b></div>' +
      '<div><span>层数</span><b>' + esc(String((b.params || []).length)) + '</b></div>' +
      '<div><span>引擎</span><b>纯 CSS</b></div>' +
      '</div></div></header>' +
      '<div class="detail-grid"><div class="detail-main">' +
      dsec(1, 'sec-bg', '预览', '下面这块就是真实背景，文字直接压在上面',
        '<div class="demo-panel"><div class="demo-toolbar"><span class="mono">' + esc(b.en.toUpperCase()) + '</span>' +
        '<button class="tb-btn" type="button" data-bg-pause aria-pressed="false">暂停动</button></div>' +
        '<div class="bg-stage"><div class="bgp" data-bg="' + esc(b.id) + '" aria-hidden="true"><i></i><i></i><i></i></div>' +
        '<div class="bg-stage-on"><span class="kicker">' + esc(bgLabel(b.cat)) + '</span>' +
        '<h3>' + esc(b.name) + '</h3><p>' + esc(b.summary) + '</p>' +
        '<span class="btn btn--sm">按钮照样能点</span></div></div></div>' +
        '<p class="small">' + esc(b.why || '') + '</p>') +
      dsec(2, 'sec-stack', '怎么叠', '三件事决定它成不成立',
        '<div class="use-grid">' +
        '<div class="use-box use-box--yes"><h4>① 垫在最底下</h4><p>背景层给 <code>position:absolute; inset:0; z-index:0</code>，内容层给 <code>position:relative; z-index:1</code>，不要靠 DOM 顺序硬赌。</p></div>' +
        '<div class="use-box use-box--yes"><h4>② 只让它动 transform</h4><p>动 <code>background-position</code>、渐变 stop、<code>filter: blur()</code> 都会每帧重绘；这里全部改成「渐隐到 transparent + 整层位移」。</p></div>' +
        '<div class="use-box use-box--no"><h4>③ 别忘了两件事</h4><p><code>pointer-events:none</code> 不然它会吃掉点击；<code>prefers-reduced-motion</code> 与页面上的「动效开 / 关」必须能让它停住。</p></div>' +
        '</div>') +
      dsec(3, 'sec-code', '代码', '复制就能用', codeBlock(b.code, 'CSS')) +
      dsec(4, 'sec-use', '适用 / 禁用', '', '<div class="use-grid">' +
        '<div class="use-box use-box--yes"><h4>用它</h4><ul>' + (b.good || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="use-box use-box--no"><h4>别用它</h4><ul>' + (b.bad || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<div class="spec"><table><tbody>' + (b.params || []).map(function (p) {
          return '<tr><th>' + esc(p[0]) + '</th><td>' + esc(p[1]) + '</td></tr>';
        }).join('') + '</tbody></table></div>') +
      (rel.length ? '<section class="dsec"><div class="dsec-head"><span class="num">·</span><h2>同类背景</h2></div>' +
        '<div class="rel-grid">' + rel.map(function (r) {
          return '<a class="rel-item" href="#/background/' + r.id + '">' + esc(r.name) + '</a>';
        }).join('') + '</div></section>' : '') +
      '<div class="prev-next">' +
      (list[idx - 1] ? '<a class="pn" href="#/background/' + list[idx - 1].id + '"><span>上一块</span><b>' + esc(list[idx - 1].name) + '</b></a>' : '<div></div>') +
      (list[idx + 1] ? '<a class="pn pn--next" href="#/background/' + list[idx + 1].id + '"><span>下一块</span><b>' + esc(list[idx + 1].name) + '</b></a>' : '<div></div>') +
      '</div></div>' + rail(secs, { title: '规格', rows: [['编号', 'BG-' + String(idx + 1).padStart(2, '0')], ['类别', bgLabel(b.cat)], ['引擎', '纯 CSS']] }) +
      '</div></div>';
  }

  function notFound(kind, id) {
    return '<div class="wrap"><div class="empty-state" style="padding-top:100px">' +
      '<b>没有这个' + esc(kind) + '：' + esc(id) + '</b>' +
      '<p class="small">可能链接拼错了。回<a href="#/' + (kind === '动效' ? 'motion' : kind === '布局' ? 'layout' : kind === '风格' ? 'styles' : kind === '见解' ? 'notes' : 'apple') +
      '" style="color:var(--accent)">目录</a>看看。</p></div></div>';
  }

  /* ==========================================================
     路由
     ========================================================== */
  A.pages = function (route) {
    var key = route.key, id = route.id;
    if (key === 'motion') return id ? pageMotionDetail(id) : pageMotion();
    if (key === 'layout') return id ? pageLayoutDetail(id) : pageLayout();
    if (key === 'styles') return id ? pageStyleDetail(id) : pageStyles();
    if (key === 'apple') return id ? pageAppleDetail(id) : pageApple();
    if (key === 'notes') return id ? pageNoteDetail(id) : pageNotes();
    if (key === 'background') return id ? pageBgDetail(id) : pageBackgrounds();
    if (key === 'playground') return pagePlayground();
    if (key === 'checklist') return pageChecklist();
    return pageHome();
  };

  A.pageTitle = function (route) {
    var k = route.key, id = route.id;
    var map = { motion: '动效', layout: '布局', styles: '风格', apple: '苹果法则', playground: '实验台', checklist: '清单' };
    if (!id) return k === 'home' ? 'MOTION ATLAS · UI 决策图鉴' : map[k] + ' · MOTION ATLAS';
    var names = {
      motion: function () { var m = A.motion(id); return m && m.name; },
      layout: function () { var m = A.layout(id); return m && m.name; },
      styles: function () { var m = A.style(id); return m && m.name; },
      apple: function () { var m = A.appleItem(id); return m && m.name; }
    };
    var n = names[k] ? names[k]() : null;
    return (n || '未找到') + ' · ' + map[k] + ' · MOTION ATLAS';
  };

  /* ==========================================================
     目录页交互（筛选 / 搜索 / 滚动吸附）
     ========================================================== */
  var gridRenderers = { motion: renderMotionGrid, layout: renderLayoutGrid, styles: renderStyleGrid, apple: renderAppleGrid, notes: renderNoteGrid, bg: renderBgGrid };

  function wireCatalog(app, key) {
    var grid = A.qs('#catGrid', app);
    var input = A.qs('#catQ', app);
    var controls = A.qs('#catControls', app);
    if (!grid) return;
    var st = S[key];
    var rerender = function () {
      grid.innerHTML = gridRenderers[key]();
      A.mountAll(grid);
      A.reveal(grid);
    };
    if (input) {
      input.addEventListener('input', function () {
        st.q = input.value;
        rerender();
      });
    }
    if (controls) {
      controls.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-chip]');
        if (!chip) return;
        st.chip = chip.dataset.chip;
        A.qsa('[data-chip]', controls).forEach(function (c) {
          c.setAttribute('aria-pressed', c.dataset.chip === st.chip ? 'true' : 'false');
        });
        rerender();
      });
    }
  }

  /* 滚动吸附：目录筛选条 */
  var stuckHandlers = [];
  function clearHandlers() {
    stuckHandlers.forEach(function (fn) { window.removeEventListener('scroll', fn); });
    stuckHandlers = [];
  }

  /* 详情页：重播 / 侧栏高亮 */
  function wireBgPause(app) {
    var gridBtn = A.qs('#bgPause', app);
    if (gridBtn) {
      gridBtn.addEventListener('click', function () {
        S.bg.paused = !S.bg.paused;
        var grid = A.qs('.bgp-grid', app);
        if (grid) grid.toggleAttribute('data-paused', S.bg.paused);
        if (S.bg.paused) grid.setAttribute('data-paused', '1');
        gridBtn.textContent = S.bg.paused ? '继续动' : '暂停动';
        gridBtn.setAttribute('aria-pressed', S.bg.paused ? 'true' : 'false');
      });
    }
    A.qsa('[data-bg-pause]', app).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var stage = btn.closest('.bg-stage') || btn.closest('.demo-panel');
        if (!stage) return;
        var on = stage.getAttribute('data-paused') === '1';
        stage.toggleAttribute('data-paused', !on);
        if (!on) stage.setAttribute('data-paused', '1');
        btn.textContent = on ? '暂停动' : '继续动';
        btn.setAttribute('aria-pressed', on ? 'false' : 'true');
      });
    });
  }

  function wireDetail(app) {
    var stage = A.qs('.demo-panel .stage', app);
    A.qsa('[data-replay]', app).forEach(function (b) {
      b.addEventListener('click', function () {
        if (stage && stage.__play) stage.__play();
      });
    });
    /* 进详情页先自动播一次，别让人面对一个空舞台 */
    if (stage && stage.__play) {
      setTimeout(function () { if (A.motionOn()) stage.__play(); }, 280);
    }

    var links = A.qsa('[data-sec-link]', app);
    var secs = A.qsa('.dsec[data-sec]', app);
    if (!links.length || !secs.length) return;
    var setActive = function (id) {
      links.forEach(function (a) {
        a.toggleAttribute('data-active', a.dataset.secLink === id);
        if (a.dataset.secLink === id) a.setAttribute('data-active', '1');
      });
    };
    var onScroll = A.raf(function () {
      var top = window.innerHeight * 0.28, pick = secs[0].dataset.sec;
      secs.forEach(function (s) {
        if (s.getBoundingClientRect().top <= top) pick = s.dataset.sec;
      });
      setActive(pick);
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    stuckHandlers.push(onScroll);
    onScroll();
  }

  function wireHero(app) {
    var curve = A.qs('#heroCurve path', app);
    var puck = A.qs('#hsPuck', app);
    var resp = A.qs('#hsResp', app), damp = A.qs('#hsDamp', app);
    var rv = A.qs('#hsRespV', app), dv = A.qs('#hsDampV', app);
    var note = A.qs('#hsNote', app);
    if (!curve || !puck) return;

    function sim(response, damping) {
      var k = Math.pow(2 * Math.PI / response, 2);
      var c = 2 * damping * Math.sqrt(k);
      var x = 0, v = 0, dt = 1 / 200, pts = [];
      for (var i = 0; i < 220; i++) {
        var a = -k * (x - 1) - c * v;
        v += a * dt; x += v * dt;
        pts.push(x);
      }
      return pts;
    }

    function draw() {
      var response = parseFloat(resp.value), damping = parseFloat(damp.value);
      var pts = sim(response, damping);
      var W = 240, H = 104, base = 26 + 60;
      var d = pts.map(function (x, i) {
        var px = (i / (pts.length - 1)) * W;
        var py = base - Math.min(1.6, Math.max(-0.3, x)) * 60;
        return (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
      }).join(' ');
      curve.setAttribute('d', d);
      var peak = Math.max.apply(null, pts);
      note.textContent = peak > 1.01
        ? '过冲 ' + Math.round((peak - 1) * 100) + '%'
        : damping >= 0.98 ? '无过冲' : '临界';
      if (rv) rv.textContent = response.toFixed(2) + 's';
      if (dv) dv.textContent = damping.toFixed(2);
    }

    function play() {
      var response = parseFloat(resp.value), damping = parseFloat(damp.value);
      var width = puck.parentElement.clientWidth - 46;
      A.springTo({
        from: 0, to: 1, response: response, damping: damping,
        onFrame: function (t) { puck.style.transform = 'translateX(' + (t * width).toFixed(1) + 'px)'; }
      });
    }

    var onInput = A.raf(function () { draw(); play(); });
    resp.addEventListener('input', onInput);
    damp.addEventListener('input', onInput);
    draw();
    A.reveal(app);
    setTimeout(function () { if (A.motionOn()) play(); }, 420);

    var hs = A.qs('#homeSearch', app);
    if (hs) hs.addEventListener('click', function () { A.openPalette(); });
  }

  /* ==========================================================
     afterRender
     ========================================================== */
  A.afterRender = function (route, app) {
    clearHandlers();
    var key = route.key;
    if (key === 'home') { wireHero(app); return; }
    if (key === 'motion' || key === 'layout' || key === 'styles' || key === 'apple' || key === 'notes' || key === 'background') {
      if (route.id) { wireDetail(app); wireBgPause(app); }
      else {
        wireCatalog(app, key);
        wireBgPause(app);
        var controls = A.qs('#catControls', app);
        if (controls) {
          var onScroll = A.raf(function () {
            var r = controls.getBoundingClientRect();
            var stuck = r.top <= 0;
            controls.toggleAttribute('data-stuck', stuck);
            if (stuck) controls.setAttribute('data-stuck', '1');
          });
          window.addEventListener('scroll', onScroll, { passive: true });
          stuckHandlers.push(onScroll);
        }
      }
      return;
    }
    if (key === 'playground' && A.playground) A.playground(app);
  };
})(window.ATLAS);
