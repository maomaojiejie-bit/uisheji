/* MOTION ATLAS — 苹果设计原则与动效法则
   依据 Apple 设计与 WWDC 动效演讲的公开要点整理、复述与可视化，非逐字引用。
   group: 'principle' 八条设计原则 / 'rule' 动效法则 */
window.ATLAS = window.ATLAS || {};

ATLAS.apple = [
  /* ================= 八条原则 ================= */
  {
    id: 'purpose', group: 'principle', name: '有目的', en: 'Purpose',
    tag: '原则 01',
    summary: '每一个界面元素、每一次动效，都要能回答「它为什么在这里」。',
    body: [
      '苹果的说法是：设计从目的开始，而不是从形状开始。先问这个界面要帮人完成什么，再决定它长什么样。',
      '动效尤其容易被当成装饰。判断标准很简单：把这段动画删掉，用户会不会更容易出错？如果不会，它大概率只是装饰。'
    ],
    takeaway: '删掉测试：拿掉这段动效，任务完成率会下降吗？不会就不该存在。'
  },
  {
    id: 'agency', group: 'principle', name: '用户主导', en: 'Agency',
    tag: '原则 02',
    summary: '人做决定，界面跟随；不要让动画替用户做选择。',
    body: [
      '用户应该始终感觉自己握着方向盘：能取消、能跳过、能打断、能反悔。',
      '最典型的违背是「不可打断的动画」——你点了返回，页面还在播入场动画，于是你的操作被吞掉。这是把界面的节奏放在了人的意图之上。'
    ],
    takeaway: '任何超过 200ms 的动画都必须可被打断或跳过。',
    demo: { engine: 'interrupt' }
  },
  {
    id: 'responsibility', group: 'principle', name: '负责任', en: 'Responsibility',
    tag: '原则 03',
    summary: '界面会影响人的时间和判断，设计者要为此负责。',
    body: [
      '这包括可访问性、隐私、成瘾性设计，也包括「动效是否会让人不适」。',
      '负责的默认值：尊重 prefers-reduced-motion、不用闪烁超过每秒三次的效果、不让动画阻塞必须完成的操作。'
    ],
    takeaway: '默认尊重系统的减弱动效 / 减弱透明度设置，而不是让用户自己找开关。'
  },
  {
    id: 'familiarity', group: 'principle', name: '熟悉', en: 'Familiarity',
    tag: '原则 04',
    summary: '用人们已经学会的东西，别让他们重新学一遍。',
    body: [
      '平台已有的手势、控件、反馈方式，是用户带来的免费资产。滑动删除、下拉刷新、点击空白关闭——这些不需要说明书。',
      '创新应该花在真正重要的地方。把「关闭面板」的手势改掉，用户付出的学习成本换不回任何价值。'
    ],
    takeaway: '常规交互用约定俗成的做法；只在核心价值处创新。'
  },
  {
    id: 'flexibility', group: 'principle', name: '灵活', en: 'Flexibility',
    tag: '原则 05',
    summary: '同一件事，要允许不同的人用不同的方式和节奏完成。',
    body: [
      '有人用触控板，有人用键盘，有人用语音，有人只有一只手。灵活意味着这些路径都通。',
      '动效层面的灵活性是「时长可被中断」与「可全局减弱」：把节奏交回给使用者。'
    ],
    takeaway: '键盘可达、可减弱动效、可跳过动画——三条都要有。'
  },
  {
    id: 'simplicity', group: 'principle', name: '简约', en: 'Simplicity',
    tag: '原则 06',
    summary: '简约不是少做，而是把复杂藏到正确的层级下面。',
    body: [
      '好的简约让人一眼看到主要动作，其余按需出现。用渐进披露代替一次性倾倒。',
      '动效上的简约：一个界面里只让一处动，其余保持静止，视线才有落点。'
    ],
    takeaway: '同一时刻只让一处发生动效；重要动效之前留出静止帧。'
  },
  {
    id: 'craft', group: 'principle', name: '工艺', en: 'Craft',
    tag: '原则 07',
    summary: '细节决定它像不像「做出来的东西」：对齐、字距、缓动、边界情况。',
    body: [
      '苹果的工艺体现在：缓动曲线统一、材质边缘一致、状态之间的过渡没有跳变、极端内容也不破版。',
      '在工程上，工艺是这些具体的事：不写死 px、跑在 60fps、深色模式对比度达标、长文案不溢出。'
    ],
    takeaway: '一套缓动、一套圆角、一套间距；再穷举一次极端内容。'
  },
  {
    id: 'delight', group: 'principle', name: '惊喜', en: 'Delight',
    tag: '原则 08',
    summary: '惊喜来自「比预期更顺」，而不是「比预期更花」。',
    body: [
      '让人愉悦的往往是准确：按下去立刻有回应、松手落在该落的地方、返回时它从原路回去。',
      '装饰性惊喜要节制：它应该出现在低频、非关键的瞬间，并且永远不阻挡任务。'
    ],
    takeaway: '先把「准」做到位，再谈「可爱」；惊喜不放在高频路径上。'
  },

  /* ================= 动效法则 ================= */
  {
    id: 'r-response', group: 'rule', name: '即时响应', en: 'Instant Response',
    tag: '法则 01',
    summary: '按下的一瞬间就要有变化，100ms 是人的感知阈值。',
    body: [
      '反馈应该发生在 pointerdown，而不是 click。松手才变，人会觉得「卡」。',
      '如果真实结果要等网络，就先给一个即时的界面反应（按下态、行进中状态），再让结果后到。'
    ],
    takeaway: '按下态 ≤ 100ms 触发；超过 100ms 的等待必须给加载反馈。',
    params: [['触发', 'pointerdown'], ['时长', '80–120ms'], ['属性', 'transform / 背景 / 阴影']],
    demo: { engine: 'press' }
  },
  {
    id: 'r-direct', group: 'rule', name: '直接操控', en: 'Direct Manipulation',
    tag: '法则 02',
    summary: '手指抓住什么，什么就跟着走，1:1，不插值。',
    body: [
      '拖拽不是动画，是映射。任何平滑都会让手感「滑」，用户会立刻察觉不对。',
      '同时要尊重抓取点：用户抓着卡的右下角拖，卡就不该跳到指针中心。'
    ],
    takeaway: '拖拽用 pointerdown + setPointerCapture，位移 1:1，保留 grabOffset。',
    params: [['映射', '1:1'], ['抓取点', '保留偏移'], ['轴锁', '先判方向']],
    demo: { engine: 'drag', mode: 'track' }
  },
  {
    id: 'r-interrupt', group: 'rule', name: '可被打断', en: 'Interruptibility',
    tag: '法则 03',
    summary: '动画进行中，新意图必须能接管，并且从当前状态平滑接上。',
    body: [
      'Apple 的核心主张：动画不是一段必须播完的视频，而是持续响应输入的物理系统。',
      '实现要点是「读取当前值作为起点」。新动画不要从 0 或从设计稿的起点开始，而要从「现在这一刻」开始。'
    ],
    takeaway: '新动画的起点 = 当前计算的 transform 值；不要用固定 keyframes 重播。',
    params: [['起点', '当前动画值'], ['实现', 'WAAPI / 弹簧运行时'], ['禁止', '不可跳过的长动画']],
    demo: { engine: 'interrupt' }
  },
  {
    id: 'r-spring', group: 'rule', name: '用弹簧，不用固定曲线', en: 'Springs, not Curves',
    tag: '法则 04',
    summary: '弹簧的两个参数（阻尼、响应）比贝塞尔更贴近真实手感。',
    body: [
      '贝塞尔曲线描述「一段时间内的进度」，弹簧描述「多快到达、弹多少」。后者才能被速度、打断、距离自然地改变。',
      '经验值：界面元素 damping 1.0 / response 0.3–0.4；带手势惯性的用 damping ≈ 0.8；不该过冲的场景保持 damping = 1。'
    ],
    takeaway: '默认 damping 1.0 / response 0.35；手势相关 damping 0.8。',
    params: [['damping', '1.0（无过冲）→ 0.75（明显回弹）'], ['response', '0.3–0.4s 界面元素'], ['过冲', '仅手势带动的元素']],
    demo: { engine: 'springtrio' }
  },
  {
    id: 'r-velocity', group: 'rule', name: '速度交接', en: 'Velocity Handoff',
    tag: '法则 05',
    summary: '松手那一刻的速度，要原封不动交给接下来的动画。',
    body: [
      '如果松手时手在往右甩，元素却从静止开始往右走，用户会感到「断了」。',
      '正确做法：测量最后几帧的速度，作为弹簧或滚动的初速度，方向与大小都延续。'
    ],
    takeaway: '记录最近 3–5 帧位移求速度，作为下一段动画的 initialVelocity。',
    params: [['采样', '最近 3–5 帧'], ['方向', '与手势一致'], ['单位', 'px/s']],
    demo: { engine: 'velocity' }
  },
  {
    id: 'r-projection', group: 'rule', name: '动量预测', en: 'Momentum Projection',
    tag: '法则 06',
    summary: '按松手速度预测「本来会停在哪」，再吸到最近的目标上。',
    body: [
      '人甩一下轮播，期待它按力度多走几屏。只按位移判断，会显得迟钝。',
      '指数衰减模型：位移 = v/1000 × d/(1−d)，d 取 0.998 偏稳、0.99 偏活泼。预测终点决定翻几屏，而不是固定一屏。'
    ],
    takeaway: '翻页目标 = 离「预测终点」最近的档位，而不是离当前位置最近的。',
    params: [['衰减 d', '.998 稳 / .99 脆'], ['公式', '(v/1000)·d/(1−d)'], ['吸附', '最近档位 + 弹簧']],
    demo: { engine: 'drag', mode: 'momentum' }
  },
  {
    id: 'r-spatial', group: 'rule', name: '空间一致', en: 'Spatial Consistency',
    tag: '法则 07',
    summary: '从哪进就从哪出，层级方向不能反。',
    body: [
      '空间一致性让人建立「心理地图」：右侧推入的是下一层，返回时它必须向右退出。',
      '面板从按钮下方长出来，关闭时也该缩回按钮，而不是淡出消失在原地。'
    ],
    takeaway: '每个浮层都要记录自己的「来源点」，退场沿原路返回。',
    params: [['入场方向', '= 退场方向'], ['origin', '触发元素'], ['退场时长', '入场 × .75']],
    demo: { engine: 'exitpair' }
  },
  {
    id: 'r-rubber', group: 'rule', name: '橡皮筋边界', en: 'Rubber Banding',
    tag: '法则 08',
    summary: '拖过头要越拖越难，而不是硬停；松手弹回。',
    body: [
      '硬停在触感上等于「坏了」，橡皮筋等于「到头了，但我还在听你」。',
      '公式让越界位移被逐渐吃掉：over 越大，返回的位移相对越小，常数 c 约 0.55。'
    ],
    takeaway: '越界用 d·x·c/(d + c·x) 阻尼映射，松手用弹簧归零。',
    params: [['c', '≈ .55'], ['回弹', 'spring damping .8'], ['触觉', '贴边时轻反馈']],
    demo: { engine: 'drag', mode: 'rubber' }
  },
  {
    id: 'r-material', group: 'rule', name: '材质与层次', en: 'Materials & Depth',
    tag: '法则 09',
    summary: '模糊、透明、阴影与高光共同表达「这是浮在上面的另一层」。',
    body: [
      '材质不是滤镜，是层级语言：越模糊越远，越透明越轻，高光边告诉你是玻璃。',
      '材质出现时要「凝结」成形（模糊 + 缩放 + 透明度一起变），而不是单纯淡入。也要尊重「减弱透明度」设置，退化成不透明底色。'
    ],
    takeaway: '材质入场 = blur(8px) → 0 + scale .985 → 1 + opacity；同时提供不透明降级。',
    params: [['模糊', 'blur(12–24px)'], ['入场', '520ms ease-out'], ['降级', 'prefers-reduced-transparency']],
    demo: { engine: 'entr', mode: 'blur' }
  },
  {
    id: 'r-type', group: 'rule', name: '字体的光学尺寸', en: 'Optical Type',
    tag: '法则 10',
    summary: '字号越大，字距越紧、行高越小；小字号反而要放松。',
    body: [
      '这是因为大字的字母间距在视觉上被放大了。标题需要负字距（约 −2% 到 −4%）和更紧的行高（1.0–1.1），正文则需要 1.6–1.8。',
      '中文没有字母间距问题，但同样需要「大字收紧、小字放松」，而且中文行高要比西文更大一点。'
    ],
    takeaway: '大标题 letter-spacing −.03em / line-height 1.05；正文 0 / 1.75。',
    params: [['大标题', '−.02 至 −.04em'], ['正文字距', '0'], ['正文行高', '1.6–1.8'], ['数字', 'tabular-nums']],
    demo: { engine: 'type' }
  },
  {
    id: 'r-reduced', group: 'rule', name: '减弱动效', en: 'Reduced Motion',
    tag: '法则 11',
    summary: '有人会因为动效头晕、恶心；系统设置必须被尊重。',
    body: [
      'prefers-reduced-motion 不是「关掉所有动效」，而是「去掉位移、缩放、视差」，保留必要的状态变化。',
      '正确降级：淡入代替位移，瞬间切换代替滑动，视差与视差类滚动效果直接关闭。'
    ],
    takeaway: '开减弱动效时：位移 → 透明度，视差关闭，转场变瞬时。',
    params: [['媒体查询', 'prefers-reduced-motion: reduce'], ['保留', '透明度变化'], ['关闭', '位移 / 缩放 / 视差']],
    demo: { engine: 'reduced' }
  },
  {
    id: 'r-multimodal', group: 'rule', name: '多通道反馈', en: 'Multimodal Feedback',
    tag: '法则 12',
    summary: '视觉之外，声音与触觉让「发生了什么」更确定。',
    body: [
      '在移动端，一次轻触觉反馈能把「开关已切换」的确认感放大好几倍，而且不占视觉预算。',
      '原则是各通道同时发生、语义一致：视觉在变、触觉在响、声音在响，且都表示同一件事。任何一条不同步，就会变成噪音。'
    ],
    takeaway: '关键状态变化 = 视觉 + 触觉（移动端）+ 短暂声音，三者同一帧内发生。',
    params: [['时机', '与视觉变化同帧'], ['强度', '轻 / 中 / 重三档'], ['桌面', '用声音或视觉替代']],
    demo: { engine: 'press' }
  }
];
