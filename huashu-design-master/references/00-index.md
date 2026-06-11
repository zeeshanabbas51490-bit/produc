# References 索引

本索引列出 `references/` 目录下所有参考文档，按功能分类。与 [SKILL.md](../SKILL.md) 的 References 路由表同步。

## 核心资产与设计方向

| 文件 | 说明 |
|------|------|
| `core-asset-protocol.md` | 核心资产协议 v1.1——涉及具体品牌时强制 5 步流程：Logo（必）+ 产品图（实体必）+ UI 截图（数字必）+ 色值 + 字体 |
| `design-context.md` | 没有 design context 时的薄 fallback 品位锚点 |
| `design-direction-advisor.md` | 设计方向顾问（Fallback 模式）——需求模糊时推荐 3 个差异化方向，8 Phase 完整流程 |
| `design-styles.md` | 20 种设计哲学详细库 + AI 提示词模板 |
| `scene-templates.md` | 按输出类型（封面 / 信息图等）的场景模板 |

## App / iOS 原型

| 文件 | 说明 |
|------|------|
| `app-prototype-guide.md` | App / iOS 原型专属守则——架构选型、真图优先、交付形态、点击测试、iOS 设备框 |
| `click-test-checklist.md` | Playwright 点击测试 3 项最小清单——进入详情 / 关键标注点 / Tab 切换 |
| `prototype-templates/` | 原型模板路由——三模板决策树（默认 `loan-manage-prototype.html` / `overview.html` / `flow-demo.html`），含同源复用规则 |

## 平台设计规范

完整决策树：[`design-spec-router.md`](design-spec-router.md)。开工前先看决策树确定用哪套，不要 5 套全读。

| 文件 | 说明 |
|------|------|
| `design-spec-router.md` | 5 套规范的快速决策树——按目标平台选哪套、按多端并存场景选哪套 |
| `design-specs/apple/` | Apple HIG（iOS / iPadOS） |
| `design-specs/arco/` | Arco Design（字节 / 阿里后台） |
| `design-specs/fluent2/` | Fluent 2（Microsoft 生态） |
| `design-specs/material3/` | Material Design 3（Android / Google） |
| `design-specs/wechat-miniprogram/` | 微信小程序设计规范 |

## 工作流与内容规范

| 文件 | 说明 |
|------|------|
| `workflow.md` | 开工前问问题、定方向的模板 |
| `content-guidelines.md` | 反 AI slop、内容规范、scale 详细分类 |
| `react-setup.md` | React + Babel 项目 setup、3 条技术红线、常见报错 |
| `tweaks-system.md` | Tweaks 实时调参系统 |
| `verification.md` | 输出完后视觉验证（与 click-test-checklist.md 互补） |
| `critique-guide.md` | 设计评审 / 打分（5 维度评分） |

## 预制样例资产

完整索引：[`assets/showcases/INDEX.md`](../assets/showcases/INDEX.md)。8 场景 x 3 风格 = 24 个 HTML 源（PNG 已清理），设计方向顾问 Phase 4 推荐时调取。

| 场景 | 目录 | 推荐风格 |
|------|------|----------|
| 公众号封面 | [`assets/showcases/cover/`](../assets/showcases/cover/) | Pentagram / Build / Takram |
| 竖版信息图 | [`assets/showcases/infographic/`](../assets/showcases/infographic/) | Pentagram / Build / Takram |
| 个人主页 | [`assets/showcases/website-homepage/`](../assets/showcases/website-homepage/) | Pentagram / Build / Takram |
| AI 导航站 | [`assets/showcases/website-ai-nav/`](../assets/showcases/website-ai-nav/) | Pentagram / Build / Takram |
| AI 写作工具 | [`assets/showcases/website-ai-writing/`](../assets/showcases/website-ai-writing/) | Pentagram / Build / Takram |
| SaaS 落地页 | [`assets/showcases/website-saas/`](../assets/showcases/website-saas/) | Pentagram / Build / Takram |
| 开发者文档 | [`assets/showcases/website-devdocs/`](../assets/showcases/website-devdocs/) | Pentagram / Build / Takram |

## 文档维护

- 更新本索引时同步更新 [SKILL.md「References 路由表」](../SKILL.md) —— 两处保持一致
- 新增 reference 时按上述分类填入对应小节
- 删除 reference 时先检查 SKILL.md 是否有引用，引用方需同步删除

## 目录命名兼容

- 本 skill 根目录名是 `huashu-design-master`（与 `name: huashu-design` 略有差异）。引用路径时用实际安装目录名替换 `huashu-design-master` 前缀，相对路径不变
- IDE / agent 加载时按本地路径解析
