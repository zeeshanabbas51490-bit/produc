# App / iOS 原型专属守则

> 本文档从 SKILL.md 拆分而来，完整流程请参考 SKILL.md 的路由说明。

做 iOS/Android/移动 App 原型时（触发词：「app 原型」「iOS mockup」「移动应用」「做个 app」），以下四条**优先于**通用 placeholder 原则——App 原型是演示场景，静态展示和纯色占位卡缺乏说服力。

### 0. 架构选型（必先决定）

**默认单文件 inline React**——所有 JSX/data/styles 直接写入主 HTML 的 `<script type="text/babel">...</script>` 标签，**禁止**使用 `<script src="components.jsx">` 外部加载。原因：`file://` 协议下浏览器将外部 JS 视为跨域资源并拦截，强制用户启动 HTTP server，违背「双击即可打开」的原型直觉。引用本地图片必须采用 base64 内嵌 data URL，不可假设存在 server 环境。

**允许拆分外部文件的两种情况**：
- (a) 单文件超过 1000 行难以维护 → 拆分为 `components.jsx` + `data.js`，同时提供启动说明（`python3 -m http.server` 命令 + 访问 URL）
- (b) 需要多 subagent 并行编写不同屏幕 → `index.html` + 每屏独立 HTML（`today.html`/`graph.html`...），通过 iframe 聚合，每屏均为自包含单文件

**选型速查**：

| 场景 | 架构 | 交付方式 |
|------|------|----------|
| 单人做 4-6 屏原型（主流） | 单文件 inline | 一个 `.html` 双击开 |
| 单人做大型 App（>10 屏） | 多 jsx + server | 附启动命令 |
| 多 agent 并行 | 多 HTML + iframe | `index.html` 聚合，每屏独立可开 |

### 1. 先找真图，禁止 placeholder 占位

默认主动获取真实图片填充，禁止绘制 SVG、禁止使用纯色占位卡、禁止等待用户要求后再行动。常用渠道：

| 场景 | 首选渠道 |
|------|---------|
| 美术/博物馆/历史内容 | Wikimedia Commons（公共领域）、Met Museum Open Access、Art Institute of Chicago API |
| 通用生活/摄影 | Unsplash、Pexels（免版权） |
| 用户本地已有素材 | `~/Downloads`、项目 `_archive/` 或用户配置的素材库 |

Wikimedia 下载注意事项（本机 curl 走代理 TLS 可能失败，Python urllib 可直接访问）：

```python
# 合规 User-Agent 是硬性要求，否则 429
UA = 'ProjectName/0.1 (https://github.com/you; you@example.com)'
# 用 MediaWiki API 查真实 URL
api = 'https://commons.wikimedia.org/w/api.php'
# action=query&list=categorymembers 批量拿系列 / prop=imageinfo+iiurlwidth 取指定宽度 thumburl
```

**仅当**所有渠道均失败、版权不清晰或用户明确要求时，方可退回诚实 placeholder（仍禁止绘制低质量 SVG）。

**真图诚实性测试**（关键）：取图前评估——「如果去掉这张图，信息是否有损？」

| 场景 | 判断 | 动作 |
|------|------|------|
| 文章/Essay 列表的封面、Profile 页的风景头图、设置页的装饰 banner | 装饰，与内容无内在关联 | **禁止添加**。添加即为 AI slop，等同于紫色渐变 |
| 博物馆/人物内容的肖像、产品详情的实物、地图卡片的地点 | 内容本身，有内在关联 | **必须加** |
| 图谱/可视化背景的极淡纹理 | 氛围，服从内容不抢戏 | 加，但 opacity ≤ 0.08 |

**反例**：为文字 Essay 配 Unsplash「灵感图」、为笔记 App 配 stock photo 模特——均为 AI slop。获取真实图片的权限不等于滥用真实图片的许可。

### 2. 交付形态：overview 平铺 / flow demo 单机——先问用户要哪种

多屏 App 原型有两种标准交付形态，**需先向用户确认需求**，禁止默认选择一种后直接执行：

| 形态 | 何时用 | 做法 | 参考模板 |
|------|--------|------|----------|
| **Overview 平铺**（设计 review 默认）| 用户要看全貌 / 比较布局 / 走查设计一致性 / 多屏并排 | **所有屏并排静态展示**，每屏一台独立设备，内容完整，不需要可点击 | `references/prototype-templates/overview-template.html` |
| **Flow demo 单机** | 用户要演示一条特定用户流程（如 onboarding、购买链路）| 单台设备，内嵌状态管理器，tab bar / 按钮 / 标注点都能点 | `references/prototype-templates/flow-demo-template.html` |
| **完整多屏 App 原型** | 用户要完整产品骨架、主要页面和关键异常状态 | 单文件 React，包含 mock data、共享组件、页面映射、弹窗/错误/空状态 | `references/prototype-templates/full-app-prototype-template.html` |

**路由关键词**：
- 任务里出现「平铺 / 展示所有页面 / overview / 看一眼 / 比较 / 所有屏」→ 走 **overview**
- 任务里出现「演示流程 / 用户路径 / 走一遍 / clickable / 可交互 demo」→ 走 **flow demo**
- 任务里出现「完整原型 / 主要页面 / 多屏 App / 全流程」→ 走 **完整多屏 App 原型**
- 不确定时须询问用户。禁止默认选择 flow demo（实现成本更高，并非所有任务都需要）

