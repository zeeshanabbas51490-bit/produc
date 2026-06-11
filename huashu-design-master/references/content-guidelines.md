# Content Guidelines：反AI slop、内容准则、Scale规范

AI 设计中最常见的陷阱。这是一份「不做什么」的清单，比「做什么」更重要——因为 AI slop 是默认行为，不主动避免就会发生。

## AI Slop 完整黑名单

### 视觉陷阱

**[禁止] 激进渐变背景**
- 紫色 → 粉色 → 蓝色 全屏渐变（AI 生成网页的常见特征）
- 任何方向的rainbow gradient
- Mesh gradient铺满背景
- [允许] 如果要用渐变：subtle、单色系、有意图地点缀（比如button hover）

**[禁止] 圆角卡片 + 左border accent色**
```css
/* 这是AI味卡片的典型签名 */
.card {
  border-radius: 12px;
  border-left: 4px solid #3b82f6;
  padding: 16px;
}
```
这种卡片在 AI 生成的 Dashboard 中被过度使用。如需强调，请使用更具设计感的手段：背景色对比、字重/字号对比、plain 分隔线，或干脆不使用卡片。

**[禁止] Emoji 装饰**
除非品牌本身使用emoji（比如Notion、Slack），否则不要在UI上放emoji。**尤其不要**：
- 标题前的 emoji（火箭、闪电、星星、靶心、灯泡等）
- Feature列表的 [允许] 标记
- CTA按钮里的 emoji 箭头（纯文本箭头如 "→" 可用）

如无合适图标，使用专业图标库（Lucide/Heroicons/Phosphor），或使用 placeholder。

**[禁止] SVG 画 imagery**
不要试图用 SVG 绘制：人物、场景、设备、物品、抽象艺术。AI 生成的 SVG 图像具有明显的 AI 特征，显得幼稚且廉价。**一个灰色矩形 + "插画位 1200×800" 的文字标签，远胜于一个低质量的 SVG hero illustration**。

唯一可以用SVG的场景：
- 真正的icon（16×16到32×32级别）
- 几何图形做装饰元素
- Data viz的chart

**[禁止] 过多iconography**
不是每个标题/feature/section 都需要 icon。过度使用图标会降低界面专业感。Less is more。

**[禁止] "Data slop"**
编造的stats装饰：
- "10,000+ happy customers"
- "99.9% uptime" （没有真数据就别写）
- 用图标+数字+词组成的装饰"metric cards"
- Mock table里的假数据装点得花里胡哨

如果没真数据，留placeholder或问用户要。

**[禁止] "Quote slop"**
编造的用户评价、名人名言装饰页面。留placeholder问用户要真quote。

### 字体陷阱

**[禁止] 避免使用过度常见的字体**：
- Inter（AI生成的网页默认）
- Roboto
- Arial / Helvetica
- 纯system font stack
- Fraunces（已被过度使用）
- Space Grotesk（近期被过度使用）

**[允许] 用有特点的display+body配对**。灵感方向：
- 衬线display + 无衬线body（editorial feel）
- Mono display + sans body（technical feel）
- Heavy display + light body（contrast）
- Variable font做hero的粗细动画

字体资源：
- Google Fonts的冷门好选项（Instrument Serif、Cormorant、Bricolage Grotesque、JetBrains Mono）
- 开源字体站（Fraunces的兄弟字体、Adobe Fonts）
- 避免虚构字体名称

### 色彩陷阱

**[禁止] 凭空发明颜色**

不建议从零开始设计一整套不熟悉的色彩方案，这通常会导致色彩关系不和谐。

**[允许] 策略**：
1. 有品牌色 → 用品牌色，缺的color token用oklch插值
2. 没有品牌色但有参考 → 从参考产品截图吸色
3. 完全从零 → 选一个known的配色系统（Radix Colors / Tailwind默认palette / Anthropic brand），不要自己调

**oklch定义色彩**是最现代的做法：
```css
:root {
  --primary: oklch(0.65 0.18 25);      /* 温暖的terracotta */
  --primary-light: oklch(0.85 0.08 25); /* 同色系浅色 */
  --primary-dark: oklch(0.45 0.20 25);  /* 同色系深色 */
}
```
oklch能保证调整亮度时色相不漂移，比hsl好用。

**[禁止] 夜间模式随手加反色**
不是简单 invert 颜色。好的 dark mode 需要重新调整饱和度、对比度、accent 色。如不具备暗色模式设计能力，建议不实现。

### Layout陷阱

**[禁止] Bento grid 被过度使用**
大量 AI 生成的 landing page 过度使用 bento。除非信息结构确实适合 bento，否则请使用其他 layout。

