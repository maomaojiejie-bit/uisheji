/* MOTION ATLAS — 动效数据
   每条 = 一个可播放的动效条目：预览引擎 + 参数 + 代码 + 适用/不适用。
   demo.engine 对应 demos.js 里的渲染器；demo 里的其它字段是给渲染器的参数。 */
window.ATLAS = window.ATLAS || {};

ATLAS.motionCats = [
  { id: 'all', label: '全部' },
  { id: 'feedback', label: '反馈' },
  { id: 'entrance', label: '入场' },
  { id: 'exit', label: '退场' },
  { id: 'nav', label: '转场导航' },
  { id: 'scroll', label: '滚动' },
  { id: 'loading', label: '加载' },
  { id: 'gesture', label: '手势' }
];

ATLAS.motions = [
  /* ---------------- 反馈 ---------------- */
  {
    id: 'press', name: '按下反馈', en: 'Press Feedback', cat: 'feedback',
    ms: '100ms', ease: 'ease-out', trigger: 'pointerdown', curve: [.2, .8, .2, 1],
    tags: ['按钮', '即时感', '必做'],
    summary: '手指落下的那一瞬间就变，不等 click、不等松手。',
    why: '反馈晚 100ms 以上，界面就开始像「死的」。按下即变化，是「直接操控」的最低门槛。',
    good: ['按钮、列表行、图标按钮', '任何可点的东西都应该有'],
    bad: ['拖拽中的元素（按下后应该跟手，而不是缩小）'],
    params: [['时长', '100ms'], ['缓动', 'ease-out'], ['动画属性', 'transform / background'], ['触发时机', 'pointerdown']],
    code:
`.btn:active {
  transform: scale(.97);
  transition: transform 100ms ease-out;
}
/* 用 :active 而不是 click：反馈必须在按下时发生 */`,
    demo: { engine: 'press' }
  },
  {
    id: 'ripple', name: '涟漪扩散', en: 'Ripple', cat: 'feedback',
    ms: '420ms', ease: 'ease-out', trigger: 'pointerdown', curve: [.2, .7, .3, 1],
    tags: ['Material', '按钮', '点击点'],
    summary: '从手指落点长出一圈扩散的圆，明确「你点的是这里」。',
    why: '它把点击位置画出来，比整块变色更精确；在大屏幕上尤其有效。',
    good: ['大面积可点区域', '触屏为主的界面', '网格里的格子'],
    bad: ['需要保持安静的桌面生产力工具', '和玻璃/毛玻璃一起乱用'],
    params: [['时长', '420ms'], ['扩散半径', '到最远角'], ['属性', 'transform: scale + opacity'], ['起点', '指针坐标']],
    code:
`.ripple {
  position: absolute; border-radius: 50%;
  transform: translate(-50%, -50%) scale(0);
  animation: ripple 420ms ease-out forwards;
}
@keyframes ripple {
  to { transform: translate(-50%, -50%) scale(1); opacity: 0; }
}`,
    demo: { engine: 'ripple' }
  },
  {
    id: 'lift', name: '悬浮抬升', en: 'Hover Lift', cat: 'feedback',
    ms: '220ms', ease: 'ease-out', trigger: 'pointerenter', curve: [.2, .8, .2, 1],
    tags: ['卡片', '桌面端', '层次'],
    summary: '指针进入时卡片轻微抬起、阴影加深，暗示它可以打开。',
    why: '在只有指针的桌面端，抬升是最省语言的「可交互」提示；位移要小（2–4px）才不吵。',
    good: ['可点击的卡片网格', '商品、文章、模板列表'],
    bad: ['触屏（没有 hover 状态，只会造成粘滞感）', '表格行密集的数据界面'],
    params: [['时长', '220ms'], ['位移', '2–4px'], ['阴影', '随位移同步加深'], ['缓动', 'ease-out']],
    code:
`.card {
  transition: transform 220ms cubic-bezier(.2,.8,.2,1),
              box-shadow 220ms cubic-bezier(.2,.8,.2,1);
}
.card:hover { transform: translateY(-3px); box-shadow: var(--sh-2); }
@media (hover: none) { .card:hover { transform: none; } }`,
    demo: { engine: 'lift' }
  },
  {
    id: 'magnetic', name: '磁吸按钮', en: 'Magnetic Button', cat: 'feedback',
    ms: '跟随 0ms / 回弹 480ms', ease: 'spring', trigger: 'pointermove', curve: [.34, 1.3, .5, 1],
    tags: ['品牌感', '桌面端', '趣味'],
    summary: '按钮朝指针方向轻轻偏移，离开后弹回原位。',
    why: '它是「界面在注意你」的物理表达，但幅度必须小（≤12px），否则会像在做鬼畜。',
    good: ['着陆页主 CTA', '作品集、创意产品'],
    bad: ['表单提交、支付等需要绝对稳定的按钮', '触屏与键盘用户（要能完全关掉）'],
    params: [['跟随', '位移 = 指针偏移 × .18'], ['最大位移', '12px'], ['回弹', 'spring bounce .15'], ['触发', 'pointermove']],
    code:
`el.addEventListener('pointermove', (e) => {
  const r = el.getBoundingClientRect();
  const dx = (e.clientX - r.left - r.width / 2) * .18;
  const dy = (e.clientY - r.top - r.height / 2) * .18;
  el.style.transform = \`translate(\${dx}px, \${dy}px)\`;
});`,
    demo: { engine: 'magnetic' }
  },
  {
    id: 'toggle', name: '开关切换', en: 'Toggle Flip', cat: 'feedback',
    ms: '320ms', ease: 'spring', trigger: 'click', curve: [.34, 1.35, .5, 1],
    tags: ['控件', '状态', '弹簧'],
    summary: '滑块带一点过冲滑到另一侧，轨道颜色同时过渡。',
    why: '状态的切换值得一点点弹性：它让「刚刚发生了什么」更容易被记住。',
    good: ['设置项、偏好开关、收藏'],
    bad: ['表单里的必选项（不要用开关表达「同意条款」）'],
    params: [['时长', '320ms'], ['弹簧', 'bounce .18 / 过冲约 4%'], ['轨道', '颜色 200ms 过渡'], ['命中区', '≥ 44×44']],
    code:
`.switch { position: relative; transition: background 200ms ease; }
.switch .knob {
  transition: transform 320ms cubic-bezier(.34,1.35,.5,1);
}
.switch[aria-checked="true"] .knob { transform: translateX(22px); }`,
    demo: { engine: 'toggle' }
  },
  {
    id: 'toast', name: '提示条滑入', en: 'Toast Slide-in', cat: 'feedback',
    ms: '240ms 进 / 260ms 出', ease: 'ease-out', trigger: 'action result', curve: [.2, .9, .25, 1],
    tags: ['反馈', '确认', '撤销'],
    summary: '结果从底部滑入，停留几秒后自己退场，路径一致。',
    why: '进出走同一条路，用户才能预测下一次它从哪来；退场比入场略快，避免拖沓。',
    good: ['保存成功、已复制、可撤销的删除'],
    bad: ['需要用户做决定的错误（那要用对话或内联提示）', '一次弹三条以上'],
    params: [['入场', '240ms'], ['退场', '260ms（含淡出）'], ['停留', '3–5s'], ['位置', '底部居中、避开拇指']],
    code:
`/* 进出同一路径：从下往上进，也往下出 */
.toast { animation: toast-in 240ms cubic-bezier(.2,.9,.25,1) both; }
.toast[data-out] { animation: toast-out 260ms ease-in both; }`,
    demo: { engine: 'toast' }
  },
  {
    id: 'iconmorph', name: '图标变形', en: 'Icon Morph', cat: 'feedback',
    ms: '320ms', ease: 'ease-in-out', trigger: 'click', curve: [.65, 0, .35, 1],
    tags: ['导航', '菜单', '状态映射'],
    summary: '汉堡菜单的两条线转成叉，形状变化本身就是状态变化。',
    why: '不要用「淡出一个图标、淡入另一个」，那会丢掉形状连续性；同一条线转身，用户看得懂。',
    good: ['菜单开合、播放/暂停、展开/收起'],
    bad: ['两个形状毫无关系的图标（比如铃铛变齿轮）'],
    params: [['时长', '320ms'], ['缓动', 'ease-in-out'], ['属性', 'transform: rotate + translate'], ['延迟', '0']],
    code:
`.burger span:nth-child(1) { transition: transform 320ms ease-in-out; }
[aria-expanded="true"] .burger span:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}
[aria-expanded="true"] .burger span:nth-child(2) {
  transform: translateY(-6px) rotate(-45deg);
}`,
    demo: { engine: 'iconmorph' }
  },

  /* ---------------- 入场 ---------------- */
  {
    id: 'fadeup', name: '淡入上移', en: 'Fade Up', cat: 'entrance',
    ms: '420ms', ease: 'ease-out', trigger: 'on view', curve: [.22, .8, .2, 1],
    tags: ['通用', '最安全', '适度'],
    summary: '元素从下方 16–20px 处淡入到原位，最不容易出错的入场。',
    why: '位移小、透明度高、时间短，观众只觉得「它在了」，不会注意到动画。这就是好入场。',
    good: ['任何内容的首次出现', '卡片、段落、表单'],
    bad: ['首屏关键文案（会延迟可读时间）', '列表里每一项都来一次（会拖）'],
    params: [['时长', '380–450ms'], ['位移', '12–20px'], ['延迟', '每项 +40–60ms'], ['属性', 'transform + opacity']],
    code:
`.fade-up { opacity: 0; transform: translateY(16px); }
.fade-up[data-in] {
  opacity: 1; transform: none;
  transition: opacity 420ms ease-out, transform 420ms cubic-bezier(.22,.8,.2,1);
}`,
    demo: { engine: 'entr', mode: 'up' }
  },
  {
    id: 'stagger', name: '依次入场', en: 'Stagger', cat: 'entrance',
    ms: '每项 +55ms', ease: 'ease-out', trigger: 'on view', curve: [.22, .8, .2, 1],
    tags: ['列表', '节奏', '群体'],
    summary: '同一组元素间隔 40–70ms 依次出现，读成一件事而不是一堆。',
    why: '顺序感制造节奏，也告诉眼睛「这里有 N 个，从上往下数」。间隔超过 100ms 就显得拖。',
    good: ['导航项、标签、卡片网格', '初次进入的界面骨架'],
    bad: ['超过 12 项（会等太久）', '每次交互都重放（第二次就烦了）'],
    params: [['间隔', '40–70ms'], ['单项时长', '360ms'], ['总数上限', '约 12 项'], ['缓动', 'ease-out']],
    code:
`items.forEach((el, i) => {
  el.style.transitionDelay = \`\${i * 55}ms\`;
  el.dataset.in = '1';
});`,
    demo: { engine: 'stagger' }
  },
  {
    id: 'blurin', name: '模糊聚焦入场', en: 'Blur In', cat: 'entrance',
    ms: '520ms', ease: 'ease-out', trigger: 'on view', curve: [.2, .7, .25, 1],
    tags: ['材质', '层次', '焦点'],
    summary: '元素带着轻微模糊从远处「凝结」成形，像材质真正到达。',
    why: 'Apple 的做法：玻璃表面要「材质化」而不是单纯淡入——模糊、缩放、透明度一起变，才有实体感。',
    good: ['浮层、面板、工具栏的出现', '单个重点元素'],
    bad: ['大段文字（模糊期间无法阅读）', '性能吃紧的低端机'],
    params: [['时长', '480–560ms'], ['模糊', 'blur(8px) → 0'], ['缩放', '.985 → 1'], ['属性', 'filter + opacity + transform']],
    code:
`.material {
  opacity: 0; filter: blur(8px); transform: scale(.985);
  transition: opacity 520ms ease-out, filter 520ms ease-out,
              transform 520ms cubic-bezier(.2,.7,.25,1);
}`,
    demo: { engine: 'entr', mode: 'blur' }
  },
  {
    id: 'pop', name: '弹性弹出', en: 'Pop In', cat: 'entrance',
    ms: '360ms', ease: 'spring', trigger: 'on trigger', curve: [.34, 1.4, .5, 1],
    tags: ['弹簧', '轻量', '俏皮'],
    summary: '从 .9 放大到 1，带一点过冲，像被轻轻放到位。',
    why: '只有「手势带过动量」或「小控件」才配得上过冲；大面积面板弹出会显得轻浮。',
    good: ['气泡、角标、小卡片、表情反馈', '从一个点长出来的元素'],
    bad: ['整页或大模态（应改为无过冲）', '连续的误触反馈'],
    params: [['时长', '360ms'], ['起始缩放', '.9'], ['过冲', 'bounce .2'], ['transform-origin', '触发源']],
    code:
`.pop {
  animation: pop 360ms cubic-bezier(.34,1.4,.5,1) both;
  transform-origin: var(--origin, center);
}
@keyframes pop { from { opacity: 0; transform: scale(.9); } }`,
    demo: { engine: 'entr', mode: 'pop' }
  },
  {
    id: 'mask', name: '遮罩揭示', en: 'Mask Reveal', cat: 'entrance',
    ms: '640ms', ease: 'ease-in-out', trigger: 'on view', curve: [.6, 0, .2, 1],
    tags: ['编辑感', '图片', '标题'],
    summary: '用 clip-path 从一侧把内容「擦」出来，像翻页或拉开幕布。',
    why: '比淡入更有方向，适合需要一次「揭示」的时刻；用 clip-path 不会被内容长度影响。',
    good: ['大标题、首图、作品展示', '章节切换'],
    bad: ['表单与操作区（会拖慢操作）', '频繁重复的交互'],
    params: [['时长', '600–700ms'], ['方向', '自左 / 自下'], ['属性', 'clip-path: inset()'], ['缓动', 'ease-in-out']],
    code:
`.reveal-mask { clip-path: inset(0 100% 0 0); }
.reveal-mask[data-in] {
  clip-path: inset(0 0 0 0);
  transition: clip-path 640ms cubic-bezier(.6,0,.2,1);
}`,
    demo: { engine: 'mask' }
  },
  {
    id: 'typewriter', name: '文字解码', en: 'Decode Text', cat: 'entrance',
    ms: '每帧 2 字符', ease: 'steps', trigger: 'on view', curve: [.2, .8, .2, 1],
    tags: ['科技感', '加载', '标题'],
    summary: '文字从乱码逐步变成真实内容，信息量随帧递增。',
    why: '它把「正在读取」这个抽象过程画出来，比转圈更能安抚等待；但只在短标签上用。',
    good: ['终端风、数据产品、短标签'],
    bad: ['正文内容（不可读、也不可搜索）', '无障碍要求高的场景'],
    params: [['速度', '30–40ms/帧'], ['字符池', '字母数字与符号'], ['保护', '空格与标点不动'], ['duration', '≤ 1.2s']],
    code:
`const tick = setInterval(() => {
  out.textContent = text.split('').map((c, i) =>
    i < shown ? c : pool[(Math.random() * pool.length) | 0]
  ).join('');
  if (++shown > text.length) clearInterval(tick);
}, 34);`,
    demo: { engine: 'typewriter' }
  },
  {
    id: 'countup', name: '数字滚动', en: 'Count Up', cat: 'entrance',
    ms: '1200ms', ease: 'ease-out', trigger: 'on view', curve: [.16, .85, .25, 1],
    tags: ['数据', '仪表盘', '强调'],
    summary: '数字从 0 跑到目标值，用数字本身讲述「增长」。',
    why: '比静态数字多一层时间维度，让读者感知量级；但只用于一次性的关键指标。',
    good: ['仪表盘首屏指标', '年度回顾、结算页'],
    bad: ['实时刷新的列表（每帧都在抖）', '金额的最终确认值（要立刻可读）'],
    params: [['时长', '900–1400ms'], ['缓动', 'ease-out'], ['格式', '千分位 + 固定小数'], ['触发', '仅首次进入视口']],
    code:
`const t0 = performance.now();
const dur = 1200;
function frame(t) {
  const p = Math.min(1, (t - t0) / dur);
  const e = 1 - Math.pow(1 - p, 3);
  out.textContent = Math.round(target * e).toLocaleString();
  if (p < 1) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`,
    demo: { engine: 'countup' }
  },
  {
    id: 'choreo', name: '编排式入场', en: 'Choreographed Entrance', cat: 'entrance',
    ms: '900ms 总长', ease: 'ease-out', trigger: 'on view', curve: [.22, .8, .2, 1],
    tags: ['编排', '秩序', '主次'],
    summary: '背景先到、标题后到、辅助信息最后到——一组东西按角色排队出现。',
    why: '不是每个元素都该等间隔；按「先结构、再内容、最后细节」排序，读者会先看懂，再被细节填满。',
    good: ['首屏、空态、引导页', '一段时间里只发生一次的场景'],
    bad: ['每次操作都重放的组件', '本来就该立刻可读的数据'],
    params: [['顺序', '底 / 主体 / 文字 / 细节'], ['间隔', '60–110ms'], ['总长', '≤ 900ms'], ['缓动', '统一一套']],
    code:
`/* 一组元素共用一条时间轴，按角色排序 */
.bg     { transition-delay:   0ms; }
.subject{ transition-delay:  70ms; }
.title  { transition-delay: 150ms; }
.detail { transition-delay: 240ms; }`,
    demo: { engine: 'choreo' }
  },

  /* ---------------- 退场 ---------------- */
  {
    id: 'exitpair', name: '同路径退场', en: 'Same-path Exit', cat: 'exit',
    ms: '200ms', ease: 'ease-in', trigger: 'dismiss', curve: [.4, 0, .8, .4],
    tags: ['空间一致', '必做', '退场'],
    summary: '从哪进来就从哪出去；退场比入场快 20–30%。',
    why: '「从右边进来的面板，必须往右边消失」。路径不一致会让大脑重建一次空间关系，感觉错乱。',
    good: ['所有浮层、抽屉、提示', '页面级转场'],
    bad: ['用户主动「关闭」与「提交成功」用同一方向（两者语义不同）'],
    params: [['时长', '入场 × .75'], ['方向', '与入场一致'], ['属性', 'transform + opacity'], ['缓动', 'ease-in']],
    code:
`/* 入场自右下，退场也回右下 */
.panel[data-in] { transform: none; opacity: 1; }
.panel[data-out] {
  transform: translate(8px, 8px); opacity: 0;
  transition: transform 200ms ease-in, opacity 200ms ease-in;
}`,
    demo: { engine: 'exitpair' }
  },

  /* ---------------- 转场 / 导航 ---------------- */
  {
    id: 'tabs', name: '指示器滑动', en: 'Sliding Indicator', cat: 'nav',
    ms: '320ms', ease: 'spring', trigger: 'click', curve: [.3, 1.2, .45, 1],
    tags: ['标签页', '连续', '空间'],
    summary: '高亮块在标签之间滑动，而不是每个标签各自变色。',
    why: '滑动把「同一个选择器换了位置」讲清楚；各自变色则像两个独立状态，丢掉了连续性。',
    good: ['分段控件、标签页、侧栏导航'],
    bad: ['标签数量会动态变化且宽度不定（要重新测量）'],
    params: [['时长', '320ms'], ['参数', '位移 + 宽度一起动'], ['测量', 'getBoundingClientRect'], ['缓动', 'spring 或 ease-out']],
    code:
`const r = tab.getBoundingClientRect();
indicator.style.transform = \`translateX(\${r.left - base}px)\`;
indicator.style.width = \`\${r.width}px\`;`,
    demo: { engine: 'tabs' }
  },
  {
    id: 'accordion', name: '手风琴展开', en: 'Accordion (0fr → 1fr)', cat: 'nav',
    ms: '300ms', ease: 'ease-in-out', trigger: 'click', curve: [.5, 0, .2, 1],
    tags: ['列表', '高度自适应', '无 JS'],
    summary: '用 grid-template-rows: 0fr → 1fr 展开任意高度内容，无需测量。',
    why: 'height: auto 无法过渡，而 0fr→1fr 可以，且内容多长都对；这是展开/收起最稳的写法。',
    good: ['FAQ、设置分组、菜单展开'],
    bad: ['展开内容里有图片（加载完高度会跳）'],
    params: [['时长', '280–320ms'], ['属性', 'grid-template-rows'], ['内层', 'overflow: hidden'], ['缓动', 'ease-in-out']],
    code:
`.acc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms ease-in-out; }
.acc > div { overflow: hidden; }
.acc[data-open] { grid-template-rows: 1fr; }`,
    demo: { engine: 'accordion' }
  },
  {
    id: 'sheet', name: '底部面板拖拽', en: 'Draggable Sheet', cat: 'nav',
    ms: 'spring 0.8 / 0.3', ease: 'spring', trigger: 'drag', curve: [.32, 1.25, .5, 1],
    tags: ['手势', '弹簧', '可打断'],
    summary: '1:1 跟手，松手按动量决定展开还是收回，随时可以抓住。',
    why: 'Apple 的 sheet 值：damping 0.8、response 0.3。规则是——松手时的速度要交接给弹簧，而不是从 0 开始。',
    good: ['移动端详情、分享、筛选面板'],
    bad: ['桌面端的主导航（指针操作直接给菜单）'],
    params: [['跟手', 'translateY = 手指位移'], ['弹簧', 'damping .8 / response .3'], ['回弹', '橡皮筋，不硬停'], ['边界', '拖过 30% 或速度 > 500 px/s 收盘']],
    code:
`const dy = Math.max(0, e.clientY - startY);
sheet.style.transform = \`translateY(\${rubber(dy)}px)\`; // 跟手 + 阻尼
function release(v) {
  const to = (dy > h * .3 || v > 500) ? h : 0;
  spring(sheet, { y: to }, { velocity: v, bounce: .2, duration: .3 });
}`,
    demo: { engine: 'sheet' }
  },
  {
    id: 'shared', name: '共享元素转场', en: 'Shared Element', cat: 'nav',
    ms: '420ms', ease: 'ease-in-out', trigger: 'click', curve: [.4, 0, .2, 1],
    tags: ['FLIP', '连续性', '高级'],
    summary: '缩略图「长成」详情页的头图，用户始终知道自己在看同一个东西。',
    why: '这是转场里最强的一种连续性：横跨两个界面，位置和尺寸连续变化（FLIP 技术）。',
    good: ['列表 → 详情', '图片查看器、卡片展开'],
    bad: ['两个界面元素差异过大（会像变形怪）', '同时转场多个元素'],
    params: [['时长', '380–460ms'], ['技术', 'FLIP（先测首末位置再补间）'], ['属性', 'transform + border-radius'], ['缓动', 'ease-in-out']],
    code:
`// FLIP：先记录起点，切到终态，再补间回来
const first = thumb.getBoundingClientRect();
openDetail();
const last = hero.getBoundingClientRect();
hero.animate([
  { transform: \`translate(\${first.left - last.left}px, \${first.top - last.top}px)
                scale(\${first.width / last.width})\` },
  { transform: 'none' }
], { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)' });`,
    demo: { engine: 'shared' }
  },
  {
    id: 'pageview', name: '页面横移', en: 'Directional Push', cat: 'nav',
    ms: '320ms', ease: 'ease-in-out', trigger: 'navigate', curve: [.4, 0, .2, 1],
    tags: ['导航', '方向', '层级'],
    summary: '前进时新页自右进入、旧页左移；返回时方向完全对称。',
    why: '一层一层地推，用户才知道自己在层级里的哪一层；方向就是导航地图。',
    good: ['平级页面切换、步骤流、多屏表单'],
    bad: ['平级之间的随机跳转（方向会失去意义）'],
    params: [['时长', '300–340ms'], ['位移', '页宽的 12–20%'], ['旧页', '同步左移 + 轻微变暗'], ['缓动', 'ease-in-out']],
    code:
`.view { transition: transform 320ms ease-in-out, opacity 320ms ease-in-out; }
.view[data-state="out-left"] { transform: translateX(-16%); opacity: .6; }
.view[data-state="in-right"] { transform: translateX(100%); }`,
    demo: { engine: 'pageview' }
  },
  {
    id: 'popover', name: '锚点弹出', en: 'Anchored Popover', cat: 'nav',
    ms: '180ms', ease: 'ease-out', trigger: 'click', curve: [.2, .9, .3, 1],
    tags: ['菜单', '空间关系', '来源'],
    summary: '弹出层从触发它的那个按钮「长」出来，transform-origin 落在触发源。',
    why: '弹出物和触发者的空间关系必须一眼可见；从屏幕中心缩放会让用户找不到因果关系。',
    good: ['下拉菜单、气泡、颜色选择器'],
    bad: ['全屏模态（那应该从屏幕边缘或居中）'],
    params: [['时长', '160–200ms'], ['origin', '触发点'], ['位移', '4–6px'], ['关闭', '点击外部 / Esc，退场沿原路']],
    code:
`.menu {
  transform-origin: var(--ox, top left);
  animation: menu-in 180ms cubic-bezier(.2,.9,.3,1) both;
}
@keyframes menu-in { from { opacity: 0; transform: scale(.96) translateY(-4px); } }`,
    demo: { engine: 'popover' }
  },

  /* ---------------- 滚动 ---------------- */
  {
    id: 'reveal', name: '滚动显现', en: 'Scroll Reveal', cat: 'scroll',
    ms: '520ms', ease: 'ease-out', trigger: 'IntersectionObserver', curve: [.22, .8, .2, 1],
    tags: ['长页面', '节奏', '只一次'],
    summary: '元素进入视口才出现，且只播一次——这是长页面的呼吸。',
    why: '滚动本身就是时间轴；让内容随滚动抵达，比一次性全部堆出来更容易读。但绝不要每次滚回都重放。',
    good: ['营销长页的章节', '工作流步骤'],
    bad: ['首屏、需要被立刻读的内容', '表格与数据列表（滚动抖动）'],
    params: [['阈值', 'rootMargin: 0px 0px -12% 0px'], ['时长', '480–560ms'], ['只播一次', 'unobserve'], ['位移', '14–24px']],
    code:
`const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.dataset.in = '1';
    io.unobserve(e.target);   // 只播一次
  }
}, { rootMargin: '0px 0px -12% 0px' });`,
    demo: { engine: 'reveal' }
  },
  {
    id: 'parallax', name: '视差滚动', en: 'Parallax', cat: 'scroll',
    ms: '跟随滚动', ease: 'linear', trigger: 'scroll', curve: [0, 0, 1, 1],
    tags: ['深度', '氛围', '克制'],
    summary: '背景层比前景层移动得慢，制造纵深。',
    why: '视差是廉价而有效的深度暗示；但幅度一大就晕。控制在 6–14% 的位移差内。',
    good: ['首图、章节分隔、插画场景'],
    bad: ['正文阅读区（会晃）', '移动端大量视差（掉帧）'],
    params: [['幅度', '6–14% 位移差'], ['实现', 'transform: translate3d'], ['触发', '滚动位置 / rAF 节流'], ['减弱动效', '直接关闭']],
    code:
`addEventListener('scroll', () => {
  requestAnimationFrame(() => {
    const y = window.scrollY;
    bg.style.transform = \`translate3d(0, \${y * .12}px, 0)\`; // 只动 transform
  });
}, { passive: true });`,
    demo: { engine: 'parallax' }
  },
  {
    id: 'pin', name: '滚动钉住', en: 'Sticky Pin', cat: 'scroll',
    ms: '按滚动距离', ease: 'linear', trigger: 'scroll', curve: [0, 0, 1, 1],
    tags: ['叙事', '长页', '步骤'],
    summary: '一段内容在滚动时被钉住，内部随进度切换——滚动变成了时间轴。',
    why: '它把「纵向滚动」转成「横向叙事」，适合讲清一个有顺序的过程；代价是需要更长页面。',
    good: ['产品原理讲解、步骤演示、数据故事'],
    bad: ['移动端小屏（钉住会困住用户）', '无障碍要求高的关键内容'],
    params: [['实现', 'position: sticky + 进度映射'], ['钉住长度', '2–3 屏'], ['进度', '0→1 映射到内部切换']],
    code:
`.stage { height: 300vh; }
.stage-inner { position: sticky; top: 12vh; height: 76vh; }
/* progress = (scrollY - stageTop) / (stageHeight - viewport) */`,
    demo: { engine: 'pin' }
  },
  {
    id: 'progress', name: '阅读进度', en: 'Scroll Progress', cat: 'scroll',
    ms: '跟随滚动', ease: 'linear', trigger: 'scroll', curve: [0, 0, 1, 1],
    tags: ['定位', '导航', '低成本'],
    summary: '顶部一条 1–2px 的线，告诉用户「还有多少」。',
    why: '长内容的焦虑来自「不知道还有多长」；一根细线就能回答，而且几乎不占视觉预算。',
    good: ['长文、文档、教程'],
    bad: ['短页面（永远满格，没意义）'],
    params: [['高度', '1–2px'], ['属性', 'transform: scaleX（比 width 更省）'], ['计算', 'scrollY / (scrollHeight - innerHeight)']],
    code:
`const p = scrollY / (document.body.scrollHeight - innerHeight);
bar.style.transform = \`scaleX(\${Math.min(1, p)})\`;`,
    demo: { engine: 'progress' }
  },

  /* ---------------- 加载 ---------------- */
  {
    id: 'skeleton', name: '骨架屏', en: 'Skeleton Shimmer', cat: 'loading',
    ms: '1.6s 循环', ease: 'linear', trigger: 'pending', curve: [0, 0, 1, 1],
    tags: ['加载', '稳定布局', '感知速度'],
    summary: '用灰色块先占住版式，内容到了再替换，避免布局跳动。',
    why: '它同时解决两件事：占用布局（不跳）和提供形状预告（易读）。比转圈更有信息量。',
    good: ['列表、卡片网格、详情首屏'],
    bad: ['加载 < 200ms 的操作（会闪一下，更糟）', '形状不确定的内容'],
    params: [['循环', '1.4–1.8s'], ['高光', 'linear-gradient 平移'], ['形状', '与真实内容一致'], ['替代', '加载超过 3s 要换成进度说明']],
    code:
`.sk {
  background: linear-gradient(100deg,
    color-mix(in oklab, currentColor 8%, transparent) 30%,
    color-mix(in oklab, currentColor 16%, transparent) 50%,
    color-mix(in oklab, currentColor 8%, transparent) 70%);
  background-size: 300% 100%;
  animation: sk 1.6s linear infinite;
}
@keyframes sk { from { background-position: 150% 0; } to { background-position: -50% 0; } }`,
    demo: { engine: 'skeleton' }
  },
  {
    id: 'spinner', name: '环形加载', en: 'Stroke Spinner', cat: 'loading',
    ms: '1.1s 循环', ease: 'ease-in-out', trigger: 'pending', curve: [.4, 0, .2, 1],
    tags: ['加载', '小尺寸', '无进度'],
    summary: '一段圆弧绕着缺口转，同时长度伸缩，表示「在转，但不知道多久」。',
    why: '只有缩放/旋转的转圈会显得机械；路径长度也在变，才像在「用力」。',
    good: ['按钮内联、局部刷新、弹窗提交'],
    bad: ['整页加载（改用骨架屏）', '可预估时长的任务（用进度条）'],
    params: [['循环', '1–1.2s'], ['属性', 'stroke-dasharray + rotate'], ['尺寸', '16–20px 内联'], ['无障碍', 'role="status" + 文案']],
    code:
`svg .track { stroke-dasharray: 60 200; animation: dash 1.1s ease-in-out infinite, spin 1.1s linear infinite; }
@keyframes dash { 50% { stroke-dasharray: 120 200; } }`,
    demo: { engine: 'spinner' }
  },
  {
    id: 'bar', name: '不确定进度条', en: 'Indeterminate Bar', cat: 'loading',
    ms: '1.4s 循环', ease: 'ease-in-out', trigger: 'pending', curve: [.5, 0, .5, 1],
    tags: ['顶部', '批量操作', '轻量'],
    summary: '一段色块在轨道上来回扫，常用于页面级切换与批量任务。',
    why: '顶部一条线是最不打扰的「进行中」提示；它会自动被识别为系统级忙碌。',
    good: ['路由切换、批量导入、保存中'],
    bad: ['需要展示具体进度时（换成真实进度）', '同一屏多个同时跑'],
    params: [['循环', '1.2–1.5s'], ['长度', '轨道的 30–40%'], ['属性', 'transform: translateX'], ['位置', '顶部 2px']],
    code:
`.indet { overflow: hidden; height: 2px; }
.indet i { display: block; width: 36%; height: 100%; background: var(--accent);
  animation: indet 1.4s ease-in-out infinite; }
@keyframes indet { from { transform: translateX(-100%); } to { transform: translateX(320%); } }`,
    demo: { engine: 'bar' }
  },

  /* ---------------- 手势 ---------------- */
  {
    id: 'drag', name: '拖拽跟手', en: '1:1 Drag', cat: 'gesture',
    ms: '跟随指针', ease: '无（直接映射）', trigger: 'pointerdown', curve: [0, 0, 1, 1],
    tags: ['直接操控', '指针', '必须'],
    summary: '抓住的那一刻起，元素就贴在指针上，并且尊重你抓的位置。',
    why: '拖拽不是动画，是直接操控：任何插值都会让手感「滑」。用 Pointer Events + setPointerCapture。',
    good: ['滑块、画布、拖拽排序、面板'],
    bad: ['本可以一次点击完成的事（别让用户拖）'],
    params: [['映射', '位移 = 指针位移（1:1）'], ['捕获', 'setPointerCapture'], ['抓取点', '保留 grabOffset'], ['轴锁', '先判方向，再锁一个轴']],
    code:
`el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId);
  const r = el.getBoundingClientRect();
  const grab = { x: e.clientX - r.left, y: e.clientY - r.top };
  el.addEventListener('pointermove', (ev) => {
    el.style.transform =
      \`translate(\${ev.clientX - grab.x - r.left + startX}px, \${ev.clientY - grab.y - r.top + startY}px)\`;
  });
});`,
    demo: { engine: 'drag', mode: 'track' }
  },
  {
    id: 'rubber', name: '橡皮筋边界', en: 'Rubber Banding', cat: 'gesture',
    ms: '跟随指针', ease: '阻尼曲线', trigger: 'drag beyond edge', curve: [.2, .8, .3, 1],
    tags: ['边界', '手感', '软'],
    summary: '拖过边界时越来越难拖，松手弹回——而不是硬邦邦停住。',
    why: '硬停像卡死，连续阻尼像「还有反应，但确实到头了」。公式里位移越大、跟随越少。',
    good: ['滚动到顶/底、拖拽越界、轮播边界'],
    bad: ['不允许越界的严格输入（如数值输入框）'],
    params: [['公式', 'd·overshoot·c / (d + c·|overshoot|)'], ['常量', 'c ≈ .55'], ['回弹', '弹簧归零'], ['触觉', '贴边时轻微反馈']],
    code:
`function rubber(over, dim, c = .55) {
  return (over * dim * c) / (dim + c * Math.abs(over));
}
// over 越大，返回值相对越小 → 手感变「重」`,
    demo: { engine: 'drag', mode: 'rubber' }
  },
  {
    id: 'momentum', name: '动量预测', en: 'Momentum Projection', cat: 'gesture',
    ms: 'spring 0.4', ease: 'spring', trigger: 'drag release', curve: [.3, 1.15, .5, 1],
    tags: ['惯性', '投掷', '高级手感'],
    summary: '松手时不是停在原地，而是按速度预测停在哪，再吸到最近的目标。',
    why: '这是「甩一下」和「拖一下」的区别。用指数衰减公式预测终点，再做选择，最后把速度交给弹簧。',
    good: ['轮播、底部面板、卡片堆、可甩列表'],
    bad: ['精度优先的定位（如裁剪框）'],
    params: [['预测', 'v/1000 · d/(1−d)'], ['衰减率', '.998（稳）/ .99（脆）'], ['目标', '离预测终点最近的档位'], ['交接', '初速度 = 松手速度']],
    code:
`const project = (v, d = .998) => (v / 1000) * d / (1 - d);
const end = current + project(releaseVelocity);
const target = nearestSnapPoint(end);
animateSpringTo(target, { velocity: releaseVelocity });`,
    demo: { engine: 'drag', mode: 'momentum' }
  },
  {
    id: 'sortlist', name: '拖拽排序', en: 'Drag Reorder (FLIP)', cat: 'gesture',
    ms: '280ms', ease: 'spring', trigger: 'drag', curve: [.3, 1.1, .45, 1],
    tags: ['列表', 'FLIP', '手势'],
    summary: '拖起一项，其它项平滑让位；松手落到新位置。',
    why: '让位用 FLIP（先测位置、再补间），比重新渲染列表自然得多，也不会闪。',
    good: ['看板、播放列表、任务优先级'],
    bad: ['超长列表（虚拟滚动 + 拖拽很贵）', '移动端小屏的高密度表格'],
    params: [['让位', '280ms spring'], ['拖起', 'scale 1.02 + 阴影'], ['占位', '虚线框或半透明原位'], ['落位', '吸附到最近的槽']],
    code:
`// 变更前后各测一次位置，用差值补间
const before = [...items].map(el => el.getBoundingClientRect());
reorder();
[...items].forEach((el, i) => {
  const d = before[i].top - el.getBoundingClientRect().top;
  el.animate([{ transform: \`translateY(\${d}px)\` }, { transform: 'none' }],
    { duration: 280, easing: 'cubic-bezier(.3,1.1,.45,1)' });
});`,
    demo: { engine: 'sortlist' }
  },

  /* ============================================================
     第二批（24 条）：反馈 / 入场 / 导航 / 滚动 / 加载 / 手势
     ============================================================ */
  {
    id: 'tilt', name: '指针倾斜', en: 'Pointer Tilt', cat: 'feedback',
    ms: '90ms 跟随 / 420ms 回正', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'pointermove', curve: [.2, 1, .3, 1],
    tags: ['3D', '指针', '氛围'],
    summary: '卡片跟着指针轻微 3D 倾斜，像一张被拿起来的硬卡。',
    why: '人眼靠视差判断深度，倾斜 6–10° 就够；超过 12° 会让文字变糊。它适合「一次只出现几张」的展示位，列表里灌满会像网页 2008。',
    good: ['作品集卡片、商品图、引导页单个主视觉'],
    bad: ['表格行、长列表、需要长时间阅读的卡片'],
    params: [['X 轴', '±9deg'], ['Y 轴', '±11deg'], ['跟随', '90ms linear'], ['回正', '420ms · 缓出'], ['透视', 'perspective 700px']],
    code:
`card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5;
  const y = (e.clientY - r.top) / r.height - .5;
  card.style.transform =
    'perspective(700px) rotateX(' + (-y * 9) + 'deg) rotateY(' + (x * 11) + 'deg)';
});
card.addEventListener('pointerleave', () => {
  card.style.transition = 'transform 420ms cubic-bezier(.2,1,.3,1)';
  card.style.transform = 'none';
});
// 倾斜角度写死在小范围，别按速度放大`,
    demo: { engine: 'tilt' }
  },
  {
    id: 'hold', name: '长按确认', en: 'Hold to Confirm', cat: 'feedback',
    ms: '600ms', ease: '线性（进度必须线性）', trigger: 'pointerdown', curve: [0, 0, 1, 1],
    tags: ['防误触', '进度', '危险操作'],
    summary: '按住不放，进度条走满才执行；中途松手立刻取消。',
    why: '删除、清空这类不可逆操作，两次点击防不住手滑，长按把「意图」变成了持续 600ms 的动作。关键是进度必须线性，且松手立刻归零，否则用户不知道还剩多少。',
    good: ['删除账号、清空数据、结束直播'],
    bad: ['高频操作（每次都要等 600ms 会烦）', '移动端以外的密集表格操作'],
    params: [['时长', '600ms'], ['进度', '线性 scaleX'], ['取消', 'pointerup / pointerleave 立即归零'], ['反馈', '满了给一次确认态'], ['触觉', '走满时触发一次']],
    code:
`btn.addEventListener('pointerdown', (start) => {
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min(1, (now - t0) / 600);
    fill.style.transform = 'scaleX(' + p + ')';
    if (p < 1) requestAnimationFrame(tick);
    else commit();                     // 只有走满才动手
  })(t0);
});
btn.addEventListener('pointerup', cancel);      // 抬手就归零
btn.addEventListener('pointerleave', cancel);`,
    demo: { engine: 'hold' }
  },
  {
    id: 'glow', name: '边缘辉光', en: 'Edge Glow', cat: 'feedback',
    ms: '260ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'hover', curve: [.2, 1, .3, 1],
    tags: ['光', 'hover', '强调'],
    summary: '鼠标位置决定光从哪亮起，只亮一圈边，不亮整块面。',
    why: '整块发光会把文字糊掉，只给 1px 边框加光，既有反应又不干扰阅读。光斑位置跟随指针，比静态 glow 多一层「它在响应我」。',
    good: ['主按钮、卡片「可点」提示、暗色界面'],
    bad: ['亮色大面积的正文卡片', '同一屏超过三处（光会互相打架）'],
    params: [['光斑', 'radial-gradient 70px'], ['描边', 'padding-box 遮罩只留 1px'], ['时长', '260ms'], ['位置', '跟随 pointermove 写 --gx/--gy']],
    code:
`.glow { position: relative; }
.glow::before {
  content: ''; position: absolute; inset: -1px; border-radius: inherit;
  padding: 1px;                       /* 只留一圈 */
  background: radial-gradient(70px 70px at var(--gx) var(--gy), #ff6a45, transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  opacity: 0; transition: opacity 260ms cubic-bezier(.2,1,.3,1);
}
.glow:hover::before { opacity: 1; }`,
    demo: { engine: 'glow' }
  },
  {
    id: 'shake', name: '错误抖动', en: 'Error Shake', cat: 'feedback',
    ms: '340ms', ease: 'cubic-bezier(.36,.07,.19,.97)', trigger: 'submit fail', curve: [.36, .07, .19, .97],
    tags: ['表单', '错误', '位移'],
    summary: '校验失败时横向抖 4px，同时把错误文案顶出来。',
    why: '抖动是「不行」的通用语言，但只有 300ms 左右才像提示，久了像故障。幅度 2–4px 足够，配合就地文案，用户不用去别处找原因。',
    good: ['登录、验证码、金额输入'],
    bad: ['滚动类错误提示', '用户还没提交就抖（会像被骂）'],
    params: [['幅度', '2–4px'], ['次数', '2 次往返'], ['时长', '340ms'], ['同时', '错误文案淡入 + 边框变红'], ['输入后', '立即清除错误态']],
    code:
`.field.is-err { animation: shake .34s cubic-bezier(.36,.07,.19,.97); }
.field.is-err .input { border-color: #d33f1f; }
@keyframes shake {
  10%, 90% { transform: translateX(-2px); }
  30%, 70% { transform: translateX(3px); }
  50%      { transform: translateX(-4px); }
}
// 输入事件里要立刻移除 is-err，别让它一直红着`,
    demo: { engine: 'shake' }
  },
  {
    id: 'copyflash', name: '复制反馈', en: 'Copy Flash', cat: 'feedback',
    ms: '140ms 进入 / 900ms 进度', ease: 'linear', trigger: 'click', curve: [0, 0, 1, 1],
    tags: ['复制', '微交互', '确认'],
    summary: '按下复制，按钮原地换成「已复制」，底下走一条细进度表示冷却。',
    why: '复制是「无痕迹的成功」：不反馈用户会怀疑，弹 toast 又太重。原地替换最轻，进度条顺便告诉用户多久能再点一次。',
    good: ['代码块、邀请链接、分享按钮'],
    bad: ['需要用户看到内容的场景（要弹预览而不是只换字）'],
    params: [['替换', '140ms 淡入'], ['停留', '1.2–1.6s'], ['冷却', '900ms 线性 progress'], ['无障碍', 'aria-live 播报「已复制」']],
    code:
`btn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(code);
  btn.classList.add('is-done');           // CSS 内部换文案 + 走进度
  setTimeout(() => btn.classList.remove('is-done'), 1400);
});
// 文案替换用 DOM 里两个叠着的层，别改 innerHTML——会打断 transition`,
    demo: { engine: 'copyflash' }
  },
  {
    id: 'slidein', name: '侧滑入场', en: 'Slide In', cat: 'entrance',
    ms: '420ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'mount', curve: [.2, 1, .3, 1],
    tags: ['入场', '方向', '空间一致'],
    summary: '从它「该来自」的那一侧滑进来，只动 28px。',
    why: '方向是信息：右侧面板从右进、下一页从右进、返回从左进。位移量要小（20–32px），大了就像弹窗在飞。',
    good: ['侧栏、抽屉、下一步/上一步'],
    bad: ['同时出现五个都会变的列表项（改 stagger）'],
    params: [['位移', '28px'], ['时长', '420ms'], ['缓动', 'cubic-bezier(.2,1,.3,1)'], ['方向', '进出的路径必须一致']],
    code:
`.slide { opacity: 0; transform: translateX(28px); }
.slide[data-in] {
  opacity: 1; transform: none;
  transition: opacity 300ms cubic-bezier(.2,1,.3,1),
              transform 420ms cubic-bezier(.2,1,.3,1);
}
/* 出场走同一条路径，只是反过来 */`,
    demo: { engine: 'slide' }
  },
  {
    id: 'scalein', name: '缩放入场', en: 'Scale In', cat: 'entrance',
    ms: '380ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'mount', curve: [.2, 1, .3, 1],
    tags: ['入场', '缩放', '克制'],
    summary: '从 .94 缩到 1，别从 0 —— 从 0 放大永远像廉价弹窗。',
    why: 'scale(0) 会让元素「从虚无中生」，中间帧全是糊的；.94→1 只是在原本大小上收一下，读起来是「落位」而不是「爆出来」。',
    good: ['卡片、图片、弹窗内容区'],
    bad: ['全屏页面容器（会露出后面的底）'],
    params: [['起始', 'scale(.94)'], ['时长', '380ms'], ['原点', 'transform-origin 对准触发点'], ['透明度', '同步 0 → 1']],
    code:
`.pop { opacity: 0; transform: scale(.94); }
.pop[data-in] {
  opacity: 1; transform: none;
  transition: opacity 260ms cubic-bezier(.2,1,.3,1),
              transform 380ms cubic-bezier(.2,1,.3,1);
}
/* 弹窗要把 transform-origin 设到触发按钮那一角 */`,
    demo: { engine: 'scale' }
  },
  {
    id: 'rotatein', name: '旋转入场', en: 'Rotate In', cat: 'entrance',
    ms: '420ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'mount', curve: [.2, 1, .3, 1],
    tags: ['入场', '旋转', '个性'],
    summary: '从 -6° 回正，带一点「放歪了再摆正」的手感。',
    why: '小角度回正是最便宜的性格：既有动感又不至于让人晕。角度超过 10° 就会显得不稳重，正文卡片尤其别用。',
    good: ['贴纸式卡片、图片、品牌向组件'],
    bad: ['表单、表格、需要精确对齐的内容'],
    params: [['角度', '-6deg'], ['位移', '10px'], ['时长', '420ms'], ['原点', '中心']],
    code:
`.rot { opacity: 0; transform: rotate(-6deg) translateY(10px); }
.rot[data-in] {
  opacity: 1; transform: none;
  transition: opacity 260ms ease-out, transform 420ms cubic-bezier(.2,1,.3,1);
}`,
    demo: { engine: 'rotat' }
  },
  {
    id: 'splittext', name: '逐字入场', en: 'Split Text', cat: 'entrance',
    ms: '每字 26ms 间隔', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'mount / inView', curve: [.2, 1, .3, 1],
    tags: ['文字', '逐字', '标题'],
    summary: '标题一个字一个字浮上来，像被念出来。',
    why: '逐字让「读」的动作跟动画同步，适合一句话的主标题。整段正文千万别做——每字 26ms，20 个字就是半秒，读到第三行动画还没完。',
    good: ['首屏大标题、一句 slogan'],
    bad: ['正文段落、会被 SEO 抓取的正文（拆分后仍要保留可读文本）'],
    params: [['间隔', '20–30ms'], ['单字时长', '420ms'], ['总量', '整句 ≤ 700ms'], ['无障碍', 'aria-label 给完整句子']],
    code:
`const chars = [...title.textContent];
title.innerHTML = chars.map(c => '<span>' + (c === ' ' ? '&nbsp;' : c) + '</span>').join('');
title.querySelectorAll('span').forEach((s, i) => {
  s.style.transitionDelay = (i * 26) + 'ms';
  s.dataset.in = '1';
});
// 超过 24 个字就改成逐词，而不是逐字`,
    demo: { engine: 'splittext' }
  },
  {
    id: 'curtain', name: '幕帘揭示', en: 'Curtain Reveal', cat: 'entrance',
    ms: '620ms', ease: 'cubic-bezier(.65,0,.35,1)', trigger: 'inView', curve: [.65, 0, .35, 1],
    tags: ['遮罩', '揭示', '图片'],
    summary: '一块遮罩从上往下让开，露出底下的画面。',
    why: '遮罩揭示只改一个 transform，比给图片做 clip-path 动画便宜得多，也比淡入更有「揭幕」的仪式感。',
    good: ['图片块、封面、章节开篇'],
    bad: ['需要立刻读的内容（遮罩期间文字看不见）'],
    params: [['方向', 'scaleY 从上到下'], ['时长', '620ms'], ['缓动', 'cubic-bezier(.65,0,.35,1)'], ['起点', 'transform-origin: top center']],
    code:
`.curtain::before {
  content: ''; position: absolute; inset: 0; z-index: 2;
  background: #eae5d8; transform-origin: top center;
  transition: transform 620ms cubic-bezier(.65,0,.35,1);
}
.curtain[data-in]::before { transform: scaleY(0); }
/* 遮罩用不透明纯色，别用半透明，否则看到叠影 */`,
    demo: { engine: 'curtain' }
  },
  {
    id: 'stepper', name: '步骤条', en: 'Stepper', cat: 'nav',
    ms: '240ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'step change', curve: [.2, 1, .3, 1],
    tags: ['流程', '进度', '导航'],
    summary: '当前步骤实心、走过的打勾、后面的空心。',
    why: '步骤条不是装饰，它回答「我走到哪了、还有几步」。状态必须三档分得清（已完成 / 当前 / 未开始），只靠颜色深浅会看不清。',
    good: ['下单、开户、引导流程'],
    bad: ['线性不重要或能跳步的任务（这时它就是噪音）'],
    params: [['状态', '已完 / 当前 / 未开始'], ['过渡', '240ms'], ['形状', '圆点 + 数字'], ['长度', '3–5 步，多了改成分段进度']],
    code:
`steps.forEach((s, i) => {
  s.classList.toggle('is-done', i < now);
  s.classList.toggle('is-now', i === now);
});
// 已完成：打勾 + 强调色描边；当前：实心；未开始：空心灰`,
    demo: { engine: 'stepper' }
  },
  {
    id: 'flipcard', name: '卡片翻转', en: 'Flip Card', cat: 'nav',
    ms: '560ms', ease: 'cubic-bezier(.4,0,.2,1)', trigger: 'click', curve: [.4, 0, .2, 1],
    tags: ['3D', '翻转', '详情'],
    summary: '点一下，卡片绕 Y 轴翻到背面，内容是同一件事的另一面。',
    why: '翻转的语义是「同一张卡的另一面」，不是「切到另一个页面」。所以正反面必须是同一对象的信息（正面标题、背面参数）。',
    good: ['单词卡、商品参数、卡片式问答'],
    bad: ['正经的表单或表格', '触屏上会误触的长列表'],
    params: [['角度', '180deg'], ['时长', '560ms'], ['backface', 'hidden 两面都要'], ['透视', 'perspective 900px']],
    code:
`.flip { perspective: 900px; }
.flip-in {
  transform-style: preserve-3d;
  transition: transform 560ms cubic-bezier(.4,0,.2,1);
}
.flip.is-back .flip-in { transform: rotateY(180deg); }
.face { backface-visibility: hidden; }
.back { transform: rotateY(180deg); }`,
    demo: { engine: 'flip' }
  },
  {
    id: 'slideover', name: '侧滑面板', en: 'Slide-over', cat: 'nav',
    ms: '380ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'click', curve: [.2, 1, .3, 1],
    tags: ['面板', '抽屉', '遮罩'],
    summary: '面板从右侧推进 24px 后停住，遮罩同步淡入。',
    why: '侧滑面板保留上下文（背后的页面还在），比跳页轻。关键是遮罩和面板要同时动、同时停，任一慢半拍都会显得散。',
    good: ['详情预览、筛选、设置项'],
    bad: ['需要专注填写的长表单（用整页或弹窗）'],
    params: [['位移', '24px'], ['时长', '380ms'], ['遮罩', 'rgba(8,7,5,.42) 同步淡入'], ['关闭', 'Esc、点遮罩、按钮三条路']],
    code:
`.panel {
  transform: translateX(24px); opacity: 0;
  transition: transform 380ms cubic-bezier(.2,1,.3,1), opacity 300ms ease-out;
}
.wrap.is-open .panel { transform: none; opacity: 1; }
.wrap.is-open .scrim { opacity: 1; }
/* 焦点要移进面板，关闭后还给触发按钮 */`,
    demo: { engine: 'panel' }
  },
  {
    id: 'dropdown', name: '下拉菜单', en: 'Dropdown Menu', cat: 'nav',
    ms: '200ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'click', curve: [.2, 1, .3, 1],
    tags: ['菜单', '原点', '缩放'],
    summary: '菜单从按钮那一角长出来，缩放 + 位移一起用。',
    why: '「从哪来」决定用户能不能一眼找到它。origin 设成触发按钮所在的角，再叠 4px 位移，视线不用跳。',
    good: ['更多操作、账号菜单、筛选'],
    bad: ['移动端底部（用 action sheet 更顺手）'],
    params: [['原点', 'transform-origin 对应按钮角'], ['起始', 'scale(.96) translateY(-4px)'], ['时长', '200ms'], ['关闭', '点外部 + Esc']],
    code:
`.menu {
  transform-origin: top left;
  transform: scale(.96) translateY(-4px); opacity: 0;
  transition: transform 200ms cubic-bezier(.2,1,.3,1), opacity 160ms ease-out;
}
.menu.is-open { transform: none; opacity: 1; }
/* 屏幕右侧的菜单要改成 origin: top right */`,
    demo: { engine: 'menu' }
  },
  {
    id: 'cmdbar', name: '命令栏', en: 'Command Palette', cat: 'nav',
    ms: '180ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: '⌘K', curve: [.2, 1, .3, 1],
    tags: ['搜索', '键盘', '快捷'],
    summary: '一个输入框接管全站操作，选中项跟着上下键走。',
    why: '对熟手来说，命令栏比任何导航都快：不用找、不用点、键盘直接到。它也是「高频界面不加动画」的典型——只在打开时淡一下，选中项移动不超过 120ms。',
    good: ['开发者工具、编辑器、信息密度高的产品'],
    bad: ['只有三五个页面的小站（导航已经够快）'],
    params: [['打开', '⌘K / Ctrl+K'], ['选中', '↑↓ 移动，120ms 高亮'], ['关闭', 'Esc，焦点还给原处'], ['首项', '默认选中第一条']],
    code:
`window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open(); }
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowDown') move(1);
  if (e.key === 'ArrowUp') move(-1);
});
// 高亮用背景色切换，别做位移动画——高频界面越安静越好`,
    demo: { engine: 'cmdbar' }
  },
  {
    id: 'hscroll', name: '横向滚动', en: 'Horizontal Scroll', cat: 'scroll',
    ms: '700ms 惯性', ease: 'cubic-bezier(.2,0,0,1)', trigger: 'wheel / drag', curve: [.2, 0, 0, 1],
    tags: ['横向', '轨道', '轮播'],
    summary: '竖直滚轮映射成横向位移，卡片像轨道一样滑过去。',
    why: '横向轨道能在一屏里放更多「同级」内容，但要处理好三件事：把 deltaY 映射成 x、到头时把滚动权还给页面、键盘左右键也能走。',
    good: ['作品集、横向时间线、图库'],
    bad: ['移动端长列表（本来就能横滑，别再加）'],
    params: [['映射', 'x += deltaY · 0.8'], ['惯性', '700ms 缓出'], ['到头', '停止 preventDefault 把滚动还给页面'], ['键盘', '← → 各移一张']],
    code:
`stage.addEventListener('wheel', (e) => {
  const max = track.scrollWidth - stage.clientWidth;
  if ((x <= 0 && e.deltaY < 0) || (x >= max && e.deltaY > 0)) return; // 到头就放手
  e.preventDefault();
  x = Math.max(0, Math.min(max, x + e.deltaY * .8));
  track.style.transform = 'translate3d(' + -x + 'px,0,0)';
}, { passive: false });`,
    demo: { engine: 'hscroll' }
  },
  {
    id: 'texttrack', name: '滚动文字', en: 'Scroll Text Reveal', cat: 'scroll',
    ms: '跟随滚动', ease: '线性', trigger: 'scroll progress', curve: [0, 0, 1, 1],
    tags: ['文字', '进度', '阅读'],
    summary: '句子里的词逐个亮起，亮到哪读到哪。',
    why: '它把「滚动进度」变成「阅读进度」，适合短句引导，不适合正文——正文滚动时要能自由回看。',
    good: ['章节开篇一句、产品宣言、故事页'],
    bad: ['正文段落、需要 skimming 的内容'],
    params: [['进度', '0 → 1 映射到词序'], ['未读', 'opacity .18'], ['已读', 'opacity 1'], ['提示', '滚动容器内才触发']],
    code:
`const words = text.split(' ').map(w => '<span>' + w + '</span>').join(' ');
// 滚动时算进度，一次性写好 opacity
const k = Math.round(progress * words.length);
spans.forEach((s, i) => { s.style.opacity = i < k ? 1 : .18; });`,
    demo: { engine: 'texttrack' }
  },
  {
    id: 'stackcards', name: '叠卡滚动', en: 'Stacked Cards', cat: 'scroll',
    ms: '380ms', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'scroll', curve: [.2, 1, .3, 1],
    tags: ['层叠', '滚动', '章节'],
    summary: '每滚一屏换一张卡，旧的缩到 94% 后退，新的顶上来。',
    why: '叠卡把长页面切成「一屏一件事」，比平铺更聚焦。代价是横向信息被切碎，所以只适合一步一步讲的内容。',
    good: ['功能导览、故事化落地页、步骤介绍'],
    bad: ['需要对比的内容、需要同时看到多项的数据页'],
    params: [['位移', '每层 14px'], ['缩放', '每退后一层 ×.96'], ['时长', '380ms'], ['索引', 'z-index 随层递减']],
    code:
`cards.forEach((c, i) => {
  const d = i - top;
  c.style.transform = 'translateY(' + d * 14 + 'px) scale(' + (1 - Math.max(0, d) * .04) + ')';
  c.style.opacity = d < 0 || d > 2 ? 0 : 1;
  c.style.zIndex = 20 - i;
});`,
    demo: { engine: 'stack' }
  },
  {
    id: 'zoomin', name: '滚动缩放', en: 'Scroll Zoom', cat: 'scroll',
    ms: '跟随滚动', ease: '线性', trigger: 'scroll', curve: [0, 0, 1, 1],
    tags: ['缩放', '图片', '氛围'],
    summary: '边滚边放大，画面像被推进去，同时压暗一点。',
    why: '缩放 + 压暗是最省成本的「镜头推进」，适合图片章节。幅度要小（1 → 1.35），并且在动画层只改 transform，不要改 background-size。',
    good: ['封面大图、章节转场、故事页'],
    bad: ['文字为主的页面（放大会让字发虚）'],
    params: [['缩放', '1 → 1.35'], ['亮度', '1 → .75'], ['层', 'transform + filter，别动 background-size'], ['边界', '到顶到底都停住']],
    code:
`const img = el.querySelector('.img');
onScroll(() => {
  const p = clamp01((scrollY - top) / height);
  img.style.transform = 'scale(' + (1 + p * .35) + ')';
  img.style.filter = 'brightness(' + (1 - p * .25) + ')';
});`,
    demo: { engine: 'zoomin' }
  },
  {
    id: 'marquee', name: '跑马灯', en: 'Marquee', cat: 'loading',
    ms: '14s 一轮', ease: 'linear', trigger: 'always', curve: [0, 0, 1, 1],
    tags: ['循环', '文字', '氛围'],
    summary: '一排字无休止地横走，内容复制两份首尾相接。',
    why: '跑马灯只适合「不需要读完」的内容：品牌词、状态播报。真需要读的字横着走会让人烦，而且 14s 一轮意味着要等很久才能看全。',
    good: ['品牌标语、公告条、装饰性文字'],
    bad: ['重要通知、价格、需要对比的信息'],
    params: [['周期', '12–18s'], ['内容', '复制两份，translateX(-50%) 无缝'], ['暂停', 'hover / focus 时停'], ['弱动效', 'reduced-motion 下静止']],
    code:
`@keyframes marquee { to { transform: translateX(-50%); } }
.track {
  display: flex; width: max-content;
  animation: marquee 14s linear infinite;
}
.track:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .track { animation: none; } }`,
    demo: { engine: 'marquee' }
  },
  {
    id: 'dotloader', name: '三点加载', en: 'Dot Loader', cat: 'loading',
    ms: '900ms 循环', ease: 'ease-in-out', trigger: 'loading', curve: [.42, 0, .58, 1],
    tags: ['加载', '小', '循环'],
    summary: '三个点依次跳动，每个错开 120ms。',
    why: '小尺寸场景里，三个点比转圈更好读：能看出「在等」，也没有转圈的机械感。关键在错峰，三个同相位就变成了整体闪烁。',
    good: ['按钮内加载、消息「正在输入」、行内等待'],
    bad: ['超过 2 秒的等待（该上骨架屏或进度）'],
    params: [['周期', '900ms'], ['错峰', '120ms'], ['位移', '4px'], ['透明度', '.3 → 1']],
    code:
`@keyframes dot { 35% { opacity: 1; transform: translateY(-4px); } }
.dot { animation: dot 900ms ease-in-out infinite; opacity: .3; }
.dot:nth-child(2) { animation-delay: 120ms; }
.dot:nth-child(3) { animation-delay: 240ms; }`,
    demo: { engine: 'dots' }
  },
  {
    id: 'ringprog', name: '环形进度', en: 'Ring Progress', cat: 'loading',
    ms: '1200ms', ease: '线性', trigger: 'task', curve: [0, 0, 1, 1],
    tags: ['进度', '百分比', '确定'],
    summary: '描边从满到 0 走完一圈，中间数字跟着涨。',
    why: '只有「能估出进度」时才配环形进度，否则应该用不确定态。描边走 stroke-dashoffset，比 clip-path 或 canvas 都便宜，还能被 CSS 变量驱动。',
    good: ['上传、导出、安装这类有总量的任务'],
    bad: ['不知道要多久的请求（用不确定进度条）'],
    params: [['周长', '2πr'], ['公式', 'offset = C × (1 − p)'], ['数字', '同步四舍五入'], ['起点', 'rotate(-90deg) 从 12 点开始']],
    code:
`const C = 2 * Math.PI * r;
ring.style.strokeDasharray = C;
ring.style.strokeDashoffset = C * (1 - progress);
label.textContent = Math.round(progress * 100) + '%';
// 起点对齐 12 点：svg { transform: rotate(-90deg) }`,
    demo: { engine: 'ringprog' }
  },
  {
    id: 'swipe', name: '卡片滑动', en: 'Swipe Card', cat: 'gesture',
    ms: '跟随指针 / 420ms 飞出', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'pointerdown', curve: [.2, 1, .3, 1],
    tags: ['手势', '滑动', '判据'],
    summary: '拖动跟手，松手看位移和速度：够了就飞走，不够就弹回。',
    why: '滑动的判据不能只看位移——手指快速一甩但只移动 50px 时，用户认为自己是「甩掉」的。位移 40% 或速度 500px/s，两条任一满足即可。',
    good: ['卡片流、通知清除、图片切换'],
    bad: ['内容很长需要阅读的卡片（划走了会生气）'],
    params: [['判据', '位移 > 40% 或 v > 500px/s'], ['飞出', '420ms + 轻微旋转'], ['回弹', '弹簧归零'], ['捕获', 'setPointerCapture']],
    code:
`const far = Math.abs(dx) > w * .4 || Math.abs(v) > 500;
card.style.transition = 'transform 420ms cubic-bezier(.2,1,.3,1), opacity 420ms';
card.style.transform = far
  ? 'translate(' + Math.sign(dx || v) * w + 'px,' + dy + 'px) rotate(' + Math.sign(dx) * 22 + 'deg)'
  : 'none';`,
    demo: { engine: 'swipe' }
  },
  {
    id: 'pullrefresh', name: '下拉刷新', en: 'Pull to Refresh', cat: 'gesture',
    ms: '跟随指针 / 260ms 回位', ease: 'cubic-bezier(.2,1,.3,1)', trigger: 'pull', curve: [.2, 1, .3, 1],
    tags: ['手势', '刷新', '阻尼'],
    summary: '下拉时头部渐渐撑开，过阈值松手才真正刷新。',
    why: '下拉距离要带阻尼（乘 .5），否则一拉就飞。阈值要能被看见：头部高度走到 48px 才算数，用户不用猜。',
    good: ['信息流、消息列表、移动端首页'],
    bad: ['桌面端（滚轮本来就没有「拉到顶再用力」的手感）'],
    params: [['阻尼', '位移 × .5'], ['阈值', '48px'], ['刷新态', '头部停 52px 转圈'], ['回位', '260ms']],
    code:
`const pulled = Math.min(72, (e.clientY - startY) * .5);
head.style.height = pulled + 'px';
// 松手
if (pulled > 48) refresh().finally(() => { head.style.height = '0px'; });
else head.style.height = '0px';`,
    demo: { engine: 'pull' }
  }
];
