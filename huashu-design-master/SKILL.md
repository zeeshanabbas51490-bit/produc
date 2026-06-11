---
name: huashu-design
description: 用 HTML 做高保真原型 / 交互 Demo / 设计变体探索 / 设计评审。触发词：做原型、设计 Demo、交互原型、HTML 演示、设计变体、hi-fi 设计、UI mockup、prototype、设计探索、做个 HTML 页面、做个可视化、app 原型、iOS 原型、移动应用 mockup、设计风格、设计方向、设计哲学、配色方案、视觉风格、推荐风格、选个风格、做个好看的、评审、好不好看、review this design、信息图。主干能力：Junior Designer 工作流（先假设 + reasoning + placeholder 再迭代）、反 AI slop 清单、React + Babel 最佳实践、Tweaks 变体切换、Starter Components（设备边框）、App 原型守则（真图优先 + Playwright 点击测试）。Fallback：需求模糊时进入「设计方向顾问」，从 5 流派 x 20 哲学推 3 个差异化方向。可选：5 维度评审（哲学一致 / 视觉层级 / 细节 / 功能 / 创新）。
---

# 花叔Design

用 HTML 作为设计工具，产出高保真原型、交互 Demo、设计变体探索及设计评审。

## 使用前提

适用场景：

- 交互原型：可点击、可切换、可感受流程的高保真产品 mockup
- 设计变体探索：并排对比多个设计方向，或用 Tweaks 实时调参
- 信息图 / 可视化：精确排版、数据驱动、印刷级质量

不适用场景：生产级 Web App、SEO 网站、需要后端的动态系统。

---

## 核心原则 #0：事实验证先于假设

涉及具体产品、技术、事件、人物的存在性、发布状态、版本号、规格参数的事实性断言，第一步必须 `WebSearch` 验证，禁止凭训练语料做断言。

触发条件（满足任一）：
- 用户提到不熟悉或不确定的具体产品名
- 涉及 2024 年及之后的发布时间线、版本号、规格参数
- 内心出现"我记得好像是""应该还没发布"等不确定句式
- 用户请求给具体产品或公司做设计物料

执行流程：
1. `WebSearch` 产品名 + 最新时间词（"2026 latest"、"launch date"、"release"、"specs"）
2. 读 1-3 条权威结果，确认存在性、发布状态、最新版本号、关键规格
3. 把事实写进项目的 `product-facts.md`
4. 搜不到或结果模糊时问用户，不自行假设

与核心资产协议的关系：本原则是资产协议的前提——先确认产品存在且状态已知，再去找 logo、产品图、色值。

---

## 核心哲学

| 优先级 | 原则 | 全文 |
|--------|------|------|
| 1 | 从现有上下文出发，不凭空设计 | [references/design-context.md](references/design-context.md) |
| 1.a | 核心资产协议（涉及具体品牌时必走）| [references/core-asset-protocol.md](references/core-asset-protocol.md) |
| 2 | Junior Designer 模式：先展示假设，再执行 | 见下方速记 |
| 3 | 给 variations，不给最终答案 | 见下方速记 |
| 4 | Placeholder 优于拙劣实现 | 见下方速记 |
| 5 | 系统优先，拒绝填充 | 见下方速记 |
| 6 | 反 AI slop | [references/content-guidelines.md](references/content-guidelines.md) |

### 哲学速记

- **Junior 先展示再做**：HTML 头部先写假设注释 + placeholder，保存后展示给用户，等反馈再填组件。理解错误早改成本低。
- **3+ 个 variations**：跨视觉、交互、色彩、布局、文案维度，从规范到创新递进，让用户组合选择。
- **诚实 placeholder**：没图标留灰块+文字标签，没数据写注释等用户提供，不编造假数据。
- **系统优先**：每个元素必须证明其必要性。警惕 data slop（编造 stats）、iconography slop（每标题都配 icon）、gradient slop（所有背景都渐变）。

---

## 设计方向顾问（Fallback 模式）

完整流程：[references/design-direction-advisor.md](references/design-direction-advisor.md)

触发条件：用户需求模糊 + 没有 design context。

核心机制：从 5 流派 x 20 种设计哲学推 3 个必须来自不同流派的差异化方向，调取 assets/showcases/ 预制样例，并行或串行生成 3 个 Demo 让用户选，确认后回 Junior Designer 主干。

轻量版：不确定时只列 3 个方向让用户选，不展开生成。

---

## App / iOS 原型专属守则

