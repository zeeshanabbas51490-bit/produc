# 原型模板路由

> 用 HTML 写 App / iOS 原型时按本目录的三个模板路由。AI 看到任何原型相关需求先来这里对号入座。

## 三模板决策树

```
用户要写 App / iOS 原型，怎么选模板？
│
├── 没说 / 默认 / "做一个完整原型" / "覆盖主要页面"
│   → 完整多屏 App 原型
│     参考：loan-manage-prototype.html
│     特点：单文件 React，包含 mock data、共享组件、页面映射、
│          弹窗/错误/空状态、内部跳转
│
├── 提到"平铺"/"overview"/"一页看完所有页面"
│   → Overview 平铺展示
│     参考：overview.html
│     特点：单页一次性展示所有页面，无顶部 demo 导航，
│          适合设计评审 + 信息架构走查
│
└── 提到"可交互"/"flow demo"/"点击体验流程"/"演示路径"
    → Flow Demo 单机可点击
      参考：flow-demo.html
      特点：单台设备外框 + 多步流程导航，
           适合演示 onboarding、提交表单、详情查看等关键路径
```

## 三个模板文件

| 文件 | 类型 | 体积 | 用途 |
|------|------|------|------|
| `loan-manage-prototype.html` | 完整多屏 App 原型 | 170+ KB | 默认 / 覆盖主要页面 |
| `overview.html` | Overview 平铺 | 130+ KB | 一页看全所有页面 |
| `flow-demo.html` | Flow Demo 单机 | 150+ KB | 可点击流程演示 |

## 同时给 Overview + Flow Demo 的情况

**当用户一次性需要 overview + flow demo 两个版本，且是同一个产品时**：

1. **优先保证页面同源**：两份文件用相同的 `T / SP / RD / SH / FS / FW` 设计 token、相同的 `MOCK` 数据 schema、相同的组件命名
2. **复用资产**：将可共用的 device frame（`AndroidFrame` / `iOSFrame`）、`Icon` 组件、token 直接复制；禁止"为美观"重写
3. **页面 ID 对齐**：overview.html 里的 `Splash` ↔ flow-demo.html 里的 `Splash` 视觉必须一致，否则用户对照时会困惑
4. **避免漂移**：完成一个版本后再做另一个。如果用户先要 overview、后面要 flow demo，**重新打开 overview 比对**页面映射后再开始编写
5. **共享数据放顶部 const**：两份文件顶部均放置 `MOCK = { ... }`，修改时需同步更新。**禁止**在两份文件中使用同名但内容不同的 `MOCK`

## 使用纪律（必读）

模板文件包含**公司产品示例**（loan-manage、OptiCard India 等），**禁止直接复用**到其他项目交付物。允许：

[允许] 抽取：设计 token 体系（`T` / `SP` / `RD` / `SH` / `FS` / `FW` 命名规范）  
[允许] 抽取：device frame 组件（`AndroidFrame` / `iOSFrame`）  
[允许] 抽取：组件拆分模式（AppBar / Card / ListItem / BottomTab / Modal / EmptyState）  
[允许] 抽取：mock data schema 形态（不是具体值）  
[允许] 抽取：页面 state machine 模式（screens map + setScreen）  
[允许] 抽取：键盘 / 触屏 / 折叠屏 / 横竖屏切换的 React pattern

[禁止] 复用具体产品名 / 业务名（如 loan-manage、OptiCard、Indian rupee format）  
[禁止] 复用 MOCK 数据（人名、手机号、交易金额、客户名）  
[禁止] 复用品牌色（AntD green 10-step 是 Ant Design 体系本身，但用前确认目标设计系统）  
[禁止] 复用具体文案（"Diwali festival" / "Medical emergency" / "+91 98765 43210"）  
[禁止] 直接复制整段 `<script type="text/babel">` 给用户（必须用用户的产品重写）

**正确的使用流程**：

```
1. 读本 README
2. 读目标模板的 HTML（理解结构，不记具体值）
3. 列出提取的：tokens、components、patterns（不包含具体业务）
4. 根据用户需求重写：替换产品名、用户数据、业务规则
5. 使用 Playwright 执行 3 项最小点击测试（references/click-test-checklist.md）
```

## 模板选择速查表

| 用户说 | 用 |
|--------|-----|
| "做一个 App" / "做完整原型" / "覆盖主要页面" | `loan-manage-prototype.html` |
| "所有页面放一起" / "一页看完" / "信息架构走查" | `overview.html` |
| "演示一个流程" / "可点击" / "提交表单" / "演示 onboarding" | `flow-demo.html` |
| "既要看全，又要能点" | `overview.html` + `flow-demo.html`（同源复用见上节） |

## 相关 reference

- App / iOS 原型完整守则：[../app-prototype-guide.md](../app-prototype-guide.md)
- 点击测试清单：[../click-test-checklist.md](../click-test-checklist.md)
- React + Babel 项目规范：[../react-setup.md](../react-setup.md)
- iOS 设备框组件（更纯的可选方案）：[../../assets/ios_frame.jsx](../../assets/ios_frame.jsx)
- Android 设备框组件（更纯的可选方案）：[../../assets/android_frame.jsx](../../assets/android_frame.jsx)
