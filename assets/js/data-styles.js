/* MOTION ATLAS — 视觉风格数据
   每条 = 一套风格：同一组组件（卡片/标题/输入框/按钮）在不同风格下的样子。
   组件样式由 pages.css 里的 [data-style="..."] 变量驱动，data-style 必须与这里 id 一致。 */
window.ATLAS = window.ATLAS || {};

ATLAS.styles = [
  {
    id: 'glass', name: '玻璃拟态', en: 'Glassmorphism',
    tags: ['毛玻璃', '深色', '层次'],
    summary: '半透明表面 + 背景模糊 + 一层高光边，让界面像浮在场景之上。',
    why: '玻璃的本质不是「模糊」，而是「它后面真的有东西」。所以必须给它一个有色彩、有明暗的背景，否则玻璃只是脏灰。',
    mood: '夜色、克制、高级',
    scene: '夜空 + 彩色光斑 + 颗粒',
    tokens: [
      ['表面', 'rgba(255,255,255,.08)'],
      ['模糊', 'blur(18px) saturate(180%)'],
      ['描边', '1px rgba(255,255,255,.18)'],
      ['圆角', '18px'],
      ['高光', 'inset 0 1px 0 rgba(255,255,255,.22)'],
      ['强调色', '#e4b863']
    ],
    swatches: ['#0b1322', '#5e84ff', '#e4b863', '#28c8be', '#f4f1e8'],
    code: `.glass {
  background: rgba(255, 255, 255, .08);
  border: 1px solid rgba(255, 255, 255, .18);
  border-radius: 18px;
  backdrop-filter: blur(18px) saturate(180%);
  box-shadow:
    0 18px 44px -18px rgba(2, 6, 16, .8),
    inset 0 1px 0 rgba(255, 255, 255, .22);
}
/* 背后必须有光，玻璃才有内容可透 */
.glass-scene {
  background:
    radial-gradient(60% 50% at 22% 24%, rgba(94,132,255,.55), transparent 70%),
    radial-gradient(46% 44% at 78% 30%, rgba(228,184,99,.5), transparent 72%),
    linear-gradient(160deg, #0b1322, #060a12);
}
/* 文字对比度：浅色文字 + 极低透明度时会过不了，记得实测 */`,
    good: ['深色场景、播放器、浮层与侧栏', '需要「浮在内容之上」的控制层'],
    bad: ['纯白背景上（玻璃会变成灰雾）', '同一屏出现三四层玻璃（对比度全乱）'],
    steps: ['先做背景场景，再放玻璃', '透明度 6–12%，再高就变白块', '描边要比阴影更重要', '文字用纯色，不要再用半透明']
  },
  {
    id: 'liquid', name: '液态玻璃', en: 'Liquid Glass',
    tags: ['Apple 2025', '折射', '通透'],
    summary: '比传统毛玻璃更薄更亮：强饱和、亮边、轻微折射感，表面像一层液体。',
    why: '它对背景的要求更高——需要高亮度、有饱和色的底，玻璃才「透」；同时要保证前景文字始终可读，通常靠加深或加白来兜底。',
    mood: '明亮、通透、当代',
    scene: '明亮彩色光斑',
    tokens: [
      ['表面', 'rgba(255,255,255,.42)'],
      ['模糊', 'blur(16px) saturate(160%)'],
      ['描边', '1px rgba(255,255,255,.7)'],
      ['圆角', '22px'],
      ['阴影', '0 22px 48px -20px rgba(28,46,74,.35)'],
      ['强调色', '#16202e']
    ],
    swatches: ['#eef3fb', '#ff8a5c', '#608dff', '#78e2be', '#16202e'],
    code: `.liquid {
  background: rgba(255, 255, 255, .42);
  border: 1px solid rgba(255, 255, 255, .7);
  border-radius: 22px;
  backdrop-filter: blur(16px) saturate(160%);
  box-shadow:
    0 22px 48px -20px rgba(28, 46, 74, .35),
    inset 0 1px 0 rgba(255, 255, 255, .9);
}
/* 亮底上的文字要用深墨色，不能沿用白字 */`,
    good: ['明亮产品页、系统级浮层', '需要「轻」而不「炫」的界面'],
    bad: ['低对比度背景下（会变成一块奶油）', '性能受限的设备（多层 backdrop-filter）'],
    steps: ['底要亮且有颜色', '表面透明度 35–45%', '内高光要足够白', '文字一律用深墨色']
  },
  {
    id: 'neu', name: '新拟态', en: 'Neumorphism',
    tags: ['柔和', '浮雕', '同色'],
    summary: '所有东西从一张同色表面里「挤」出来：亮边在上、暗边在下。',
    why: '它靠双阴影塑造体积，因此必须与背景同色；一旦背景有图案或换色，浮雕感立刻失效。这也是它可读性差的原因。',
    mood: '软、安静、医疗器械',
    scene: '同色渐变',
    tokens: [
      ['表面', '#e8ebef'],
      ['暗影', '9px 9px 20px rgba(163,172,184,.55)'],
      ['亮影', '-9px -9px 20px rgba(255,255,255,.95)'],
      ['圆角', '20px'],
      ['文字', '#333a44'],
      ['强调色', '#333a44']
    ],
    swatches: ['#e8ebef', '#ffffff', '#a3acb8', '#7c8695', '#333a44'],
    code: `.neu {
  background: #e8ebef;
  border-radius: 20px;
  box-shadow:
    9px 9px 20px rgba(163, 172, 184, .55),
    -9px -9px 20px rgba(255, 255, 255, .95);
}
.neu--pressed {
  box-shadow:
    inset 3px 3px 7px rgba(163, 172, 184, .55),
    inset -3px -3px 7px rgba(255, 255, 255, .9);
}`,
    good: ['开关、旋钮、播放器这类小控件', '低刺激的常驻工具'],
    bad: ['正文与表单（对比度普遍不足）', '需要明确可点性的界面（边界太软）'],
    steps: ['背景必须纯色同调', '暗影用冷灰、亮影用纯白', '可点元素别用同一套浮雕（会分不清）', '文字对比度实测后再上线']
  },
  {
    id: 'brutal', name: '新野兽派', en: 'Neo-brutalism',
    tags: ['硬边', '高对比', '反精致'],
    summary: '粗黑描边、硬阴影、荧光色块、等宽字——故意做得「不像设计过的」。',
    why: '它用最少的规则换取最强的辨识度：2px 黑边 + 位移阴影就能让任何东西立起来。代价是它不适合放进需要被信任的场景（如支付）。',
    mood: '反叛、直接、有梗',
    scene: '斜纹纸 + 荧光',
    tokens: [
      ['表面', '#fffef2'],
      ['描边', '2px solid #12120f'],
      ['阴影', '6px 6px 0 #12120f'],
      ['圆角', '4px'],
      ['强调色', '#d7f36b'],
      ['字体', '等宽 / 重体']
    ],
    swatches: ['#fffef2', '#12120f', '#d7f36b', '#ff5c2b', '#2b6cff'],
    code: `.brutal {
  background: #fffef2;
  border: 2px solid #12120f;
  border-radius: 4px;
  box-shadow: 6px 6px 0 #12120f;
  font-family: var(--mono);
}
.brutal:hover { transform: translate(2px, 2px); box-shadow: 4px 4px 0 #12120f; }
.brutal:active { transform: translate(6px, 6px); box-shadow: 0 0 0 #12120f; }`,
    good: ['创意产品、活动页、个人站', '需要一眼被记住的界面'],
    bad: ['金融、政务、健康类产品（信任感不足）', '信息过密的数据页'],
    steps: ['描边统一 2px，不要一半 1px', '阴影只用一个方向', '强调色只用一个荧光色', '字重可以重，行高不能挤']
  },
  {
    id: 'swiss', name: '瑞士国际主义', en: 'Swiss / International',
    tags: ['网格', '无衬线', '红'],
    summary: '严格的栏线、左对齐、灰阶加一点红，装饰为零。',
    why: '它相信「秩序本身就是美」。所有元素吸附到网格，字号层级用少数几档，颜色只承担信息。做对了非常耐看，做错了就像没设计。',
    mood: '冷静、专业、编辑',
    scene: '白纸 + 竖网格线',
    tokens: [
      ['表面', '#ffffff'],
      ['描边', '1px solid #111111'],
      ['圆角', '0'],
      ['强调色', '#e2001a'],
      ['字体', 'Helvetica 系'],
      ['间距', '8 的倍数']
    ],
    swatches: ['#ffffff', '#111111', '#e2001a', '#d5d5d5', '#666666'],
    code: `.swiss {
  background: #fff;
  border: 1px solid #111;
  border-radius: 0;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
.swiss h2 { font-size: 2.2rem; letter-spacing: -.03em; line-height: 1.02; }
/* 装饰一律不要，层级只靠字号、字重、对齐 */`,
    good: ['文档、品牌手册、产品说明', '信息量大的内容页'],
    bad: ['想要「温度」的消费产品', '儿童/娱乐类界面'],
    steps: ['先定 8pt 间距系统', '字号只留 4–5 档', '全左对齐，不要居中', '红色只给最关键的那一处']
  },
  {
    id: 'editorial', name: '编辑风', en: 'Editorial Serif',
    tags: ['衬线', '纸感', '慢'],
    summary: '衬线标题、暖白纸色、宽边距、斜体强调，像印刷品被搬上屏幕。',
    why: '衬线字和纸色会让人放慢阅读速度，适合长文与叙事。它在屏幕上显得「有分量」，因此不适合塞进高频操作按钮里。',
    mood: '文学、从容、品味',
    scene: '暖白纸面',
    tokens: [
      ['表面', '#fffdf6'],
      ['底色', '#f7f4ec'],
      ['描边', '1px solid #e2dac6'],
      ['圆角', '2px'],
      ['字体', '衬线'],
      ['强调色', '#231f18']
    ],
    swatches: ['#fffdf6', '#f7f4ec', '#e2dac6', '#7a6f5c', '#231f18'],
    code: `.editorial {
  background: #fffdf6;
  border: 1px solid #e2dac6;
  border-radius: 2px;
  font-family: ui-serif, "Iowan Old Style", Georgia, serif;
}
.editorial h2 { font-size: 1.9rem; font-weight: 400; letter-spacing: -.015em; }
.editorial em { font-style: italic; color: #7a6f5c; }`,
    good: ['博客、专栏、品牌故事、邀请函', '需要「被认真读完」的内容'],
    bad: ['仪表盘与工具界面', '尺寸很小的字（衬线在小字号糊）'],
    steps: ['正文用 sans，标题用 serif', '行高放到 1.75', '留白比边框好用', '斜体只给一个词']
  },
  {
    id: 'bento', name: '柔光便当', en: 'Soft Bento',
    tags: ['卡片', '柔和阴影', '苹果味'],
    summary: '白卡片、大圆角、极轻阴影、彩色柔光背景——如今最常见的「现代产品感」。',
    why: '它好用是因为安全：卡片天然可重排，阴影只做一点点分离。风险是所有人都这么做，辨识度低，需要靠内容和排版细节拉回来。',
    mood: '干净、亲和、现代',
    scene: '灰底 + 彩色柔光',
    tokens: [
      ['表面', '#ffffff'],
      ['圆角', '24px'],
      ['阴影', '0 16px 34px -24px rgba(15,20,28,.5)'],
      ['描边', '1px rgba(15,20,28,.07)'],
      ['字体', '系统无衬线'],
      ['强调色', '#0f141c']
    ],
    swatches: ['#ffffff', '#eff1f3', '#ffd6a5', '#a8c4ff', '#0f141c'],
    code: `.soft-card {
  background: #fff;
  border-radius: 24px;
  border: 1px solid rgba(15, 20, 28, .07);
  box-shadow:
    0 16px 34px -24px rgba(15, 20, 28, .5),
    0 1px 2px rgba(15, 20, 28, .06);
}`,
    good: ['SaaS 首页、设置页、移动端卡片列表', '团队没有专职设计师时的安全解'],
    bad: ['想强调「不一样」的品牌页', '深色主题（柔光会失效）'],
    steps: ['圆角 20–28px 之间取一个数', '阴影必须带负 spread，否则发灰', '描边比阴影更省性能', '柔光只放在背景、不放在卡片上']
  },
  {
    id: 'neon', name: '暗黑霓虹', en: 'Dark Neon',
    tags: ['深色', '发光', '科技'],
    summary: '近黑底 + 一个荧光主色 + 网格与辉光，像终端又像夜店。',
    why: '深色底让发光色显得更亮，情绪直接拉到「未来」。但发光会吃掉可读性，所以文字必须用高亮度同色系，正文仍然要稳重。',
    mood: '未来、锐利、夜间',
    scene: '黑底 + 双色光斑 + 网格',
    tokens: [
      ['表面', 'rgba(14,15,22,.72)'],
      ['辉光', '0 0 34px -6px rgba(60,255,214,.5)'],
      ['描边', '1px rgba(80,255,220,.38)'],
      ['圆角', '12px'],
      ['字体', '等宽（标签）'],
      ['强调色', '#3cffd6']
    ],
    swatches: ['#08080d', '#3cffd6', '#ff3e9e', '#0e0f16', '#d9fff7'],
    code: `.neon {
  background: rgba(14, 15, 22, .72);
  border: 1px solid rgba(80, 255, 220, .38);
  border-radius: 12px;
  box-shadow:
    0 0 0 1px rgba(60, 255, 214, .16),
    0 0 34px -6px rgba(60, 255, 214, .5);
  color: #d9fff7;
}
/* 辉光只给强调元素；正文一律不用 text-shadow */`,
    good: ['开发者工具、游戏、活动落地页', '夜间场景的产品'],
    bad: ['白天户外使用的产品（看不见）', '长文阅读（眼睛很累）'],
    steps: ['底要接近纯黑', '发光色不超过两个', '正文不要加 text-shadow', '网格做遮罩，别铺满']
  },
  {
    id: 'clay', name: '黏土拟态', en: 'Claymorphism',
    tags: ['软', '3D', '可爱'],
    summary: '超圆角 + 双内阴影，控件看起来像橡皮泥捏的。',
    why: '它用「厚度」代替「阴影」表达可点性：内阴影让表面鼓起来，外阴影让它离开底。适合友好型产品，不适合严肃场景。',
    mood: '软萌、亲切、玩具感',
    scene: '淡紫渐变 + 柔光球',
    tokens: [
      ['表面', '#fdf4ff'],
      ['圆角', '30px'],
      ['内阴影', 'inset 0 -6px 12px rgba(168,110,210,.18)'],
      ['外阴影', '0 18px 30px -14px rgba(120,86,160,.45)'],
      ['强调色', '#a55eea'],
      ['字体', '圆润无衬线']
    ],
    swatches: ['#fdf4ff', '#f1e3ff', '#a55eea', '#ffb0c4', '#4b3464'],
    code: `.clay {
  background: #fdf4ff;
  border-radius: 30px;
  box-shadow:
    0 18px 30px -14px rgba(120, 86, 160, .45),
    inset 0 -6px 12px rgba(168, 110, 210, .18),
    inset 0 6px 12px rgba(255, 255, 255, .9);
}`,
    good: ['儿童教育、健康打卡、社交小产品', '需要「手感」的按钮'],
    bad: ['企业后台', '小尺寸控件（厚度会糊成一团）'],
    steps: ['圆角至少 24px', '上亮下暗的内阴影是灵魂', '强调色饱和度降一档', '别和硬阴影混用']
  },
  {
    id: 'mono', name: '极简单色', en: 'Minimal Mono',
    tags: ['单色', '发丝线', '克制'],
    summary: '只有黑白灰、1px 线、等宽小字，所有表达都靠排版。',
    why: '去掉颜色和装饰之后，间距和对齐就藏不住了——这是最能练功的风格。它天生适合工具与文档，缺点是缺少情绪。',
    mood: '冷静、专注、工程感',
    scene: '白纸',
    tokens: [
      ['表面', '#ffffff'],
      ['描边', '1px solid #e6e6e3'],
      ['圆角', '10px'],
      ['阴影', 'none'],
      ['字体', '等宽 + 系统'],
      ['强调色', '#141414']
    ],
    swatches: ['#ffffff', '#fbfbfa', '#e6e6e3', '#8a8a86', '#141414'],
    code: `.mono {
  background: #fff;
  border: 1px solid #e6e6e3;
  border-radius: 10px;
  box-shadow: none;
  font-family: var(--mono);
}
/* 没有颜色可用时，层级只能靠字号、字重、间距、线 */`,
    good: ['开发者工具、文档、极简作品集', '内容本身就是主角'],
    bad: ['需要强引导的营销页', '儿童与娱乐产品'],
    steps: ['灰阶做 5 档就够', '线宽统一 1px', '间距要有明显的大小两极', '强调靠字重而不是颜色']
  },

  {
    id: 'aurora', name: '极光夜空', en: 'Aurora Night',
    tags: ['深色', '极光', '流动', '氛围'],
    summary: '深空底上三条缓慢流动的光带，卡片是压在上面的暗玻璃。',
    why: '极光把「时间」带进了界面：页面没动，底在慢慢变。适合需要沉浸感的首页、播放器、AI 产品，不适合表格和长文——低对比底会拖慢阅读。',
    mood: '神秘、深夜、有生命感',
    scene: '极光带',
    tokens: [
      ['场景底', '#070b16'],
      ['光带色', '三次 radial + 12° 倾斜'],
      ['表面', 'rgba(255,255,255,.06) + blur'],
      ['圆角', '18px'],
      ['字色', '#eef1f8'],
      ['强调色', '#7ef0c5']
    ],
    swatches: ['#070b16', '#1b3b5a', '#2ea37f', '#7ef0c5', '#eef1f8'],
    code: `.aurora {
  background:
    radial-gradient(60% 40% at 20% 20%, #2ea37f55, transparent 70%),
    radial-gradient(50% 36% at 80% 30%, #6a5cff44, transparent 70%),
    #070b16;
}
.aurora::after {              /* 光带只动 transform */
  content: ''; position: absolute; inset: -30% -10%;
  background: linear-gradient(105deg, transparent 40%, #7ef0c52e 52%, transparent 64%);
  animation: drift 18s ease-in-out infinite alternate;
}
@keyframes drift { to { transform: translate3d(6%, 4%, 0) rotate(4deg); } }`,
    good: ['音乐、AI、影音类首页', '需要「时间在流动」的沉浸场景'],
    bad: ['长文阅读、表格后台', '要求高对比度的合规场景'],
    steps: ['底一定是近黑而不是纯黑', '光带用倾斜 10–15° 的细长渐变', '动画周期 16–24s，越快越廉价', '文字压在玻璃上，别直接压在光带上']
  },
  {
    id: 'mesh', name: '柔光网格', en: 'Soft Mesh',
    tags: ['明底', '柔光', '低对比', '现代'],
    summary: '几团模糊的彩色光斑铺在白底上，像摄影棚柔光箱打的背景。',
    why: '比纯色底多一层情绪，又不会抢内容；彩色光斑还能给产品图当自然的衬底。风险是「一看就是 AI 生成的图」——用低饱和与不对称分布能压住。',
    mood: '柔和、现代、轻科技',
    scene: '柔光箱',
    tokens: [
      ['场景底', '#fbfaf7'],
      ['光斑', '4 团 radial，透明度 .3–.5'],
      ['表面', '#ffffff / 92%'],
      ['圆角', '16px'],
      ['字色', '#17161a'],
      ['强调色', '#5b6cff']
    ],
    swatches: ['#fbfaf7', '#dfe4ff', '#ffd9e4', '#c9f2e6', '#17161a'],
    code: `.mesh {
  background:
    radial-gradient(40% 46% at 16% 12%, #ffd9e4aa, transparent 68%),
    radial-gradient(38% 42% at 82% 18%, #dfe4ffaa, transparent 68%),
    radial-gradient(46% 40% at 56% 92%, #c9f2e6aa, transparent 70%),
    #fbfaf7;
}
/* 光斑不要对称、不要等大，否则一眼假 */`,
    good: ['SaaS 官网首屏、产品发布页', '需要温情的工具类产品'],
    bad: ['严肃金融、政企后台', '信息密度极高的页面'],
    steps: ['光斑三到四团就够，多则脏', '透明度压在 .3 上下', '至少有一团偏离几何中心', '前景卡片用 92% 白，别全透明']
  },
  {
    id: 'terminal', name: '终端', en: 'Terminal',
    tags: ['深色', '等宽', '高对比', '开发者'],
    summary: '近黑底 + 荧绿光标 + 等宽字，所有元素都像命令行输出。',
    why: '对开发者是天然的可信度信号，成本极低。它很窄：只适合工具、文档、极客品牌；一旦用在大众产品上会显得冷漠且难读。',
    mood: '硬核、冷静、可被审查',
    scene: '命令行',
    tokens: [
      ['底', '#0b0f0c'],
      ['前景', '#c8ffd4'],
      ['强调', '#39ff88'],
      ['描边', '1px solid #1d2a20'],
      ['字体', '等宽'],
      ['圆角', '4px']
    ],
    swatches: ['#0b0f0c', '#12201a', '#1d2a20', '#39ff88', '#c8ffd4'],
    code: `.terminal {
  background: #0b0f0c;
  color: #c8ffd4;
  border: 1px solid #1d2a20;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
.terminal::after { content: '▍'; color: #39ff88; animation: blink 1.1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0 } }`,
    good: ['CLI 工具、开发者文档、极客品牌', '需要「可被 F12 检查」的诚实感'],
    bad: ['大众消费品、儿童产品', '大面积正文阅读'],
    steps: ['底色偏一点点绿而不是纯黑', '等宽字只用在数据与标识，段落仍要好读', '光标用 steps(1) 闪，别做渐变', '荧光色只用在一个地方']
  },
  {
    id: 'riso', name: '孔版双色', en: 'Riso Print',
    tags: ['明底', '双色', '印刷感', '个性'],
    summary: '两种油墨（比如玫红 + 靛蓝）叠印，错位 2px 让画面像丝网印刷。',
    why: '双色系统天生有编辑感，做品牌和小型作品集很容易出彩；限制是颜色只有两桶油墨，任何渐变都要用网点或叠色来做。',
    mood: '手工、编辑部、有点脏的美',
    scene: '印刷台',
    tokens: [
      ['纸', '#f4efe4'],
      ['油墨 A', '#ff4d6d'],
      ['油墨 B', '#3b4cca'],
      ['叠印', 'mix-blend-mode: multiply'],
      ['圆角', '0'],
      ['字体', '衬线标题 + 无衬线正文']
    ],
    swatches: ['#f4efe4', '#ff4d6d', '#3b4cca', '#8e2f5c', '#1a1a2e'],
    code: `.riso {
  background: #f4efe4;
  color: #1a1a2e;
}
.riso .ink-a { color: #ff4d6d; }
.riso .ink-b { color: #3b4cca; }
.riso .overlap { mix-blend-mode: multiply; }   /* 叠印处自然变深 */
.riso .ghost { text-shadow: 2px 0 #3b4cca, -2px 0 #ff4d6d; }  /* 轻微错位 */`,
    good: ['品牌页、海报式落地页、作品集', '内容少但需要强记忆点'],
    bad: ['数据密集后台', '需要精确色值的品牌规范页'],
    steps: ['选两种对比强的油墨，别再混第三种', '叠印区域用 multiply 让它自己变深', '错位误差 2–3px，多了像故障', '纸底一定是米白，不要纯白']
  },

  /* ============================================================
     第二批（8 套）：全息 / HUD / 拼贴 / 复古印刷 / 千禧铬 /
     黄昏胶片 / 冰霜 / 黑白电影
     ============================================================ */
  {
    id: 'holo', name: '全息镭射', en: 'Holographic', tags: ['彩色', '光感', '未来'],
    summary: '一层会随视角变色的虹彩膜，压在深底上，只给关键元素。',
    why: '全息的魅力是「角度不同颜色不同」，网页里用 conic-gradient 加一点 hue-rotate 就能骗过眼睛。风险是它天生不安静：面积一大就廉价，所以只给卡片边框、标题、一个按钮。',
    mood: '年轻、科技、发布会',
    scene: '深空底 + 虹彩渐变 + 一道 115° 的高光扫过，卡片是半透明白膜。',
    tokens: [
      ['--holo-1', '#b6f2ff'], ['--holo-2', '#ffc7ec'], ['--holo-3', '#fff3c4'],
      ['--surface', 'rgba(255,255,255,.1)'], ['--bd', 'rgba(255,255,255,.3)'], ['--blur', '14px saturate(190%)']
    ],
    swatches: ['#0e1120', '#b6f2ff', '#ffc7ec', '#fff3c4', '#7eaaff'],
    code: `.holo {
  background:
    conic-gradient(from 210deg at 30% 20%,
      #78ffd6, #7eaaff, #ff8fd0, #ffec96, #78ffd6);
  filter: saturate(1.2);
}
.holo-card {
  background: rgba(255, 255, 255, .1);
  border: 1px solid rgba(255, 255, 255, .3);
  backdrop-filter: blur(14px) saturate(190%) hue-rotate(8deg);
}
.holo-card::after {                      /* 一道扫光 */
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,.25) 46%, transparent 62%);
  mix-blend-mode: screen;
}`,
    good: ['发布会主视觉、NFT / 潮流品牌、会员卡'],
    bad: ['后台、表单、需要长时间阅读的界面'],
    steps: ['底色一定要深，虹彩才有对比', '只给一个元素上虹彩，其它留白', '扫光用 mix-blend-mode: screen', '文字别用彩虹渐变，用纯白']
  },
  {
    id: 'hud', name: '科幻 HUD', en: 'Sci-fi HUD', tags: ['等宽', '荧光', '网格'],
    summary: '荧光绿细线 + 网格底 + 等宽字，像飞船仪表盘。',
    why: 'HUD 的关键不是霓虹，而是「信息密度 + 精度感」：1px 细线、等宽字、直角、刻度。用圆角和阴影就立刻变成游戏皮肤。它适合展示读数，不适合承载长文本。',
    mood: '硬核、监控、实验室',
    scene: '近黑底 + 32px 网格 + 底部荧光绿泛光，卡片是直角深绿玻璃。',
    tokens: [
      ['--hud-line', 'rgba(0,255,196,.38)'], ['--hud-glow', 'rgba(0,255,196,.5)'],
      ['--surface', 'rgba(0,28,24,.55)'], ['--r', '2px'], ['--blur', 'none'], ['--mono', 'ui-monospace']
    ],
    swatches: ['#04100f', '#00ffc4', '#7dffd9', '#0b2a24', '#c8ffe9'],
    code: `.hud {
  background:
    repeating-linear-gradient(0deg, rgba(0,255,196,.08) 0 1px, transparent 1px 32px),
    repeating-linear-gradient(90deg, rgba(0,255,196,.08) 0 1px, transparent 1px 32px),
    #04100f;
  color: #c8ffe9;
  font-family: ui-monospace, monospace;
}
.hud-panel {
  background: rgba(0, 28, 24, .55);
  border: 1px solid rgba(0, 255, 196, .38);
  border-radius: 2px;
  box-shadow: 0 0 0 1px rgba(0, 255, 196, .12), 0 0 40px -18px rgba(0, 255, 196, .5);
}`,
    good: ['监控大屏、数据看板、游戏 UI、活动页'],
    bad: ['阅读型页面', '需要信任感的金融 / 医疗表单'],
    steps: ['网格 24–32px，透明度 ≤ .08', '描边永远 1px，不要阴影堆叠', '数字用等宽 + 大写', '只给一个强调色，第二色就脏了']
  },
  {
    id: 'collage', name: '拼贴', en: 'Collage', tags: ['纸感', '手作', '错位'],
    summary: '纸片、胶带、错位旋转，像手账里剪贴出来的一页。',
    why: '拼贴靠「不精确」传达人味：2px 黑边、3–6px 硬阴影、轻微旋转。它必须有清晰的层级，否则就变成一堆杂乱纸片。旋转不要超过 2°，超过就只是歪。',
    mood: '手工、编辑部、独立品牌',
    scene: '米黄纸底 + 噪点 + 两块彩色纸片，卡片是白纸 + 2px 黑边 + 硬阴影。',
    tokens: [
      ['--paper', '#f2ebdc'], ['--ink', '#1b1712'], ['--shadow', '6px 6px 0 #1b1712'],
      ['--accent', '#ff6a45'], ['--chip', '#ffe28a'], ['--r', '3px']
    ],
    swatches: ['#f2ebdc', '#1b1712', '#ff6a45', '#ffe28a', '#8fb2ff'],
    code: `.collage {
  background:
    radial-gradient(40% 34% at 18% 22%, rgba(255,205,120,.55), transparent 70%),
    #f2ebdc;
  color: #14110d;
}
.paper {
  background: #fdfaf3;
  border: 2px solid #1b1712;
  border-radius: 3px;
  box-shadow: 6px 6px 0 #1b1712;
  transform: rotate(-1.5deg);
}
.paper__tape {
  position: absolute; top: -10px; left: 18px;
  width: 74px; height: 22px; background: rgba(255, 226, 138, .85);
  transform: rotate(-3deg);
}`,
    good: ['个人作品集、独立品牌、活动海报'],
    bad: ['企业后台', '需要精确对齐的数据表'],
    steps: ['纸底用米黄，不用纯白', '硬阴影 4–6px，不要软阴影', '旋转控制在 ±2°', '只放 1–2 片胶带']
  },
  {
    id: 'retro', name: '复古印刷', en: 'Vintage Print', tags: ['暖色', '衬线', '工艺'],
    summary: '米黄纸、赭红油墨、内框双线，像七十年代的印刷品。',
    why: '复古不是加旧纸纹理，而是「少色 + 套色错位 + 粗内框」。颜色控制在 3 个以内（纸、赭红、深棕），字体用衬线，边框用双线，就有年代感了。',
    mood: '温暖、可信、有历史',
    scene: '米黄纸 + 竖向印刷纹理 + 赭红泛光，卡片白纸底 + 双线内框。',
    tokens: [
      ['--paper', '#f4e7cf'], ['--ink', '#3d2413'], ['--red', '#c2411d'],
      ['--frame', '#c98a52'], ['--r', '8px'], ['--serif', 'Georgia / Songti']
    ],
    swatches: ['#f4e7cf', '#3d2413', '#c2411d', '#c98a52', '#1e6078'],
    code: `.retro {
  background: repeating-linear-gradient(90deg, rgba(160,60,30,.07) 0 2px, transparent 2px 6px), #f4e7cf;
  color: #3d2413;
  font-family: Georgia, 'Songti SC', serif;
}
.retro-card {
  background: #fbf3e2;
  border: 1px solid #7c4a2a;
  box-shadow:
    inset 0 0 0 3px #fbf3e2,
    inset 0 0 0 4px #c98a52;    /* 双线内框 */
}`,
    good: ['咖啡 / 食品、实体产品、文化机构'],
    bad: ['科技产品', '深色模式为主的界面'],
    steps: ['配色压到三种', '内框用 inset 双线，别用 border 叠', '标题衬线、正文常规', '纹理透明度 ≤ .07']
  },
  {
    id: 'y2k', name: '千禧铬', en: 'Y2K Chrome', tags: ['金属', '高光', '怀旧未来'],
    summary: '拉丝金属渐变 + 大圆角 + 亮蓝，2000 年对未来的想象。',
    why: '千禧感来自「金属反光」：一条从白到蓝再到白的竖向渐变，加上非常亮的顶边高光。它不是高级灰，而是刻意的亮。适合一次性活动页，长期产品会疲劳。',
    mood: '张扬、怀旧、玩乐',
    scene: '浅蓝银底 + 柔光团，卡片是垂直金属渐变 + 顶部高光。',
    tokens: [
      ['--chrome-a', '#ffffff'], ['--chrome-b', '#dbe6ff'], ['--chrome-c', '#c9d8f5'],
      ['--blue', '#2f6bff'], ['--r', '20px'], ['--glow', 'rgba(120,150,210,.5)']
    ],
    swatches: ['#eaf1ff', '#ffffff', '#c9d8f5', '#2f6bff', '#d7b6ff'],
    code: `.y2k {
  background: linear-gradient(135deg, #fff 0%, #b2ccff 32%, #ffd6f6 62%, #fff 100%);
  color: #101a2e;
}
.chrome {
  background: linear-gradient(180deg, #fff 0%, #dbe6ff 42%, #fff 52%, #c9d8f5 100%);
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,.9);
  box-shadow: inset 0 1px 0 #fff, inset 0 -2px 0 rgba(120,150,210,.5), 0 18px 40px -18px rgba(40,70,140,.45);
}`,
    good: ['活动页、音乐 / 潮玩、周年企划'],
    bad: ['长期使用的工具', '需要严肃感的 B 端产品'],
    steps: ['金属渐变要有一条硬转折（白到蓝的中点）', '顶边 1px 纯白高光', '圆角 16–24px', '亮色只留一个']
  },
  {
    id: 'dusk', name: '黄昏胶片', en: 'Dusk Film', tags: ['暖暗', '胶片', '氛围'],
    summary: '暗底里一层橙紫过渡，像傍晚六点的窗边。',
    why: '把深色界面从「纯黑」救出来的最省力办法：底色偏紫，光源偏橙。两个方向的色温打架，画面立刻有空气感。注意对比度：暖光一侧的文字要压在暗部。',
    mood: '温柔、私密、夜间',
    scene: '紫黑影棚 + 左下橙色光团 + 右上紫蓝光团 + 细颗粒。',
    tokens: [
      ['--bg', '#1b1220'], ['--warm', '#ff8a5c'], ['--cool', '#8c78ff'],
      ['--surface', 'rgba(38,24,32,.62)'], ['--fg', '#ffeede'], ['--r', '16px']
    ],
    swatches: ['#1b1220', '#4a2a30', '#ff8a5c', '#8c78ff', '#ffeede'],
    code: `.dusk {
  background:
    radial-gradient(60% 50% at 20% 84%, rgba(255,138,92,.6), transparent 70%),
    radial-gradient(54% 46% at 78% 20%, rgba(140,120,255,.5), transparent 72%),
    linear-gradient(170deg, #1b1220, #33202c 58%, #4a2a30);
  color: #ffeede;
}
.dusk-card {
  background: rgba(38, 24, 32, .62);
  border: 1px solid rgba(255, 220, 200, .2);
  backdrop-filter: blur(10px) saturate(1.2);
}`,
    good: ['音乐 / 播客、夜间模式产品、影音内容'],
    bad: ['需要高对比的报表', '户外强光下的移动端'],
    steps: ['底色偏紫，不要纯黑', '暖光放一角，别铺满', '文字用奶白而不是纯白', '加 3px 细颗粒，别用大噪点']
  },
  {
    id: 'frost', name: '冰霜', en: 'Frost', tags: ['冷色', '磨砂', '干净'],
    summary: '冷白底 + 高模糊玻璃，像结了一层薄霜。',
    why: '冰霜是玻璃拟态的「冷静版」：底色近白、模糊度拉高、边框几乎纯白，视觉噪音降到最低。它跟前几年那种霓虹玻璃正好相反——安静、克制，适合长时间看。',
    mood: '清冷、专业、克制',
    scene: '冷白底 + 两团淡蓝光 + 磨砂白玻璃卡。',
    tokens: [
      ['--bg', '#e8f1f8'], ['--ice', '#96d2ff'], ['--surface', 'rgba(255,255,255,.58)'],
      ['--bd', 'rgba(255,255,255,.92)'], ['--blur', 'blur(20px) saturate(130%)'], ['--accent', '#2b6f9e']
    ],
    swatches: ['#e8f1f8', '#ffffff', '#96d2ff', '#bfe6ff', '#2b6f9e'],
    code: `.frost {
  background:
    radial-gradient(56% 46% at 26% 24%, rgba(150,210,255,.72), transparent 70%),
    radial-gradient(48% 44% at 78% 72%, rgba(190,230,255,.7), transparent 72%),
    #e8f1f8;
}
.frost-card {
  background: rgba(255, 255, 255, .58);
  border: 1px solid rgba(255, 255, 255, .92);
  backdrop-filter: blur(20px) saturate(1.3);
  box-shadow: 0 24px 46px -24px rgba(40,80,120,.38), inset 0 1px 0 #fff;
}`,
    good: ['SaaS 后台、健康 / 医疗、浅色仪表盘'],
    bad: ['需要强对比的户外场景', '图片为主的内容站'],
    steps: ['底色淡蓝而不是灰', '边框接近纯白', '模糊 ≥ 16px', '文字用深蓝灰，不要纯黑']
  },
  {
    id: 'noir', name: '黑白电影', en: 'Noir', tags: ['黑白', '高对比', '戏剧'],
    summary: '纯黑白 + 一束顶光 + 衬线标题，像四十年代的电影海报。',
    why: '去掉颜色之后，只剩三件事：明暗、字距、构图。Noir 的难点是层次——黑白不等于全灰，必须有明确的亮部（文字）与暗部（背景），中间调只留给分隔线。',
    mood: '严肃、戏剧、高级',
    scene: '近黑底 + 左上一束白顶光 + 灰度对比，卡片是深灰玻璃 + 1px 白边。',
    tokens: [
      ['--bg', '#0d0d0d'], ['--fg', '#f2f2f2'], ['--mid', 'rgba(242,242,242,.58)'],
      ['--line', 'rgba(255,255,255,.26)'], ['--r', '4px'], ['--serif', 'Georgia']
    ],
    swatches: ['#0d0d0d', '#2a2a2a', '#7a7a7a', '#d8d8d8', '#f2f2f2'],
    code: `.noir {
  background:
    radial-gradient(58% 52% at 30% 18%, rgba(255,255,255,.22), transparent 68%),
    linear-gradient(180deg, #191919, #070707);
  color: #f2f2f2;
}
.noir-card {
  background: rgba(22, 22, 22, .78);
  border: 1px solid rgba(255, 255, 255, .26);
  border-radius: 4px;
}
.noir h1, .noir h2 { font-family: Georgia, 'Songti SC', serif; letter-spacing: .01em; }`,
    good: ['摄影 / 电影、时装、严肃品牌'],
    bad: ['数据可视化（色相本身承载信息）', '儿童 / 娱乐向产品'],
    steps: ['黑分三档：底、卡、线', '顶光只留一处', '标题衬线 + 轻微正字距', '别用纯白文字，压到 95%']
  }
];
