# Apple Human Interface Guidelines 设计规范文档

> 本文档为AI可读的Apple Human Interface Guidelines设计规范整理，基于官方文档 https://developer.apple.com/design/human-interface-guidelines/ 爬取整理

## 概述

Apple Human Interface Guidelines (HIG) 提供指导和最佳实践，帮助你为任何Apple平台设计出色的体验。HIG是Apple的官方设计文档，用于构建在每个平台上都能原生感觉的应用和游戏。

### 核心设计原则

Apple设计基于三个核心原则：

#### 1. Hierarchy (层次结构)

建立清晰的视觉层次，控件和界面元素提升并区分其下方的内容。

**关键要点**：
- 清晰的视觉层次帮助用户理解内容的重要性
- 控件和导航元素应该在视觉上与内容区分
- 使用高度、阴影和视觉权重建立层次

#### 2. Harmony (和谐)

与硬件和软件的同心设计对齐，在界面元素、系统体验和设备之间创造和谐。

**关键要点**：
- 界面元素应该与硬件设计协调
- 同心圆设计创造视觉一致性
- 设备间的和谐体验

#### 3. Consistency (一致性)

采用平台约定，保持一致的设计，在窗口大小和显示器间持续适应。

**关键要点**：
- 遵循平台特定的设计约定
- 保持跨设备的一致体验
- 适应不同的屏幕尺寸和分辨率

## 文档结构

本规范文档按类型分为以下文件：

### 设计基础
1. **[01-design-principles.md](./01-design-principles.md)** - 设计原则和哲学
   - Apple设计哲学
   - 核心设计原则
   - 设计思维

2. **[02-foundations.md](./02-foundations.md)** - 设计基础
   - 颜色系统
   - 排版系统
   - 布局系统
   - 材质和动效

### 组件和交互
3. **[03-components.md](./03-components.md)** - 组件库
   - 内容组件
   - 导航组件
   - 选择和输入组件
   - 状态和反馈组件

4. **[04-patterns.md](./04-patterns.md)** - 交互模式
   - 导航模式
   - 数据输入模式
   - 反馈模式
   - 常见用户流程

### 平台特性
5. **[05-platforms.md](./05-platforms.md)** - 平台特性
   - iOS/iPadOS特性
   - macOS特性
   - watchOS特性
   - tvOS特性
   - visionOS特性

### 输入和技术
6. **[06-inputs.md](./06-inputs.md)** - 输入方法
   - 触摸和手势
   - 键盘和指针设备
   - Apple Pencil
   - 语音和眼睛追踪

7. **[07-technologies.md](./07-technologies.md)** - 技术集成
   - Liquid Glass
   - SF Symbols
   - 系统技术集成
   - 无障碍技术

### 辅助规范
8. **[08-accessibility.md](./08-accessibility.md)** - 无障碍设计
   - VoiceOver支持
   - 动态类型
   - 对比度要求
   - 辅助技术

9. **[09-best-practices.md](./09-best-practices.md)** - 最佳实践
   - App Store审核指南
   - 设计资源
   - 常见设计错误
   - 设计决策

## HIG组织结构

### 六大支柱

Apple HIG组织为六个主要支柱：

#### 1. Platforms (平台)
每个Apple平台都有独特的设计考虑：
- **iOS**: 触摸优先、多点触控、手势导航
- **iPadOS**: 大屏幕、Apple Pencil、多任务
- **macOS**: 键盘鼠标、窗口管理、菜单栏
- **watchOS**: 快速查看、Digital Crown、紧凑布局
- **tvOS**: 远程控制、焦点导航、远距离观看
- **visionOS**: 空间计算、眼睛和手势、沉浸体验

#### 2. Foundations (基础)
视觉和感官体验的核心：
- **Color**: 颜色系统、语义颜色、深色模式
- **Typography**: San Francisco字体、动态类型
- **Layout**: 安全区域、布局边距、响应式设计
- **Materials**: 材质效果、Liquid Glass
- **Motion**: 动画、过渡、反馈

#### 3. Patterns (模式)
常见设计挑战的最佳实践解决方案：
- **Navigation**: 导航模式、信息架构
- **Searching**: 搜索体验、结果展示
- **Onboarding**: 引导流程、首次体验
- **Settings**: 设置界面、偏好管理

