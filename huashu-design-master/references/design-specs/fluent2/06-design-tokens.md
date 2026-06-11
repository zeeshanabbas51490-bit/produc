# Microsoft Fluent 2 - 设计令牌

> 设计令牌是存储的值，用于分配Fluent样式，无需硬编码像素和十六进制代码

## 令牌系统概述

### 什么是设计令牌？

设计令牌是设计系统的构建块，存储样式值如颜色、排版、间距或海拔。

**优势**：
- 单一事实来源
- 一致性保证
- 易于维护
- 平台适配
- 主题支持

### 令牌类型

**全局令牌 (Global Tokens)**：
- 原始值
- 基础构建块
- 无语义
- 可重用

**别名令牌 (Alias Tokens)**：
- 语义化名称
- 上下文特定
- 用途明确
- 引用全局令牌

**组件令牌 (Component Tokens)**：
- 组件特定
- 元素级别
- 状态变体
- 可定制

## 颜色令牌

### Neutral颜色令牌

**表面颜色**：
- `neutralBackground1`: 主背景
- `neutralBackground2`: 次背景
- `neutralBackground3`: 第三背景
- `neutralBackground4`: 第四背景

**文本颜色**：
- `neutralForeground1`: 主文本
- `neutralForeground2`: 次文本
- `neutralForeground3`: 第三文本

**描边颜色**：
- `neutralStroke1`: 主描边
- `neutralStroke2`: 次描边
- `neutralStrokeAccessible`: 可访问描边

### Brand颜色令牌

**背景颜色**：
- `brandBackground`: 品牌背景
- `brandBackground2`: 品牌背景变体

**前景颜色**：
- `brandForeground1`: 品牌前景
- `brandForeground2`: 品牌前景变体

### Semantic颜色令牌

**状态颜色**：
- `statusSuccessBackground1`: 成功背景
- `statusWarningBackground1`: 警告背景
- `statusDangerBackground1`: 危险背景
- `statusDangerForeground1`: 危险前景

## 排版令牌

### 字体家族令牌

**字体家族**：
- `fontFamilyBase`: 基础字体
- `fontFamilyMonospace`: 等宽字体
- `fontFamilyNumeric`: 数字字体

### 字体大小令牌

**大小令牌**：
- `fontSizeBase100`: 10px
- `fontSizeBase200`: 12px
- `fontSizeBase300`: 14px
- `fontSizeBase400`: 16px
- `fontSizeBase500`: 20px
- `fontSizeBase600`: 24px
- `fontSizeHero700`: 28px
- `fontSizeHero800`: 32px
- `fontSizeHero900`: 40px
- `fontSizeHero1000`: 68px

### 字体权重令牌

**权重令牌**：
- `fontWeightRegular`: 400
- `fontWeightMedium`: 500
- `fontWeightSemibold`: 600
- `fontWeightBold`: 700

### 行高令牌

**行高令牌**：
- `lineHeightBase100`: 14px
- `lineHeightBase200`: 16px
- `lineHeightBase300`: 20px
- `lineHeightBase400`: 22px
- `lineHeightBase500`: 26px

## 间距令牌

### 全局间距Ramp

**间距值**：
- `spacingNone`: 0
- `spacingXXS`: 2
- `spacingXS`: 4
- `spacingSNudge`: 6
- `spacingS`: 8
- `spacingMNudge`: 10
- `spacingM`: 12
- `spacingL`: 16
- `spacingXL`: 20
- `spacingXXL`: 24
- `spacingXXXL`: 32
- `spacingXXXXL`: 40

### 组件间距

**内边距**：
- `paddingNone`: 0
- `paddingXS`: 4px
- `paddingS`: 8px
- `paddingM`: 12px
- `paddingL`: 16px
- `paddingXL`: 20px

**外边距**：
- `marginNone`: 0
- `marginXS`: 4px
- `marginS`: 8px
- `marginM`: 12px
- `marginL`: 16px
- `marginXL`: 20px

## 圆角令牌

### 圆角大小

**圆角值**：
- `borderRadiusNone`: 0
- `borderRadiusSmall`: 2px
- `borderRadiusMedium`: 4px
- `borderRadiusLarge`: 6px
- `borderRadiusXL`: 8px
- `borderRadiusXXL`: 12px
- `borderRadiusCircular`: 9999px

### 组件圆角

**控件圆角**：
- `controlBorderRadiusDefault`: 默认控件圆角
- `controlBorderRadiusSmall`: 小控件圆角
- `controlBorderRadiusLarge`: 大控件圆角

## 阴影令牌

### 阴影级别

**低海拔阴影**：
- `shadow2`: 2级阴影
- `shadow4`: 4级阴影
- `shadow8`: 8级阴影
- `shadow16`: 16级阴影

**高海拔阴影**：
- `shadow28`: 28级阴影
- `shadow64`: 64级阴影

### 品牌阴影

**品牌阴影令牌**：
- `brandShadow2`: 品牌阴影2
- `brandShadow4`: 品牌阴影4
- `brandShadow8`: 品牌阴影8
- `brandShadow16`: 品牌阴影16
- `brandShadow28`: 品牌阴影28
- `brandShadow64`: 品牌阴影64

## 描边令牌

### 描边宽度

**宽度值**：
- `strokeWidthThin`: 1px
- `strokeWidthDefault`: 1px
- `strokeWidthThick`: 2px
- `strokeWidthThicker`: 3px

### 描边样式

**样式令牌**：
- `strokeStyleSolid`: 实线
- `strokeStyleDashed`: 虚线
- `strokeStyleDotted`: 点线

## 尺寸令牌

### 组件尺寸

**尺寸值**：
- `sizeSmall`: 小尺寸
- `sizeMedium`: 中尺寸
- `sizeLarge`: 大尺寸
- `sizeExtraLarge`: 超大尺寸

### 触摸目标

**最小尺寸**：
- `touchTargetMinimum`: 44px (iOS/Web)
- `touchTargetMinimumAndroid`: 48px (Android)

## 令牌使用

### 在设计中使用

**Figma变量**：
- 使用Figma变量
- 轻松切换主题
- 保持一致性
- 易于维护

### 在代码中使用

**CSS变量**：
- 使用CSS自定义属性
- 主题切换
- 动态更新
- 平台适配

**JavaScript/TypeScript**：
- 导入令牌对象
- 类型安全
- 自动完成
- 文档支持

## 主题定制

### 创建自定义主题

**步骤**：
1. 定义品牌颜色
2. 生成颜色调色板
3. 覆盖令牌值
4. 应用到应用

**考虑因素**：
- 对比度要求
- 无障碍合规
- 深色模式支持
- 平台适配

### 主题切换

**运行时切换**：
- 动态主题更新
- 用户偏好
- 系统主题跟随
- 平滑过渡

---

**相关文档**：
- [设计基础](./02-foundations.md)
- [平台特性](./05-platforms.md)
- [资源工具](./08-resources.md)