**[禁止] 大hero + 3-column features + testimonials + CTA**
该 landing page 模板已被过度使用。如需创新，请进行真正的创新。

**[禁止] Card grid里每个card长一样**
Asymmetric、不同大小的 cards、有的带 image 有的只有文字、有的跨列——这是专业设计的常见做法。

## 内容准则

### 1. Don't add filler content

每个元素必须有其存在价值。空白是设计问题，用**构图**解决（对比、节奏、留白），**不是**靠内容填满。

**判断filler的问题**：
- 如果去掉这段内容，设计会变差吗？答案若是"不会"，就去掉。
- 这个元素解决了什么真问题？如果是"让页面不那么空"，删掉。
- 这个stats/quote/feature有真数据支持吗？没有就不要凭空写。

「One thousand no's for every yes」（每说一个"是"之前，要先说一千个"不"）。

### 2. Ask before adding material

你觉得多加一段/一页/一个section会更好？先问用户，不要单方面加。

原因：
- 用户知道他的受众比你清楚
- 加内容有成本，用户可能不想要
- 单方面加内容违背了设计师与用户之间的协作边界

### 3. Create a system up front

探索完design context后，**先口头说出你要用的系统**，让用户确认：

```markdown
我的设计系统：
- 色彩：#1A1A1A主体 + #F0EEE6背景 + #D97757 accent（来自你的品牌）
- 字型：Instrument Serif做display + Geist Sans做body
- 节奏：section title用full-bleed彩色背景 + 白字；普通section用白背景
- 图像：hero用full-bleed照片，feature section用placeholder等你提供
- 最多用2种背景色，避免杂乱

确认这个方向我就开始做。
```

用户确认后再动手。这个check-in能避免"做完一半发现方向错"。

## Scale 规范

### 演示文稿（1920×1080）

- 正文最小 **24px**，理想 28-36px
- 标题 60-120px
- Section title 80-160px
- Hero headline 可以用 180-240px 的大字
- 永远不要用 <24px 的字放演示文稿

### 印刷文档

- 正文最小 **10pt**（≈13.3px），理想 11-12pt
- 标题 18-36pt
- Caption 8-9pt

### Web和移动端

- 正文最小 **14px**（老年人友好用16px）
- 移动端正文 **16px**（避免iOS自动缩放）
- Hit target（可点击元素）最小 **44×44px**
- 行高 1.5-1.7（中文1.7-1.8）

### 对比度

- 正文 vs 背景 **至少 4.5:1**（WCAG AA）
- 大字 vs 背景 **至少 3:1**
- 用Chrome DevTools的accessibility工具检查

## CSS 高级特性

建议积极使用高级 CSS 特性：

### 排版

```css
/* 优化标题换行，避免单行孤立词 */
h1, h2, h3 { text-wrap: balance; }

/* 正文换行，避免寡孀和孤儿 */
p { text-wrap: pretty; }

/* 中文排版优化属性：标点挤压、行首行尾控制 */
p { 
  text-spacing-trim: space-all;
  hanging-punctuation: first;
}
```

### Layout

```css
/* CSS Grid 命名区域可显著提升代码可读性 */
.layout {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
}

/* Subgrid对齐卡片内容 */
.card { display: grid; grid-template-rows: subgrid; }
```

### 视觉效果

```css
/* 有设计感的滚动条 */
* { scrollbar-width: thin; scrollbar-color: #666 transparent; }

/* 玻璃拟态（克制使用） */
.glass {
  backdrop-filter: blur(20px) saturate(150%);
  background: color-mix(in oklch, white 70%, transparent);
}

/* View Transitions API 可实现流畅的页面切换 */
@view-transition { navigation: auto; }
```

### 交互

```css
/* :has() 选择器简化条件样式编写 */
.card:has(img) { padding-top: 0; } /* 有图片的卡片无顶padding */

/* Container Queries 实现组件级响应式 */
@container (min-width: 500px) { ... }

/* 新的color-mix函数 */
.button:hover {
  background: color-mix(in oklch, var(--primary) 85%, black);
}
```

## 决策速查：当你犹豫时

- 想加个渐变？→ 通常不建议添加
- 想加个 emoji？→ 不添加
- 想给卡片加圆角+border-left accent？→ 不添加，改用其他方式
- 想用 SVG 画个 hero 插画？→ 不绘制，使用 placeholder
- 想加一段 quote 装饰？→ 先询问用户是否有真实 quote
- 想加一排 icon features？→ 先询问是否需要 icon，可能不需要
- 用 Inter？→ 换一款更具特色的字体
- 用紫色渐变？→ 换一个有根据的配色

**当认为"加一下会更好看"时——这通常是 AI slop 的征兆**。先做最简版本，仅在用户要求时添加。