#### 4. Components (组件)
UI的功能构建块：
- **Buttons**: 按钮样式、交互状态
- **Bars**: 导航栏、标签栏、工具栏
- **Views**: 列表、集合、详情视图
- **Controls**: 开关、滑块、选择器

#### 5. Inputs (输入)
人们与设备交互的方式：
- **Gestures**: 触摸手势、多点触控
- **Keyboards**: 物理键盘、软件键盘
- **Pointing Devices**: 鼠标、触控板
- **Special Inputs**: Apple Pencil、Digital Crown

#### 6. Technologies (技术)
系统级功能集成：
- **Widgets**: 小组件、实时活动
- **Notifications**: 通知、推送
- **Sharing**: 分享、协作
- **System Services**: iCloud、Apple Pay

## 最新更新 (2026)

### Liquid Glass

Liquid Glass是Apple平台的新动态材质，结合玻璃的光学特性和流动感。

**特性**：
- 动态响应各种因素
- 为控件和导航元素形成独特的功能层
- 影响界面的外观、感觉和运动
- 帮助将焦点带到底层内容

**应用**：
- 标准组件自动采用
- 导航栏、标签栏、工具栏
- 按钮、滑块、开关
- 菜单、弹出框、工作表

### SF Symbols 7

SF Symbols是Apple的系统图标库，最新版本包含新特性：

**新特性**：
- **Draw**: 绘制模式
- **Variable Draw**: 可变绘制
- **New Annotation**: 新注释功能
- **Enhanced Magic Replace**: 增强魔法替换

### 新设计系统

Apple引入了全新的设计系统，包括：

**应用图标**：
- 动态和表达性设计
- 图标网格更新
- 标准化图标
- 图层化设计
- 多种外观变体（浅色、深色、清晰、着色）

**控件**：
- 刷新的外观
- 交互时的生命感
- 更圆润的形式
- 超大尺寸选项

**导航**：
- Liquid Glass应用于顶层
- 标签栏和侧边栏浮动
- 清晰的导航层次

## 设计资源

### 官方资源

**Apple Design Resources**：
- Figma和Sketch模板
- 颜色指南
- SF Symbols
- 应用图标模板

**Icon Composer**：
- 构建应用图标
- 应用实时动态属性
- 预览系统效果

**设计视频**：
- WWDC设计会议
- 设计基础
- 平台特定指南

### 开发资源

**SwiftUI**：
- 声明式UI框架
- 自动采用新设计
- 跨平台支持

**UIKit**：
- iOS原生框架
- 标准组件
- 自定义能力

**AppKit**：
- macOS原生框架
- 窗口和视图管理
- 系统集成

## 使用建议

### 对于AI使用

1. **结构清晰**：按规范类型分类，便于查找特定设计规范
2. **完整内容**：每个文件包含完整的设计原则、参数值和使用指南
3. **无代码示例**：专注于设计规范本身，不包含具体代码实现
4. **Markdown格式**：便于AI解析和理解

### 对于设计师和开发者

1. **快速查找**：可以快速查找特定设计规范的详细要求
2. **平台适配**：了解每个平台的独特设计考虑
3. **App Store准备**：确保设计符合App Store审核要求
4. **无障碍合规**：确保应用对所有用户可访问

## App Store审核

### HIG与App Store审核指南

**重要区别**：
- HIG：设计和UX标准，构建优秀界面
- App Store审核指南：政策规则，管理应用允许做什么

**审核重点**：
- 可用性和无障碍原则
- 导航模式
- 触摸目标大小
- 系统集成

**违规后果**：
- 用户困惑和负面评价
- App Store拒绝
- 支持工单增加

## 相关链接

- **官方HIG**：https://developer.apple.com/design/human-interface-guidelines/
- **Apple Design Resources**：https://developer.apple.com/design/resources/
- **SF Symbols**：https://developer.apple.com/sf-symbols/
- **Icon Composer**：https://developer.apple.com/icon-composer/
- **设计视频**：https://developer.apple.com/videos/design/

---

**文档生成时间**：2026-06-03
**Apple HIG版本**：2026 (Liquid Glass)
**数据来源**：https://developer.apple.com/design/