完整守则：[references/app-prototype-guide.md](references/app-prototype-guide.md)
点击测试清单：[references/click-test-checklist.md](references/click-test-checklist.md)

- **架构选型**：默认单文件 inline React（双击即开），>1000 行或多 agent 并行才拆外部文件
- **先找真图**：默认主动取真实图片（Wikimedia / Unsplash / Met），不用 placeholder 占位
- **交付形态**（必问用户）：完整多屏 App 原型 / Overview 平铺 / Flow Demo 单机。模板见 [references/prototype-templates/](references/prototype-templates/)
- **交付前跑点击测试**：[references/click-test-checklist.md](references/click-test-checklist.md) 的 3 项最小测试
- **iOS 设备框**：必须用 [assets/ios_frame.jsx](assets/ios_frame.jsx)，禁止手写 Dynamic Island / status bar

---

## 标准工作流程

完整模板：[references/workflow.md](references/workflow.md)

1. **理解需求**：事实验证（#0）→ 必问清单（一次列齐批量答）→ 检查点 1（等用户答完再走）
2. **探索资源 + 抽核心资产**：读 design system / linked files / 上传截图。涉及具体品牌必走 [核心资产协议](references/core-asset-protocol.md) 五步 → 写 `brand-spec.md` → 检查点 2（资产自检）
3. **先答四问，再规划系统**：位置四问 = 叙事角色 / 观众距离 / 视觉温度 / 容量估算 → 系统口头说出来等用户点头 → 检查点 3
4. **构建文件夹结构**：`项目名/` 下放主 HTML + 需要的 assets 拷贝（不要批量复制 > 20 个文件）
5. **Junior pass**：HTML 头部写 assumptions + placeholders + reasoning → 检查点 4（尽早展示灰块+标签）
6. **Full pass**：填 placeholder，做 variations，加 Tweaks。做到一半再展示
7. **验证**：用 [scripts/verify.mjs](scripts/verify.mjs) 截图 → 检查控制台错误
8. **总结**：极简，只说注意事项和 next steps
9. **（可选）专家评审**：5 维度评审 [references/critique-guide.md](references/critique-guide.md)

检查点原则：碰到 [停止] 标记就停下，明确告诉用户"我做了 X，下一步打算 Y，你确认吗？"然后等待确认。

---

## Cheatsheet

详细分类见 [references/content-guidelines.md](references/content-guidelines.md)。

### 异常处理 Fallback

| 场景 | 处理 |
|------|------|
| 需求模糊到无法着手 | 主动列 3 个可能方向让用户选 |
| 用户拒绝回答问题清单 | 做 1 主方案 + 1 差异变体，明确标注 assumption |
| Design context 矛盾 | 停下，指出矛盾，让用户选 |
| Starter 加载失败（404 / integrity）| 查 [react-setup.md](references/react-setup.md) 常见报错；降级纯 HTML + CSS |
| 时间紧迫要快交付 | 跳过 Junior pass 直接 Full pass，只做 1 方案，明确标"未经 early validation" |
| HTML>1000 行 | 按 [react-setup.md](references/react-setup.md) 拆多 jsx，末尾 `Object.assign(window, ...)` 共享 |
| 高密度型产品冲突 | AI / 数据 / 上下文感知类，每屏 >= 3 处差异化信息密度，装饰性 icon 仍忌讳 |

### 反 AI slop 速查

| 类别 | 避免 | 采用 |
|------|------|------|
| 字体 | Inter / Roboto / Arial / 系统字体 | 有特点的 display + body 配对 |
| 色彩 | 紫色渐变 / 凭空新颜色 | 品牌色 / oklch 定义的和谐色 |
| 容器 | 圆角 + 左 border accent | 诚实的边界 / 分隔 |
| 图像 | SVG 画人画物 | 真实素材或 placeholder |
| 图标 | 装饰性 icon 每处都配 | 承载差异化信息的密度元素必须保留 |
| 填充 | 编造 stats / quotes 装饰 | 留白，或问用户要真内容 |
| 动画 | 散落的微交互 | 一次 well-orchestrated 的 page load |

### 产出要求

- HTML 命名描述性：`Landing Page.html` / `iOS Onboarding v2.html`
- 大改 copy 旧版保留：`My Design.html` -> `My Design v2.html`
- 避免 > 1000 行单文件，拆多 jsx
- 固定尺寸内容播放位置存 localStorage，刷新不丢
- HTML 放项目目录，不散落到 `~/Downloads`
- 最终产出用浏览器打开检查或用 Playwright 截图

