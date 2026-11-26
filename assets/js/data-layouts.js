/* MOTION ATLAS — 布局数据
   每条 = 一种页面级排布范式：线框图预览（wf.variant）+ 网格规则 + 代码。 */
window.ATLAS = window.ATLAS || {};

ATLAS.layouts = [
  {
    id: 'bento', name: '便当网格', en: 'Bento Grid', wf: { variant: 'bento' },
    tags: ['首页', '功能总览', '强结构'],
    summary: '大小不一的格子拼成一张完整的板，主次由单元格大小说话。',
    why: '一屏之内同时做到「信息密度」和「视觉秩序」：大格子是主张，小格子是说明。它也是最适合响应式的结构——每格都能独立重排。',
    use: ['产品首页的功能区', '仪表盘概览', '个人主页的混合内容'],
    avoid: ['内容长度差异极大的长文', '需要严格对齐阅读的表格数据'],
    params: [['列数', '12 栏，常用 3–4 格一行'], ['间距', '12–20px，统一'], ['格型', '1×1 / 2×1 / 1×2 / 2×2'], ['断点', '3 格 → 2 格 → 1 格']],
    grid: '.bento { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 180px; gap: 14px; }\n.bento .wide { grid-column: span 2; }\n.bento .tall { grid-row: span 2; }',
    code: `.bento {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 14px;
}
.bento__hero { grid-column: span 6; grid-row: span 2; }
.bento__item { grid-column: span 3; }
@media (max-width: 860px) {
  .bento__hero { grid-column: 1 / -1; }
  .bento__item { grid-column: span 6; }
}`,
    good: ['主次分明', '移动端好重排', '能塞不同密度的内容'],
    bad: ['格子太碎会变成马赛克', '每格都要有真实内容，否则空洞']
  },
  {
    id: 'split', name: '左右分栏首屏', en: 'Split Hero', wf: { variant: 'split' },
    tags: ['着陆页', '主张', '图配文'],
    summary: '左边一句话加一个按钮，右边一张真实界面图，视线一横就知道这是什么。',
    why: '首屏只回答两个问题：这是干什么的、我下一步点哪。左右分栏各自承担一个，比居中大标题更有效率。',
    use: ['产品着陆页首屏', '功能介绍的单页', '下载/注册页'],
    avoid: ['需要展示大量并列功能时', '右图无法提供真实产品画面时（替身图会掉档次）'],
    params: [['比例', '1.05fr : 1fr，右侧可溢出'], ['垂直对齐', 'items-start，避免标题被图拉高'], ['文案宽度', '≤ 46ch'], ['CTA', '一个主按钮 + 一个文字链']],
    grid: '.hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: clamp(24px, 4vw, 56px); align-items: start; }',
    code: `.hero {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: clamp(24px, 4vw, 56px);
  align-items: start;
}
@media (max-width: 880px) {
  .hero { grid-template-columns: 1fr; }
  .hero__visual { order: -1; }
}`,
    good: ['首屏信息量正好', '转化路径清晰', '右侧可放真实截图'],
    bad: ['容易千篇一律', '右侧图需要真的好看']
  },
  {
    id: 'editorial', name: '单栏长文', en: 'Editorial Column', wf: { variant: 'editorial' },
    tags: ['阅读', '66ch', '舒适'],
    summary: '正文限制在 60–72 字符宽，左右留白承担「安静」。',
    why: '阅读宽度决定眼睛回扫的成本。超过 75 字符，换行时容易丢行；过窄则节奏碎裂。这是排版里最不该创新的地方。',
    use: ['文档、博客、公告、条款'],
    avoid: ['需要横向比较的表格页', '以操作为主的界面'],
    params: [['正文宽度', '62–72ch'], ['行高', '1.7–1.8'], ['段间距', '1em（约 16–18px）'], ['标题宽度', '可放宽到 1.4 倍正文']],
    grid: '.prose { max-width: 66ch; margin-inline: auto; }',
    code: `.prose {
  max-width: 66ch;
  margin-inline: auto;
  font-size: 16.5px;
  line-height: 1.75;
}
.prose > * + * { margin-top: 1em; }
.prose h2 { max-width: 78%; letter-spacing: -.02em; }`,
    good: ['读起来最省力', '实现成本最低', '在手机上本来就该这样'],
    bad: ['容易显得单调', '需要插图/边注来打破节奏']
  },
  {
    id: 'sidebar', name: '侧栏 + 内容', en: 'Sidebar Shell', wf: { variant: 'sidebar' },
    tags: ['应用', '导航', '常驻'],
    summary: '左侧常驻导航，右侧内容独立滚动；导航宽度固定，内容自适应。',
    why: '适合层级多、需要来回切换的工具型产品。侧栏让「我还能去哪」始终可见，代价是占掉 200–260px 的横向空间。',
    use: ['后台、文档站、设置中心', '多模块工具'],
    avoid: ['手机窄屏（改为抽屉）', '只有两三个页面的站点'],
    params: [['侧栏宽', '220–260px'], ['内容', 'max-width + 居中，别拉满'], ['滚动', '两栏各自滚动'], ['窄屏', '< 900px 收成抽屉 + 顶栏按钮']],
    grid: '.shell { display: grid; grid-template-columns: 244px minmax(0, 1fr); }',
    code: `.shell {
  display: grid;
  grid-template-columns: 244px minmax(0, 1fr);
  min-height: 100dvh;
}
.shell__side { position: sticky; top: 0; height: 100dvh; overflow: auto; }
@media (max-width: 900px) {
  .shell { grid-template-columns: 1fr; }
  .shell__side { position: fixed; inset: 0 auto 0 0; transform: translateX(-100%); }
}`,
    good: ['导航层级清晰', '切换成本低', '适合重复使用'],
    bad: ['窄屏必须改造', '容易塞进过多菜单']
  },
  {
    id: 'sticky', name: '粘性栏 + 锚点', en: 'Sticky Rail', wf: { variant: 'sticky' },
    tags: ['文档', '长页', '定位'],
    summary: '顶部一条细导航，或者右侧栏跟着滚动高亮当前章节。',
    why: '长页最怕迷失。锚点栏回答「我在哪一节、还有什么」，且不占正文宽度。',
    use: ['规范文档、功能讲解长页、风格展示页'],
    avoid: ['只有两节的短页', '章节标题语义不清晰的页面'],
    params: [['偏移', 'scroll-margin-top = 顶栏 + 16px'], ['高亮', 'IntersectionObserver 取最近的章节'], ['位置', '≥ 900px 用右侧栏，窄屏用顶部横条']],
    grid: '.doc { display: grid; grid-template-columns: minmax(0,1fr) 240px; }',
    code: `.doc { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 48px; }
.doc__rail { position: sticky; top: calc(var(--bar) + 22px); align-self: start; }
.doc h2 { scroll-margin-top: calc(var(--bar) + 20px); }`,
    good: ['长内容可导航', '不打断阅读', '实现简单'],
    bad: ['锚点太多会变成目录墙', '滚动联动要处理节流']
  },
  {
    id: 'masterdetail', name: '列表 / 详情', en: 'Master–Detail', wf: { variant: 'masterdetail' },
    tags: ['邮件', '消息', '双栏'],
    summary: '左边一列可扫的列表，右边是选中项的详情，选中不跳页。',
    why: '把「浏览」和「阅读」放进同一屏：一次点击就能换上下文，返回成本等于 0。这是收件箱类产品几十年没换过的答案。',
    use: ['邮件、工单、消息、设置项', '有明确「条目 → 内容」关系的数据'],
    avoid: ['详情很长需要全屏专注时', '手机竖屏（改为两级页面）'],
    params: [['比例', '320–380px : 剩余'], ['选中态', '左侧高亮 + 右侧淡入 160ms'], ['空态', '右侧显示「选一个」的引导'], ['窄屏', '退化为两级导航']],
    grid: '.md { display: grid; grid-template-columns: 340px minmax(0,1fr); }',
    code: `.md { display: grid; grid-template-columns: 340px minmax(0, 1fr); height: 100dvh; }
.md__list { overflow: auto; border-right: 1px solid var(--line); }
.md__pane { overflow: auto; }
.md__item[aria-selected="true"] { background: var(--panel-2); }`,
    good: ['切换上下文零成本', '信息密度高', '键盘友好'],
    bad: ['窄屏需要退化', '左右都要滚动区域时略挤']
  },
  {
    id: 'grid3', name: '响应式卡片网格', en: 'Card Grid', wf: { variant: 'grid3' },
    tags: ['目录', '列表', '最常用'],
    summary: '1 → 2 → 3 列随宽度变化，卡片等高，只在必要处断行。',
    why: '它是最不容易做坏的列表形态：格子自行伸缩，卡片各自承担名称、简介、标签。关键是断点要少而果断。',
    use: ['模板/资源目录、文章列表、商品'],
    avoid: ['卡片内容高度差异巨大（会留大量空白）', '需要逐行比较数值时'],
    params: [['断点', '620px → 2 列，900px → 3 列'], ['间距', '12–16px'], ['卡片', '等高，内部 flex 撑满'], ['悬停', '2–3px 抬升']],
    grid: '.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }',
    code: `.grid {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
}
.card { display: flex; flex-direction: column; }
.card__body { flex: 1; }  /* 等高时底部标签才对齐 */`,
    good: ['自动适配', '实现最短', '扩展容易'],
    bad: ['末行不满会留白', '自动填充有时列数跳变突然']
  },
  {
    id: 'asym', name: '错位非对称', en: 'Asymmetric Offset', wf: { variant: 'asym' },
    tags: ['编辑感', '作品集', '高级'],
    summary: '元素刻意不对齐，靠大小与留白的对比建立秩序。',
    why: '对称是安全，错位是观点。用错位的前提是有一套隐形网格（比如 12 栏），否则只是乱。',
    use: ['作品集、品牌页、专题文章', '图片与文字混排的展示'],
    avoid: ['数据表格、表单、后台界面', '内容需要被快速扫读的页面'],
    params: [['网格', '仍用 12 栏，但允许跨栏错行'], ['间距节奏', '大小交替，避免均匀'], ['对齐点', '至少保留一条公共基线']],
    grid: '.asym { display: grid; grid-template-columns: repeat(12, 1fr); }',
    code: `.asym { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14px; }
.asym__a { grid-column: 1 / span 5; grid-row: 1 / span 3; }
.asym__b { grid-column: 6 / span 7; grid-row: 1 / span 2; }
.asym__c { grid-column: 6 / span 4; grid-row: 3 / span 2; }`,
    good: ['强记忆点', '适合展示型内容', '有设计感'],
    bad: ['很难维护一致性', '对内容顺序敏感', '移动端必须重新设计']
  },
  {
    id: 'overlap', name: '通栏首图叠层', en: 'Full-bleed Overlap', wf: { variant: 'overlap' },
    tags: ['文章', '首图', '层次'],
    summary: '通栏图片上压一张内容卡片，卡片跨过图片底边，形成「浮起来」的层次。',
    why: '叠层是最省力的深度暗示：一个负 margin 就能让两层发生关系，而不是两张图上下叠放。',
    use: ['文章详情、活动页、产品故事'],
    avoid: ['图片会变化且无从控制的场景', '需要严格栅格的系统页面'],
    params: [['叠入深度', '图片高度的 10–18%'], ['卡片', '白底 + 阴影 + 圆角'], ['最大宽', 'min(680px, 100%)'], ['图片', '固定比例 + object-fit: cover']],
    grid: '.cover img { aspect-ratio: 16/7; object-fit: cover; } .cover__card { margin: -8% auto 0; }',
    code: `.cover__img { width: 100%; aspect-ratio: 16 / 7; object-fit: cover; display: block; }
.cover__card {
  position: relative;
  width: min(680px, calc(100% - 32px));
  margin: -8% auto 0;
  background: var(--panel);
  border-radius: 18px;
  box-shadow: 0 24px 60px -32px rgba(0,0,0,.5);
}`,
    good: ['视觉冲击强', '层级清楚', '实现便宜'],
    bad: ['图片质量差就全垮', '窄屏叠入要减小']
  },
  {
    id: 'magazine', name: '杂志式二维排版', en: 'Magazine Spread', wf: { variant: 'magazine' },
    tags: ['专题', '二维', '编辑'],
    summary: '标题、导语、图片、边注在同一张网格上同时出现，像翻开的杂志跨页。',
    why: '它假设读者会「扫」而不是「读」：一眼能抓到主图和标题，细读再进正文。信息层级靠字号和位置，而不是堆板块。',
    use: ['专题报道、年度总结、人物专访'],
    avoid: ['移动端（必须降级为单栏）', '高频更新的列表页'],
    params: [['网格', '左右两栏 + 导语跨栏'], ['字号差', '标题与正文至少 2.4 倍'], ['首字下沉', '可选，仅长文'], ['移动端', '单栏，主图置顶']],
    grid: '.mag { display: grid; grid-template-columns: 1.6fr 1fr; grid-template-rows: 1fr .7fr; }',
    code: `.mag {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  grid-template-rows: minmax(0, 1fr) minmax(0, .7fr);
  gap: 20px;
}
.mag__lead { grid-row: 1 / span 2; }  /* 主图纵跨两行 */
@media (max-width: 760px) { .mag { grid-template-columns: 1fr; } }`,
    good: ['层次丰富', '适合一次性的深度内容', '能容纳边注'],
    bad: ['响应式工作量大', '模板化后容易僵']
  },
  {
    id: 'dashboard', name: '仪表盘 12 栏', en: 'Dashboard Grid', wf: { variant: 'dashboard' },
    tags: ['数据', '后台', '密度'],
    summary: '顶部一排指标，下面主图 + 副图 + 列表，全部挂在同一条 12 栏网格上。',
    why: '数据页的秩序来自「同一套栏线」。指标用 4 格、主图 8 格、侧栏 4 格，所有卡片对齐到同一条边，密度再高也不乱。',
    use: ['运营后台、监控、分析页'],
    avoid: ['内容少的页面（会显得空）', '手机（改为单列堆叠）'],
    params: [['栏数', '12'], ['指标卡', '每张 3 栏'], ['主图', '8 栏 / 高 280px'], ['间距', '16px，统一']],
    grid: '.dash { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }',
    code: `.dash { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }
.kpi  { grid-column: span 3; }
.main { grid-column: span 8; }
.side { grid-column: span 4; }
@media (max-width: 1024px) {
  .kpi { grid-column: span 6; }
  .main, .side { grid-column: span 12; }
}`,
    good: ['可容纳高密度信息', '对齐感强', '模块可插拔'],
    bad: ['容易滑向「全是卡片」', '需要真实数据才不空洞']
  },
  {
    id: 'focus', name: '聚焦居中', en: 'Centered Focus', wf: { variant: 'focus' },
    tags: ['登录', '空态', '单一任务'],
    summary: '一屏只有一件事：一句标题、一个表单、一个按钮。',
    why: '当用户只有一条路可走时，把其它东西全部拿掉就是最好的设计。留白不是浪费，是把注意力集中起来。',
    use: ['登录注册、验证、空状态、成功页', '引导流程的单步'],
    avoid: ['需要对比与选择的页面', '桌面端大屏（居中区块会显得孤立）'],
    params: [['内容宽', '360–420px'], ['垂直', '视口居中但上偏 8vh 更舒服'], ['层级', '标题 / 说明 / 表单 / 次操作'], ['背景', '极简，不放装饰']],
    grid: '.focus { display: grid; place-items: center; min-height: 100dvh; }',
    code: `.focus {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 24px;
}
.focus__box { width: min(400px, 100%); display: flex; flex-direction: column; gap: 18px; }`,
    good: ['转化路径最短', '情绪干净', '实现极简'],
    bad: ['信息密度低', '大屏上容易显得空']
  },

  /* ============================================================
     第二批（10 种）：工作台 / 分屏 / 瀑布流 / 时间线 / 登录 / 信息流
     落地页 / 看板 / 设置 / 通栏故事
     ============================================================ */
  {
    id: 'tri', name: '三栏工作台', en: 'Three-pane Workbench', wf: { variant: 'tri' },
    tags: ['三栏', '工具', '高密度'],
    summary: '导航 / 主工作区 / 属性面板，三栏同时在线，谁都不跳页。',
    why: '专业工具的核心不是页面而是「工作台」：左边找东西，中间操作，右边调参数。三栏的难点是宽度分配——中间必须能自适应，两侧给固定区间，否则窗口一缩中间就被挤死。',
    use: ['编辑器、设计工具、邮件客户端、监控台'],
    avoid: ['阅读型内容', '窗口经常小于 1100px 的场景'],
    params: [['左栏', '200–260px 固定'], ['主区', 'minmax(0, 1fr)'], ['右栏', '260–320px 固定'], ['折叠', '≤1100px 右栏变抽屉'], ['分隔', '1px 线 + 可拖动']],
    grid: '.work { display: grid; grid-template-columns: 224px minmax(0, 1fr) 288px; }',
    code: `.work {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr) 288px;
  height: 100dvh;
}
.work__main { min-width: 0; }     /* 关键：不加就会撑破 */
@media (max-width: 1100px) {
  .work { grid-template-columns: 200px minmax(0, 1fr); }
  .work__aside { display: none; }  /* 改成抽屉 */
}`,
    good: ['不用来回跳页', '上下文始终在', '适合键盘流'],
    bad: ['窄屏很挤', '信息过载，需要很强的视觉层级']
  },
  {
    id: 'splitscroll', name: '分屏滚动', en: 'Split Scroll', wf: { variant: 'splitscroll' },
    tags: ['分屏', '滚动', '叙事'],
    summary: '左边钉住不动，右边一屏一屏换内容。',
    why: '把「解释」和「证据」分开：左栏始终是那句结论，右栏不断给出例子。实现上左边 position: sticky，右边正常滚动，两边高度别写死。',
    use: ['产品说明页、案例展示、对比介绍'],
    avoid: ['移动端（拆成上下堆叠）', '两边都需要滚动的长内容'],
    params: [['左栏', 'sticky top: 0; height: 100dvh'], ['右栏', '每屏 min-height: 100dvh'], ['断点', '≤860px 变单栏'], ['锚点', '右侧每屏一个 id']],
    grid: '.split { display: grid; grid-template-columns: 1fr 1fr; }',
    code: `.split { display: grid; grid-template-columns: 1fr 1fr; }
.split__pin { position: sticky; top: 0; height: 100dvh; }
.split__flow > section { min-height: 100dvh; }
@media (max-width: 860px) {
  .split { grid-template-columns: 1fr; }
  .split__pin { position: static; height: auto; }
}`,
    good: ['结论始终可见', '叙事有节奏', '滚动即切换'],
    bad: ['移动端要重做', '左栏内容少时显得空']
  },
  {
    id: 'masonry', name: '瀑布流', en: 'Masonry', wf: { variant: 'masonry' },
    tags: ['图片', '不等高', '内容流'],
    summary: '不等高的卡片按列排下去，高度差本身就是节奏。',
    why: '瀑布流靠「高度不一」制造浏览欲，但它对内容有要求：图片为主、标题短。文本为主的卡片进瀑布流会读得很累，因为视线没有固定落点。',
    use: ['图片站、灵感墙、商品流'],
    avoid: ['需要按时间顺序读的内容', '正文卡片为主的产品'],
    params: [['列数', '2 / 3 / 4 随宽度'], ['间距', '12–16px'], ['实现', 'columns 或 grid dense'], ['图片', '固定 ratio + object-fit']],
    grid: '.masonry { columns: 3 260px; column-gap: 14px; }',
    code: `.masonry { columns: 3 260px; column-gap: 14px; }
.masonry > * { break-inside: avoid; margin-bottom: 14px; }
/* 或者用 grid：grid-auto-rows + grid-auto-flow: dense */
.masonry--grid {
  display: grid; gap: 14px; grid-auto-flow: dense;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}`,
    good: ['视觉节奏好', '一屏能看到更多', '天然适合图片'],
    bad: ['阅读顺序不明确', '底部参差，需要收尾处理']
  },
  {
    id: 'timeline', name: '时间线', en: 'Timeline', wf: { variant: 'timeline' },
    tags: ['时间', '历程', '线性'],
    summary: '一条竖线串起事件，时间在左，内容在右。',
    why: '时间线的价值在于「顺序 + 间隔」：既有先后，也能看出隔了多久。所以时间戳要和条目严格对齐，别做成只有圆点的装饰。',
    use: ['更新日志、项目历程、审批流'],
    avoid: ['无序的内容集合', '条目非常多的日志（改用表格）'],
    params: [['轴线', '1px 线，圆点 5–7px'], ['间距', '24–32px'], ['时间列', '120px 定宽右对齐'], ['对齐', '圆点与首行文字基线对齐']],
    grid: '.tl { display: grid; grid-template-columns: 120px 1fr; gap: 24px; }',
    code: `.tl { position: relative; padding-left: 26px; }
.tl::before {
  content: ''; position: absolute; left: 5px; top: 6px; bottom: 6px;
  width: 1px; background: var(--line);
}
.tl__dot { position: absolute; left: -21px; top: 6px; width: 7px; height: 7px; border-radius: 50%; }`,
    good: ['顺序一眼可读', '适合讲变化', '结构简单'],
    bad: ['内容一多就长', '间隔本身没有信息时显得形式主义']
  },
  {
    id: 'auth', name: '登录分屏', en: 'Auth Split', wf: { variant: 'auth' },
    tags: ['表单', '分屏', '品牌'],
    summary: '左边品牌画面，右边一个窄表单，宽度不超过 380px。',
    why: '登录页只需要两件事：让人放心，让人少想。表单区越窄越好填（380px 以内），左边的画面负责情绪。手机上把画面收成顶部一条，别整块删掉。',
    use: ['登录、注册、找回密码'],
    avoid: ['内部工具（直接一栏更省事）'],
    params: [['表单宽', '≤380px'], ['左图', '50% 宽，纯装饰'], ['移动端', '顶部 180px 图 + 表单'], ['错误', '就地提示，不跳页']],
    grid: '.auth { display: grid; grid-template-columns: 1.1fr 1fr; }',
    code: `.auth { display: grid; grid-template-columns: 1.1fr 1fr; min-height: 100dvh; }
.auth__form { width: min(380px, 100%); margin: auto; display: grid; gap: 14px; }
@media (max-width: 780px) {
  .auth { grid-template-columns: 1fr; }
  .auth__art { height: 180px; }
}`,
    good: ['情绪与任务分离', '表单专注', '品牌感强'],
    bad: ['左图没有信息价值时就是浪费', '实现两套布局']
  },
  {
    id: 'feed', name: '信息流', en: 'Infinite Feed', wf: { variant: 'feed' },
    tags: ['列表', '无限', '卡片'],
    summary: '一条一条往下接，卡片宽度锁定，节奏靠首项突出。',
    why: '信息流的敌人是「每张卡长得一样」。要么第一条明显更大，要么每隔几条插一个不同形态（话题、广告、推荐人）。同时列表容器要定宽，否则宽屏上一行字会拉得太长。',
    use: ['社交、新闻、通知中心'],
    avoid: ['需要精确对比的数据', '条目少于 10 条的列表'],
    params: [['宽度', '≤680px 居中'], ['首项', '放大 1.2–1.4 倍'], ['加载', '骨架屏 + 触底提前 600px'], ['记忆', '返回时恢复滚动位置']],
    grid: '.feed { width: min(680px, 100%); margin-inline: auto; }',
    code: `.feed { width: min(680px, 100%); margin-inline: auto; display: grid; gap: 14px; }
.feed > :first-child { /* 首项加重 */ }
/* 触底加载：提前 600px 触发，别等到底再转圈 */
new IntersectionObserver(cb, { rootMargin: '600px' }).observe(sentinel);`,
    good: ['连续消费', '实现简单', '适合移动端'],
    bad: ['容易无限刷', '内容同质化就没人看下去了']
  },
  {
    id: 'landing', name: '落地页', en: 'Landing', wf: { variant: 'landing' },
    tags: ['首屏', '转化', '叙事'],
    summary: '一个通栏首屏说清是什么，紧接着三块证据，然后一个主按钮。',
    why: '落地页不是官网首页，它只有一件事：让第一次来的人相信并行动。所以首屏只讲一句主张，下面立刻给证据（截图、数字、客户），别把导航做成一整排。',
    use: ['产品发布、活动报名、投放页'],
    avoid: ['老用户的主入口（他们要的是功能不是说服）'],
    params: [['首屏', '100dvh，一句主张 + 一个主按钮'], ['证据', '3 块，每块一个事实'], ['CTA', '同屏最多两个'], ['导航', '≤5 项，或只有 logo']],
    grid: '.lp { display: grid; gap: 64px; }',
    code: `.lp__hero { min-height: 100dvh; display: grid; place-items: center; text-align: center; }
.lp__proof { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
@media (max-width: 760px) { .lp__proof { grid-template-columns: 1fr; } }`,
    good: ['目标单一', '转化路径短', '适合 A/B 测试'],
    bad: ['信息密度低', '容易被当成广告']
  },
  {
    id: 'kanban', name: '看板', en: 'Kanban Board', wf: { variant: 'kanban' },
    tags: ['列', '拖拽', '状态'],
    summary: '一行横排的状态列，卡片在列之间移动。',
    why: '看板把「状态」变成「位置」，所以列的宽度必须一致、卡片高度可以不同但拖拽时要有占位虚影。列数超过 6 个就该横向滚动，而不是压缩列宽。',
    use: ['任务管理、招聘流程、内容排期'],
    avoid: ['状态简单到只有两三种', '条目上千（需要筛选和搜索）'],
    params: [['列宽', '260–300px 固定'], ['列数', '≤6，多了横滚'], ['拖拽', '占位虚影 + 自动滚动'], ['卡片', '标题两行截断']],
    grid: '.kb { display: grid; grid-auto-flow: column; grid-auto-columns: 280px; }',
    code: `.kb { display: grid; grid-auto-flow: column; grid-auto-columns: 280px; gap: 14px; overflow-x: auto; }
.kb__col { display: flex; flex-direction: column; gap: 10px; min-height: 200px; }
.kb__card { cursor: grab; }
.kb__card[data-dragging] { opacity: .5; }`,
    good: ['状态可视化', '拖拽即操作', '团队共识强'],
    bad: ['卡片多了要缩略', '移动端体验差']
  },
  {
    id: 'settings', name: '设置页', en: 'Settings', wf: { variant: 'settings' },
    tags: ['表单', '导航', '分组'],
    summary: '左边分组导航，右边一组一组的开关与输入。',
    why: '设置页的失败几乎都是「找不到」：分组要按用户的语言起名（不要按代码模块），每组内一行一个设置，说明写在标题下面而不是 tooltip 里。',
    use: ['账号、通知、权限、集成'],
    avoid: ['设置项少于 8 个（直接一页铺开）'],
    params: [['左导航', '200px，5–8 组'], ['行高', '56–64px'], ['说明', '副标题一行，不超过 60 字'], ['保存', '立即生效或底部固定条']],
    grid: '.set { display: grid; grid-template-columns: 200px minmax(0, 1fr); }',
    code: `.set { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 32px; }
.set__row { display: flex; align-items: center; justify-content: space-between;
  gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--line); }
.set__row p { font-size: 13px; color: var(--muted); max-width: 60ch; }`,
    good: ['结构清晰', '易于扩展', '说明就地'],
    bad: ['项目多了导航会很长', '移动端要改成折叠']
  },
  {
    id: 'fullbleed', name: '通栏故事', en: 'Full-bleed Story', wf: { variant: 'fullbleed' },
    tags: ['大图', '沉浸', '叙事'],
    summary: '整屏一张图，文字压在图上，滚到下一屏换图。',
    why: '通栏大图是最贵的说明方式：一屏只说一件事。它的风险是可读性——文字必须压在画面最暗或最平的区域，并加一层 0.25 的压暗遮罩。',
    use: ['品牌故事、发布会、年度回顾'],
    avoid: ['工具型产品主界面', '需要对比多个信息的内容'],
    params: [['高度', '100dvh 或 88dvh'], ['遮罩', 'rgba(0,0,0,.24) 保证对比'], ['文字宽', '≤34ch'], ['性能', '图片 loading=lazy + 尺寸占位']],
    grid: '.story { display: grid; }',
    code: `.story__slide { position: relative; min-height: 100dvh; display: grid; place-items: center; }
.story__slide::after {
  content: ''; position: absolute; inset: 0;
  background: rgba(0, 0, 0, .24);
}
.story__slide > * { position: relative; z-index: 1; max-width: 34ch; }`,
    good: ['沉浸感最强', '注意力集中', '适合移动端'],
    bad: ['信息量极低', '图片加载成本高']
  }
];