**脱敏纪律**：`prototype-templates/` 里的模板是从真实项目结构抽象出的**脱敏模板**。使用时只借结构，不复制真实产品名、内部业务规则、客户名、手机号、真实金额、卡片/账户名称或内部文档路径。

**Overview 平铺的骨架**（每屏独立一台 IosFrame 并排）：

```jsx
<div style={{display: 'flex', gap: 32, flexWrap: 'wrap', padding: 48, alignItems: 'flex-start'}}>
  {screens.map(s => (
    <div key={s.id}>
      <div style={{fontSize: 13, color: '#666', marginBottom: 8, fontStyle: 'italic'}}>{s.label}</div>
      <IosFrame>
        <ScreenComponent data={s} />
      </IosFrame>
    </div>
  ))}
</div>
```

**Flow demo 的骨架**（单台 clickable 状态机）：

```jsx
function AppPhone({ initial = 'today' }) {
  const [screen, setScreen] = React.useState(initial);
  const [modal, setModal] = React.useState(null);
  // 根据 screen 渲染不同 ScreenComponent，传入 onEnter/onClose/onTabChange/onOpen props
}
```

Screen 组件接 callback props（`onEnter`、`onClose`、`onTabChange`、`onOpen`、`onAnnotation`），不硬编码状态。TabBar、按钮、作品卡加 `cursor: pointer` + hover 反馈。

### 3. 交付前跑真实点击测试

静态截图仅能检查 layout，交互 bug 需通过实际点击才能发现。交付前须使用 Playwright 执行 3 项最小点击测试：进入详情 / 关键标注点 / tab 切换。确认 `pageerror` 为 0 后方可交付。Playwright 可通过 `npx playwright` 调用，或按本机全局安装路径（`npm root -g` + `/playwright`）执行。

### 4. 品位锚点（pursue list，fallback 首选）

无 design system 时的默认方向，用于避免 AI slop：

| 维度 | 首选 | 避免 |
|------|------|------|
| **字体** | 衬线 display（Newsreader/Source Serif/EB Garamond）+ `-apple-system` body | 全场 SF Pro 或 Inter——过于接近系统默认，缺乏风格辨识度 |
| **色彩** | 一个有温度的底色 + **单个** accent 贯穿全场（rust 橙/墨绿/深红）| 多色聚类（除非数据确实存在 ≥3 个分类维度） |
| **信息密度·克制型**（默认）| 减少一层容器、减少一个 border、减少一个**装饰性** icon——为内容留出呼吸空间 | 每条卡片均配置无意义的 icon + tag + status dot |
| **信息密度·高密度型**（例外）| 当产品核心卖点是「智能 / 数据 / 上下文感知」时（AI 工具、Dashboard、Tracker、Copilot、番茄钟、健康监测、记账类），每屏需**至少 3 处可见的产品差异化信息**：非装饰性数据、对话/推理片段、状态推断、上下文关联 | 仅放置一个按钮和一个时钟——无法表达 AI 的智能感，与普通 App 无差异 |
| **细节签名** | 留一处「值得截图」的质感：极淡油画底纹 / serif 斜体引语 / 全屏黑底录音波形 | 全局平均用力，导致处处平淡 |

**两条原则同时生效**：
1. 品位 = 一个细节做到 120%，其余做到 80%——并非所有位置都需精致，而是在关键位置足够精致
2. 减法是 fallback 策略，非普适定律——产品核心卖点需要信息密度支撑时（AI / 数据 / 上下文感知类），加法优先于克制。详见下文「信息密度分型」

### 5. iOS 设备框必须用 `assets/ios_frame.jsx`——禁止手写 Dynamic Island / status bar

做 iPhone mockup 时**强制使用** `assets/ios_frame.jsx`。该组件已对齐 iPhone 15 Pro 精确规格：bezel、Dynamic Island（124×36、top:12、居中）、status bar（时间/信号/电池、两侧避让岛、vertical center 对齐岛中线）、Home Indicator、content 区 top padding 均已处理。

**禁止在 HTML 中自行编写**以下任何一项：
- `.dynamic-island` / `.island` / `position: absolute; top: 11/12px; width: ~120; 居中的黑圆角矩形`
- `.status-bar` 及手写的时间/信号/电池图标
- `.home-indicator` / 底部 home bar
- iPhone bezel 的圆角外框 + 黑描边 + shadow

自行编写几乎必然导致位置 bug——status bar 的时间/电池被岛挤压、或 content top padding 计算错误导致第一行内容覆盖在岛下。iPhone 15 Pro 的刘海为**固定 124×36 像素**，status bar 两侧可用宽度极窄，不可凭估算定义。

**用法（严格三步）**：

```jsx
// 步骤 1: Read 本 skill 的 assets/ios_frame.jsx（相对本 SKILL.md 的路径）
// 步骤 2: 把整个 iosFrameStyles 常量 + IosFrame 组件贴进你的 <script type="text/babel">
// 步骤 3: 你自己的屏组件包在 <IosFrame>...</IosFrame> 里，不碰 island/status bar/home indicator
<IosFrame time="9:41" battery={85}>
  <YourScreen />  {/* 内容从 top 54 开始渲染，下边留给 home indicator，你不用管 */}
</IosFrame>
```

**例外**：只有用户明确要求「假装是 iPhone 14 非 Pro 的刘海」「做 Android 不是 iOS」「自定义设备形态」时才绕过——此时读对应 `android_frame.jsx` 或修改 `ios_frame.jsx` 的常量，**不要**在项目 HTML 里另起一套 island/status bar。