### 核心提醒

- 事实验证先于假设（#0）：涉及具体产品 / 技术 / 事件必先 `WebSearch`
- 做原型是原型师，不是写 Web UI
- Junior 先展示再做：先思路后执行
- Variations 不给答案：3+ 个变体让用户选
- Placeholder 优于拙劣实现：诚实留白，不编造
- 反 AI slop 时时警醒：每个渐变 / emoji / 圆角 border accent 前先问必要性
- 涉及具体品牌：走核心资产协议——Logo（必需）+ 产品图（实体必需）+ UI（数字必需），色值只是辅助。不要用 CSS 剪影代替真实产品图

---

## 技术红线

必读 [references/react-setup.md](references/react-setup.md)。

React + Babel 项目必须用 pinned 版本。三条不可违反：

1. 禁止写 `const styles = {...}`——多组件时命名冲突。必须给唯一名字：`const terminalStyles = {...}`
2. scope 不共享：多个 `<script type="text/babel">` 之间组件不通，必须用 `Object.assign(window, {...})` 导出
3. 禁止用 `scrollIntoView`——会搞坏容器滚动，用 `container.scrollTop = ...` 替代

固定尺寸内容（原型外框 / 视频）必须自己实现 JS 缩放，用 auto-scale + letterboxing。

**原型架构选型（必先决定）**：
- 单文件（默认，<=1000 行 / 单 agent 执行）-> inline React + Babel，双击即开
- 多文件（>1000 行 / 多 agent 并行）-> 拆多 jsx，末尾 `Object.assign(window, ...)` 共享

先读 [references/react-setup.md](references/react-setup.md)「[停止] 先定架构」一节。

---

## Starter Components

| 文件 | 用途 | 功能 |
|------|------|------|
| [scripts/verify.mjs](scripts/verify.mjs) | Playwright 验证（截图 + 控制台 + 可选点击测试）| 跨平台 Node.js 版 |
| [scripts/add-music.mjs](scripts/add-music.mjs) | 给 MP4 加 BGM | 跨平台 Node.js 版 |
| [scripts/convert-formats.mjs](scripts/convert-formats.mjs) | MP4 -> 60fps / 优化 GIF | 跨平台 Node.js 版 |
| [assets/design_canvas.jsx](assets/design_canvas.jsx) | 并排展示 >= 2 个静态 variations | 带 label 网格布局 |
| [assets/ios_frame.jsx](assets/ios_frame.jsx) | iOS App mockup | iPhone 15 Pro bezel + Dynamic Island |
| [assets/android_frame.jsx](assets/android_frame.jsx) | Android App mockup | 设备 bezel |
| [assets/macos_window.jsx](assets/macos_window.jsx) | 桌面 App mockup | 窗口 chrome + 红绿灯 |
| [assets/browser_window.jsx](assets/browser_window.jsx) | 网页在浏览器里的样子 | URL bar + tab bar |

用法：读取对应 assets 文件内容 -> inline 进 HTML `<script>` 标签 -> slot 进设计。

---

## 预制样例资产（Showcases）

完整索引：[assets/showcases/INDEX.md](assets/showcases/INDEX.md)

8 场景 x 3 风格 = 24 个预制 HTML（HTML 源，AI 可读）。用于设计方向顾问 Phase 3 推荐时，让用户直接看到风格效果。

| 场景 | 目录 | 推荐风格 |
|------|------|----------|
| 公众号封面 | [assets/showcases/cover/](assets/showcases/cover/) | Pentagram / Build / Takram |
| 竖版信息图 | [assets/showcases/infographic/](assets/showcases/infographic/) | Pentagram / Build / Takram |
| 个人主页 | [assets/showcases/website-homepage/](assets/showcases/website-homepage/) | Pentagram / Build / Takram |
| AI 导航站 | [assets/showcases/website-ai-nav/](assets/showcases/website-ai-nav/) | Pentagram / Build / Takram |
| AI 写作工具 | [assets/showcases/website-ai-writing/](assets/showcases/website-ai-writing/) | Pentagram / Build / Takram |
| SaaS 落地页 | [assets/showcases/website-saas/](assets/showcases/website-saas/) | Pentagram / Build / Takram |
| 开发者文档 | [assets/showcases/website-devdocs/](assets/showcases/website-devdocs/) | Pentagram / Build / Takram |

