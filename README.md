# MOTION ATLAS · UI 决策图鉴

把「这个界面感觉对不对」拆成能改的旋钮：动效、布局、风格、苹果设计法则、实战见解、背景氛围。
纯静态、零依赖、零构建，双击 `index.html` 就能看。

## 打开方式

- 直接双击 `index.html`（file:// 也能跑，全部是普通 `<script>`，没有模块和 fetch）
- 或起个本地服务：`python -m http.server 8788`，然后访问 http://127.0.0.1:8788/

## 九个入口

| 路由 | 内容 | 条数 |
| --- | --- | --- |
| `#/motion` | 常用动效：按下反馈 / 入场 / 转场 / 滚动 / 加载 / 手势，每条都能在页内播放 | 57 |
| `#/layout` | 页面级骨架：便当网格、左右分栏、杂志、仪表盘、看板、瀑布流…… | 22 |
| `#/styles` | 视觉风格，用同一组组件横向对照（卡片 / 标题 / 输入框 / 按钮） | 22 |
| `#/apple` | 苹果 8 条设计原则 + 12 条动效法则，附可视化对照 | 20 |
| `#/notes` | 实战见解：每条都带「为什么」和「反例」 | 160 |
| `#/background` | 背景与氛围：12 块纯 CSS 底（mesh / 极光 / 点阵聚光 / 颗粒 / 锥形光束 / 星野…） | 12 |
| `#/playground` | 曲线实验台：拖贝塞尔控制点，或切弹簧模式调 response / damping，直接出代码 | — |
| `#/checklist` | 上线前九步清单 + 六条反面清单 | — |
| `#/` | 首页：四个数字入口 + 弹簧标本（可拖滑块看曲线变化） | — |

合计 293 条可检索条目，命令面板一次搜全站。

## 每条内容的固定四件套

1. **能播的预览**（动效是真跑，不是 GIF）
2. **参数与时长**（cubic-bezier、ms、触发时机、规格编号）
3. **可直接抄的代码**
4. **什么时候用 / 什么时候别用**

## 快捷键与开关

- `⌘K` / `Ctrl+K` / `/`：命令面板（空查询给四层混编起手清单）
- `↑ ↓ Enter Esc`：面板内选择与关闭
- 顶栏「动效开 / 关」：一键降级，所有演示直接落终态（等价 `prefers-reduced-motion` 路径）
- 顶栏主题按钮：明 / 暗切换，记忆在 `localStorage['atlas.prefs.v1']`
- 卡片 hover / focus 自动播放；详情页进页自动播一次，右上「重播」可再来

## 目录结构

```
index.html
assets/css/base.css          token、排版、顶栏、按钮、卡片、舞台、命令面板
assets/css/pages.css         各页面与详情页、.sf 风格标本、.wf 线框、.pg 实验台、.note 见解、背景卡片、环境光
assets/css/demos.css         第一批演示件
assets/css/demos2.css        第二批 24 个演示件（倾斜 / 长按 / 翻转 / 看板式滑动 …）
assets/css/backgrounds.css   12 个 [data-bg] 背景预设与共享 keyframes
assets/js/data-motion.js     57 条动效数据
assets/js/data-layouts.js    22 条布局数据
assets/js/data-styles.js     22 套风格数据
assets/js/data-apple.js      20 条苹果原则与法则
assets/js/data-notes.js      160 条见解
assets/js/data-bg.js         12 块背景数据
assets/js/core.js            路由、渲染、命令面板、揭示、主题与降级
assets/js/demos.js           演示引擎（springTo、press、drag、shared、interrupt…）
assets/js/pages.js           各路由的 HTML 生成与交互接线
assets/js/playground.js      曲线实验台
```

## 怎么加内容

- **加动效**：往 `data-motion.js` 的 `ATLAS.motions` 里加对象，`demo.engine` 选一个已有引擎（`press` / `entr` / `drag` / `sheet` / `shared` …），或去 `demos.js` 的 `A.engines` 里加新引擎。
- **加风格**：`data-styles.js` 加条目，再在 `pages.css` 里写一段 `.sf[data-style="你的id"] { --sf-*: … }`。
- **加背景**：`data-bg.js` 加条目，在 `backgrounds.css` 里写 `.bgp[data-bg="你的id"]` 的层与 `@keyframes`。
- **加见解**：往 `data-notes.js` 加 `{ id, cat, src, title, why, bad }`，`cat` 用已有分类即可被筛到。

## 参数出处

- 苹果部分：WWDC 关于 fluid interface 的公开参数（response 0.3–0.4、damping 1.0、手势动量 0.8、投影 `(v/1000)·d/(1-d)`、橡皮筋 `c≈0.55`）
- 动效与见解：Emil Kowalski 等公开文章的共识做法 + 本项目实测
- 背景：只动 `transform`、渐变渐隐到 transparent、点阵用 `mask-image` 打孔、噪点用内联 SVG `feTurbulence`、暂停走 `animation-play-state`

## 已知取舍

- 见解卡在目录页截断 5 行 / 反例 2 行，完整内容在详情页
- 每个风格只用同一组五件组件演示，不追求「完整设计系统」，追求可比
- 背景全部纯 CSS，没有 WebGL / canvas，代价是复杂光影做不了，好处是不掉帧、可复制
- 明暗两套 token 各自调过，深色不是简单反色
