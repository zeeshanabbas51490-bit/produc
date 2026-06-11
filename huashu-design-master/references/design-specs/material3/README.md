# Material Design 3 设计规范文档

> 本文档为AI可读的Material Design 3设计规范整理，基于官方文档 https://m3.material.io/ 爬取整理

## 概述

Material Design 3 (M3) 是Google的开源设计系统，用于构建美观、可用的产品。Material Design 3 enables personal, adaptive, and expressive experiences – from dynamic color and enhanced accessibility, to foundations for large screen layouts and design tokens.

### Material Design 3 Expressive

M3 Expressive是Material 3设计系统的扩展，包含新功能、更新的组件和设计策略，用于创建情感影响力的用户体验。

**核心特性**：
- 表达性组件：15个新或更新的组件
- 强调排版：扩展的M3类型比例，包含新的强调样式
- 运动物理系统：新的、简化的基于弹簧的系统
- 扩展形状库：35种形状，用于添加装饰细节和形状变形

## 文档结构

本规范文档按类型分为以下文件：

### 基础规范
1. **[01-design-principles.md](./01-design-principles.md)** - 设计原则和哲学
   - Material Design哲学
   - 设计系统基础
   - 核心设计理念

### 样式系统
2. **[02-color-system.md](./02-color-system.md)** - 色彩系统
   - 动态颜色系统
   - 颜色角色和令牌
   - 对比度支持
   - 深色主题

3. **[03-typography.md](./03-typography.md)** - 排版系统
   - 类型比例
   - 字体系统
   - 强调样式
   - 可变字体

4. **[04-motion.md](./04-motion.md)** - 动效系统
   - 运动物理系统
   - 弹簧动画
   - 运动方案
   - 过渡模式

5. **[05-shape.md](./05-shape.md)** - 形状系统
   - 形状库
   - 圆角半径
   - 形状变形
   - 形状原则

6. **[06-icons.md](./06-icons.md)** - 图标系统
   - Material Symbols
   - 图标设计
   - 可变字体图标
   - 图标应用

### 组件和布局
7. **[07-components.md](./07-components.md)** - 组件库
   - 按钮组件
   - 导航组件
   - 输入组件
   - 反馈组件
   - 容器组件

8. **[08-layout.md](./08-layout.md)** - 布局和响应式设计
   - 自适应设计
   - 断点系统
   - 面板布局
   - 响应式策略

### 辅助规范
9. **[09-accessibility.md](./09-accessibility.md)** - 无障碍设计
   - 可访问性原则
   - 对比度要求
   - 辅助技术支持
   - 无障碍最佳实践

10. **[10-design-tokens.md](./10-design-tokens.md)** - 设计令牌
    - 令牌系统
    - 引用令牌
    - 系统令牌
    - 组件令牌

## 核心设计原则

### 1. Material作为隐喻 (Material as Metaphor)
Material Design基于"纸墨隐喻"这一核心隐喻展开——将数字界面抽象为具有物理属性的"数字材质"，通过模拟真实世界的光照、层叠、过渡与反馈，建立用户对界面状态变化的直觉理解。

### 2. 大胆、图形、有意 (Bold, Graphic, Intentional)
- **大胆**：使用鲜明的色彩、高对比度的排版和有意留白的空间创造层次感和焦点
- **图形**：通过基础形状和精心设计的图标创造视觉韵律
- **有意**：每个设计决策都应服务于用户需求，避免装饰性元素

### 3. 运动提供意义 (Motion Provides Meaning)
运动应该：
- **有目的性 (Purposeful)**：运动服务于功能，而非装饰
- **连贯性 (Continuous)**：运动应该是流畅和连续的
- **快速 (Fast)**：运动应该足够快速，不阻碍用户操作
- **优雅 (Beautiful)**：运动应该感觉自然和愉悦

### 4. 自适应设计 (Adaptive Design)
Material Design 3强调自适应设计，包括：
- **个人化**：根据用户偏好和设置调整
- **设备适配**：支持手表、手机、折叠屏、平板、桌面和XR设备
- **使用场景**：根据用户操作动态调整界面

## 设计系统组织

Material.io上的设计系统分为三个主要部分：

### Foundations (基础)
基础是任何优秀用户界面的基础，包括：
- 无障碍设计标准
- 内容设计
- 设计令牌
- 交互状态
- 布局模式

### Styles (样式)
样式系统用于应用颜色、类型、图标、运动和形状：
- 色彩系统
- 排版系统
- 图标系统
- 动效系统
- 形状系统

### Components (组件)
组件是创建用户界面的交互式构建块：
- 操作组件（按钮、FAB等）
- 导航组件（导航栏、抽屉等）
- 通信组件（对话框、Snackbar等）
- 选择组件（复选框、单选按钮等）
- 文本输入组件（文本字段等）

## 许可证

所有Material 3内容、指南、图像和资源均在Apache 2.0或CC BY 4.0许可下提供。

## 相关资源

- **官方网站**：https://m3.material.io/
- **Figma设计套件**：https://www.figma.com/community/file/1035203688168086460
- **Material Theme Builder**：https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder
- **Google Fonts图标**：https://fonts.google.com/icons

## 使用建议

### 对于AI使用
1. 本文档结构清晰，按规范类型分类，便于查找特定设计规范
2. 每个文件包含完整的设计原则、参数值和使用指南
3. 不包含代码实现示例，专注于设计规范本身
4. 使用Markdown格式，便于AI解析和理解

### 对于设计师和开发者
1. 可以快速查找特定设计规范的详细要求
2. 了解Material Design 3的最新更新和特性
3. 作为设计决策的参考依据
4. 确保设计符合Material Design标准

---

**文档生成时间**：2026-06-03
**Material Design版本**：Material Design 3 (M3 Expressive)
**数据来源**：https://m3.material.io/