使用方式（设计方向顾问 Phase 4）：
1. 推荐 3 个方向后，立即检查 INDEX.md 找匹配预制样例
2. Read 对应 HTML 源码理解风格视觉特征
3. 展示话术：在启动实时 Demo 之前，先看看这个风格在类似场景的效果

详细 20 风格 + 提示词 DNA：[references/design-styles.md](references/design-styles.md)
场景提示词模板（封面 / 信息图 / PDF / 落地页 / App / 小红书）：[references/scene-templates.md](references/scene-templates.md)

---

## 平台规范路由

完整决策树：[references/design-spec-router.md](references/design-spec-router.md)

5 套平台规范覆盖 5 类目标平台。开工前先看决策树确定用哪套：

| 平台 | 规范 | 适用 |
|------|------|------|
| iOS / iPadOS | [Apple HIG](references/design-specs/apple/) | 苹果生态原生或视觉风格 |
| 字节 / 阿里后台 | [Arco Design](references/design-specs/arco/) | 中后台、复杂表单、密集数据 |
| Microsoft 生态 | [Fluent 2](references/design-specs/fluent2/) | Windows 桌面、键盘鼠标重操作 |
| Android / Google 生态 | [Material Design 3](references/design-specs/material3/) | Android 原生、跨端 Web |
| 微信内打开 | [微信小程序](references/design-specs/wechat-miniprogram/) | 微信生态、含分享 / 支付 / 小程序码 |

---

## References 路由表

| 任务 | 读 |
|------|-----|
| 开工前问问题、定方向 | [references/workflow.md](references/workflow.md) |
| 涉及具体品牌（logo / 产品图 / UI）| [references/core-asset-protocol.md](references/core-asset-protocol.md) |
| 没有 design context 怎么办 | [references/design-context.md](references/design-context.md) |
| 需求模糊要推荐风格方向 | [references/design-direction-advisor.md](references/design-direction-advisor.md) + [references/design-styles.md](references/design-styles.md) |
| 按输出类型查场景模板 | [references/scene-templates.md](references/scene-templates.md) |
| 反 AI slop、内容规范、scale | [references/content-guidelines.md](references/content-guidelines.md) |
| 平台规范选哪套 | [references/design-spec-router.md](references/design-spec-router.md) |
| App / iOS 原型守则 | [references/app-prototype-guide.md](references/app-prototype-guide.md) |
| 原型模板路由 | [references/prototype-templates/](references/prototype-templates/)（完整多屏 / overview / flow demo） |
| 原型交付前点击测试 | [references/click-test-checklist.md](references/click-test-checklist.md) |
| React + Babel 项目 setup | [references/react-setup.md](references/react-setup.md) |
| 做 Tweaks 实时调参 | [references/tweaks-system.md](references/tweaks-system.md) |
| 输出完后验证 | [references/click-test-checklist.md](references/click-test-checklist.md) + [scripts/verify.mjs](scripts/verify.mjs) |
| 设计评审 / 打分 | [references/critique-guide.md](references/critique-guide.md) |
| 参考文档导航索引 | [references/00-index.md](references/00-index.md) |

---

## 跨 Agent 环境适配说明

本 skill 设计为 agent-agnostic——Claude Code、Codex、Cursor、Trae、OpenClaw、Hermes Agent 或任何支持 markdown-based skill 的 agent 都可使用。

- 没有内置 fork-verifier agent：用 [scripts/verify.mjs](scripts/verify.mjs)（Playwright 封装）人工驱动验证
- 没有 asset 注册到 review pane：直接用 agent 的 Write 写文件，用户在自己浏览器 / IDE 打开
- 没有 Tweaks host postMessage：改成纯前端 localStorage 版，详见 [references/tweaks-system.md](references/tweaks-system.md)
- 没有 `window.claude.complete` 免配置 helper：HTML 里要调 LLM 用 mock 或让用户填 API key，详见 [references/react-setup.md](references/react-setup.md)
- 没有结构化问题 UI：对话里用 markdown 清单问，参考 [references/workflow.md](references/workflow.md)

Skill 路径引用均采用相对本 skill 根目录形式（`references/xxx.md`、`assets/xxx.jsx`、`scripts/xxx.mjs`）——agent 或用户按自身安装位置解析，不依赖任何绝对路径。

目录命名注意：本 skill 根目录名是 `huashu-design-master`（与 `name: huashu-design` 略有差异，源于 git 默认分支后缀约定）。在 IDE / agent 中引用路径时，按实际安装的目录名替换前缀，相对路径不变。
