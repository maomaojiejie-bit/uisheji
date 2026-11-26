/* ============================================================
   背景与氛围 · ATLAS.bgs
   每个条目 = 一套「可复制的纯 CSS 背景」，只动 transform，
   不重绘、不 canvas、不 WebGL。
   demo.bg 对应 backgrounds.css 里的 [data-bg="..."]
   ============================================================ */
window.ATLAS = window.ATLAS || {};

ATLAS.bgCats = [
  { id: 'all', label: '全部' },
  { id: 'light', label: '明底' },
  { id: 'dark', label: '暗底' },
  { id: 'texture', label: '纹理' },
  { id: 'beam', label: '光束' }
];

ATLAS.bgs = [
  {
    id: 'mesh', name: '渐变网格', en: 'Gradient Mesh',
    cat: 'light', tags: ['暖纸', '三色池', '漂移'],
    summary: '三团柔和的径向色光在暖纸底上慢慢漂，像摄影棚里的柔光箱。',
    why: '比一整片线性渐变「有空间」，因为它给了三个不同方向、不同速度的光源；文字压在中间那块相对平静的区域就够。',
    params: [['底色', '#fbf7f1'], ['色池', '3 个径向渐变'], ['周期', '18 / 22 / 26s'], ['模糊', '渐隐到 transparent，不花钱']],
    demo: { bg: 'mesh', label: '三色池漂移' },
    good: ['落地页首屏、订阅块、定价页头图', '想让纯色底「不那么空」但又不想放照片'],
    bad: ['正文长文背景（色块会抢阅读）', '表格/后台主区（眼睛容易累）'],
    code: `.mesh {
  position: relative; overflow: hidden;
  background: #fbf7f1;
}
.mesh::before, .mesh::after, .mesh > i {
  content: ""; position: absolute; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(251,146,60,.55), transparent);
  animation: drift-a 18s ease-in-out infinite;
}
@keyframes drift-a {
  0%, 100% { transform: translate3d(0,0,0) scale(1); }
  50%      { transform: translate3d(18%,12%,0) scale(1.15); }
}`
  },
  {
    id: 'aurora', name: '极光带', en: 'Aurora Bands',
    cat: 'dark', tags: ['深空', '斜带', '摇摆'],
    summary: '三条倾斜的光带在深空底上缓慢倾斜、拉伸，像极光。',
    why: '极光的说服力来自「不对称」：三层的角度、速度、透明度都不一样，一旦三个参数对齐，就会变成三条平行条纹。',
    params: [['底色', '#06121a'], ['光带', '3 条，-12° / -20° / -8°'], ['周期', '20 / 26 / 30s'], ['底部', '渐隐遮罩压住杂乱']],
    demo: { bg: 'aurora', label: '三层光带' },
    good: ['夜晚主题、开发者工具、AI 产品首屏', '需要「贵」但不想放视频的地方'],
    bad: ['浅色主题页面（会变成脏绿）', '上面压小字号正文（对比度不可控）'],
    code: `.aurora {
  position: relative; overflow: hidden; background: #06121a;
}
.aurora > i {
  position: absolute; left: -20%; width: 140%; height: 38%;
  background: radial-gradient(50% 50% at 50% 50%,
    rgba(52,211,153,.8), rgba(52,211,153,.2) 55%, transparent);
  animation: band-a 20s ease-in-out infinite;
}
@keyframes band-a {
  0%, 100% { transform: translate3d(-8%,0,0) rotate(-12deg) scaleY(1); }
  50%      { transform: translate3d(10%,4%,0) rotate(-6deg) scaleY(1.25); }
}
.aurora::after { /* 底部渐隐，别让光带切边 */
  content: ""; position: absolute; inset-x: 0; bottom: 0; height: 42%;
  background: linear-gradient(to top, #06121a, transparent);
}`
  },
  {
    id: 'dots', name: '点阵聚光', en: 'Dot Grid Spotlight',
    cat: 'beam', tags: ['点阵', '遮罩挖洞', '聚光'],
    summary: '一盏青色聚光灯划过深色点阵，亮到哪格，哪格的点才「亮起来」。',
    why: '做法不是给每个点单独上色，而是一层点阵 + 一层「只有点位置透明」的遮罩 + 底下移动的光：一次 transform，整片点阵跟着亮。',
    params: [['底色', '#0b1120'], ['点距', '22px'], ['光斑', '60% × 80% 椭圆'], ['周期', '16s 四点路径']],
    demo: { bg: 'dots', label: '光斑扫过点阵' },
    good: ['开发者工具、代码产品、暗色首屏', '想让「网格感」动起来但不想画 canvas'],
    bad: ['浅色底（遮罩逻辑要重写）', '密度高于 16px 时（移动端会摩尔纹）'],
    code: `.dots { position: relative; overflow: hidden; background: #0b1120; }
.dots::before {  /* 基础点阵 */
  content: ""; position: absolute; inset: 0;
  background-image: radial-gradient(circle, #1e293b 1.5px, transparent 1.9px);
  background-size: 22px 22px;
}
.dots > i {      /* 移动光斑 */
  position: absolute; width: 60%; height: 80%;
  background: radial-gradient(closest-side, #5eead4, rgba(45,212,191,.45) 50%, transparent);
  animation: spot 16s ease-in-out infinite;
}
.dots::after {   /* 只在点位置挖洞的遮罩板 */
  content: ""; position: absolute; inset: 0; background: #0b1120;
  mask-image: radial-gradient(circle, transparent 1.6px, #000 2.2px);
  mask-size: 22px 22px;
}
@keyframes spot {
  0%   { transform: translate3d(-20%,-15%,0); }
  50%  { transform: translate3d(40%,45%,0); }
  100% { transform: translate3d(-20%,-15%,0); }
}`
  },
  {
    id: 'grain', name: '颗粒光池', en: 'Grain & Light',
    cat: 'texture', tags: ['噪点', '日光', '手作感'],
    summary: '一块会呼吸的日光从角落扫过，上面压一层抖动的噪点，像印在纸上。',
    why: '噪点不是「加个颗粒」，是给数字界面找回印刷品的质感；关键是抖动用 steps()，不能用 smooth —— 平滑的噪点会像脏。',
    params: [['底色', '#d6ccbc'], ['噪点', 'SVG feTurbulence .9'], ['抖动', 'steps(4) 0.8s'], ['光池', '14s 往返']],
    demo: { bg: 'grain', label: '日光 + 噪点' },
    good: ['编辑体、手作 / 陶瓷 / 咖啡品牌、通讯订阅', '照片不够好但想要质感的首屏'],
    bad: ['数据密集型界面', '暗色主题（噪点会变成沙尘）'],
    code: `.grain {
  position: relative; overflow: hidden; background: #d6ccbc;
}
.grain > i {      /* 移动日光 */
  position: absolute; width: 80%; height: 120%;
  background: radial-gradient(closest-side, #fffcf5, rgba(255,244,224,.55) 45%, transparent);
  animation: light 14s ease-in-out infinite;
}
.grain::after {   /* 噪点：内联 SVG，不是图片请求 */
  content: ""; position: absolute; inset: -10%; opacity: .35;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  animation: grain-jitter .8s steps(4) infinite;
}`
  },
  {
    id: 'conic', name: '锥形光束', en: 'Conic Beam',
    cat: 'beam', tags: ['旋转', '扫描', '舞台光'],
    summary: '一道锥形渐变绕中心缓慢旋转，像舞台顶灯扫过地面。',
    why: 'conic-gradient 天生有「方向感」，慢慢转就形成扫光；一定要用径向遮罩把外圈压暗，否则四个角会露出生硬的直边。',
    params: [['底色', '#0a0a0f'], ['锥角', 'from 0deg，三色'], ['周期', '24s 线性'], ['遮罩', 'radial 渐隐 70%']],
    demo: { bg: 'conic', label: '扫光旋转' },
    good: ['发布倒计时、活动页、SaaS 暗色首屏', '需要比 aurora 更「工业」一点的光'],
    bad: ['白底页面', '移动端低端芯片（大面积旋转要测帧）'],
    code: `.beam {
  position: relative; overflow: hidden; background: #0a0a0f;
}
.beam > i {
  position: absolute; inset: -40%;
  background: conic-gradient(from 0deg,
    transparent 0deg, rgba(129,140,248,.5) 40deg,
    transparent 90deg, rgba(236,72,153,.35) 160deg,
    transparent 240deg, rgba(56,189,248,.4) 300deg, transparent 360deg);
  animation: spin 24s linear infinite;
  mask-image: radial-gradient(circle at 50% 50%, #000 0 40%, transparent 72%);
}
@keyframes spin { to { transform: rotate(1turn); } }`
  },
  {
    id: 'grid', name: '工程网格', en: 'Blueprint Grid',
    cat: 'texture', tags: ['细线', '工程感', '边缘渐隐'],
    summary: '两层细网格叠成一张工程图纸，边缘用径向遮罩渐隐掉。',
    why: '网格最容易翻车的地方是「切边」：四边直接断在屏幕边缘会显得廉价；用 radial mask 把四周压掉，网格就变成「从中心散开的地形」。',
    params: [['底色', 'var(--paper-2)'], ['大格', '64px'], ['小格', '16px'], ['遮罩', 'radial 60% → transparent']],
    demo: { bg: 'grid', label: '双层网格' },
    good: ['工具型产品、编辑器、设置页背景', '技术演讲风、蓝图风'],
    bad: ['营销页（会显得像后台）', '和卡片描边同时出现（线条打架）'],
    code: `.grid-bg {
  position: relative; overflow: hidden;
  background: var(--paper-2, #eae5d8);
}
.grid-bg::before {
  content: ""; position: absolute; inset: 0;
  background-image:
    linear-gradient(to right, rgba(18,20,26,.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(18,20,26,.09) 1px, transparent 1px),
    linear-gradient(to right, rgba(18,20,26,.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(18,20,26,.045) 1px, transparent 1px);
  background-size: 64px 64px, 64px 64px, 16px 16px, 16px 16px;
  mask-image: radial-gradient(circle at 50% 45%, #000 0 45%, transparent 78%);
}`
  },
  {
    id: 'glow', name: '顶部泛光', en: 'Top Glow',
    cat: 'dark', tags: ['一束光', '暗角', '克制'],
    summary: '顶部一束品牌色泛光打下来，越往下越黑，像剧场里的追光。',
    why: '最便宜的「高级感」：一个径向渐变 + 一层暗角，成本几乎为零；注意光要偏一侧，正中对称会像默认模板。',
    params: [['底色', '#0d0f14'], ['光心', '左 30% / 上 -10%'], ['强度', '48% → 0'], ['暗角', 'inset 0 0 120px #000']],
    demo: { bg: 'glow', label: '顶部一束光' },
    good: ['定价页、登录页、任何需要「聚焦」的单屏', '暗色主题的产品首屏'],
    bad: ['需要平铺内容的长页面', '浅色主题（泛光会变成灰雾）'],
    code: `.glow {
  position: relative; overflow: hidden; background: #0d0f14;
  background-image: radial-gradient(80% 60% at 30% -10%,
    rgba(255,106,69,.42), transparent 62%);
  box-shadow: inset 0 0 120px rgba(0,0,0,.75);
}`
  },
  {
    id: 'blobs', name: '双色团块', en: 'Blurred Blobs',
    cat: 'light', tags: ['大圆', '混合模式', '柔和'],
    summary: '几个巨大的模糊圆在浅底上互相穿模，混合模式让交叠处变色。',
    why: '团块好看的核心是「重叠」：两个 400px 的圆在 mix-blend-multiply 下交叠，会自己产出一个新颜色，比调色板里选第三色自然。',
    params: [['底色', '#eef2f7'], ['团块', '3 个 × 380–520px'], ['混合', 'multiply'], ['模糊', 'blur(48px)']],
    demo: { bg: 'blobs', label: '团块穿模' },
    good: ['AI / 创意工具、儿童教育、轻快产品', '作为玻璃卡的背景才有效'],
    bad: ['正文背景', '需要严肃感的金融、医疗'],
    code: `.blobs { position: relative; overflow: hidden; background: #eef2f7; }
.blobs > i {
  position: absolute; width: 46vmax; height: 46vmax; border-radius: 50%;
  filter: blur(48px); mix-blend-mode: multiply; opacity: .8;
  animation: blob-drift 22s ease-in-out infinite;
}
.blobs > i:nth-child(1) { background: #ffd166; }
.blobs > i:nth-child(2) { background: #8ecae6; animation-duration: 28s; }
.blobs > i:nth-child(3) { background: #ffb3c6; animation-duration: 34s; }`
  },
  {
    id: 'scan', name: '扫描线', en: 'Scanlines',
    cat: 'texture', tags: ['CRT', '横线', '复古'],
    summary: '一层极细的横向扫描线 + 一条缓慢下移的高亮带，像老显示器。',
    why: '扫描线的尺度必须小于 4px 才有「屏幕感」，大于 6px 就变成表格；配合一条 8s 下移的光带，静态纹理立刻有了生命。',
    params: [['底色', '#0a0c10'], ['线距', '3px'], ['线透明', '.06'], ['光带', '8s 下移一次']],
    demo: { bg: 'scan', label: '扫描线 + 光带' },
    good: ['复古科技、音乐、游戏、终端风产品', '赛博主题的活动页'],
    bad: ['文字密集的阅读界面（和字行打架）', '移动端小尺寸（摩尔纹）'],
    code: `.scan {
  position: relative; overflow: hidden; background: #0a0c10;
}
.scan::before {
  content: ""; position: absolute; inset: 0;
  background: repeating-linear-gradient(to bottom,
    rgba(255,255,255,.06) 0 1px, transparent 1px 3px);
}
.scan > i {
  position: absolute; inset-inline: 0; height: 30%;
  background: linear-gradient(to bottom, transparent, rgba(120,220,255,.16), transparent);
  animation: sweep 8s linear infinite;
}
@keyframes sweep { from { transform: translateY(-100%); } to { transform: translateY(340%); } }`
  },
  {
    id: 'paper', name: '纸感底', en: 'Paper Grain',
    cat: 'texture', tags: ['奶油', '噪点', '编辑体'],
    summary: '奶油底 + 一层极淡的噪点 + 四角轻微压暗，像小时候的作业本。',
    why: '这层底的意义是把「屏幕白」换成「纸的颜色」；噪点只给 8–12%，多了就是脏，少了等于没有。',
    params: [['底色', '#f3ecdd'], ['噪点', '.10 透明度'], ['暗角', 'inset 60px'], ['动效', '无（静态更贵气）']],
    demo: { bg: 'paper', label: '静态纸感' },
    good: ['长文、博客、文档站、出版物', '任何要「慢下来」的界面'],
    bad: ['需要纯净白底的截图展示', '暗色主题（要另配一套）'],
    code: `.paper {
  position: relative; background: #f3ecdd;
  box-shadow: inset 0 0 60px rgba(120,98,72,.18);
}
.paper::after {
  content: ""; position: absolute; inset: 0; opacity: .10;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  pointer-events: none;
}`
  },
  {
    id: 'stars', name: '星野', en: 'Starfield',
    cat: 'dark', tags: ['星点', '微闪', '深空'],
    summary: '两层疏密不同的星点在深空底上缓慢闪烁，第二层更慢更暗。',
    why: '星野的关键是「两层 + 不同周期」：一层 4s、一层 9s，闪烁频率交错才像真实星空；单层同步闪会像呼吸灯。',
    params: [['底色', '#05070d'], ['星层', '2 层'], ['周期', '4s / 9s'], ['密度', '3px / 5px 点阵']],
    demo: { bg: 'stars', label: '两层微闪' },
    good: ['太空、天文、AI 探索类产品', '空状态 / 404 页'],
    bad: ['需要亮度的企业站', '大面积长滚动（闪烁会累）'],
    code: `.stars { position: relative; overflow: hidden; background: #05070d; }
.stars::before, .stars::after {
  content: ""; position: absolute; inset: 0;
  background-image:
    radial-gradient(1px 1px at 20% 30%, #fff, transparent),
    radial-gradient(1px 1px at 70% 60%, #cfe3ff, transparent),
    radial-gradient(1.4px 1.4px at 45% 80%, #fff, transparent);
  background-size: 220px 220px, 160px 160px, 280px 280px;
  animation: twinkle 4s ease-in-out infinite alternate;
}
.stars::after { animation-duration: 9s; opacity: .55; }
@keyframes twinkle { from { opacity: .45; } to { opacity: 1; } }`
  },
  {
    id: 'nocturne', name: '夜色场景', en: 'Nocturne Scene',
    cat: 'dark', tags: ['玻璃专用', '色池', '颗粒'],
    summary: '为玻璃拟态专门搭的夜景：蓝、金、青三池光 + 一层细颗粒 + 底部渐隐。',
    why: '玻璃没有背景就是脏灰。这个底的作用是「给玻璃内容可透」：左上一个冷蓝、右上一个暖金、底部一个青色，玻璃划过时才有颜色变化。',
    params: [['底色', '#0b1322'], ['色池', '蓝 .55 / 金 .5 / 青 .32'], ['颗粒', '3px 点阵 .5'], ['底部', 'linear 渐隐']],
    demo: { bg: 'nocturne', label: '玻璃的舞台' },
    good: ['配合 #/styles/glass 与 liquid 使用', '任何毛玻璃卡片、通知、播放器'],
    bad: ['单独作为页面底（太暗会压住正文）', '白字压在最亮处（要对最亮瞬间测对比度）'],
    code: `.nocturne {
  position: relative; overflow: hidden;
  background:
    radial-gradient(60% 50% at 22% 24%, rgba(94,132,255,.55), transparent 70%),
    radial-gradient(46% 44% at 78% 30%, rgba(228,184,99,.50), transparent 72%),
    radial-gradient(70% 64% at 60% 96%, rgba(40,200,190,.32), transparent 70%),
    linear-gradient(160deg, #0b1322, #060a12);
}
.nocturne::after {   /* 细颗粒，让暗部不死板 */
  content: ""; position: absolute; inset: 0; opacity: .5;
  background-image: radial-gradient(rgba(255,255,255,.16) .6px, transparent .6px);
  background-size: 3px 3px;
}`
  }
];
