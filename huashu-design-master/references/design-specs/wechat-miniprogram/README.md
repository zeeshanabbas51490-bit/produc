# 微信小程序设计规范

> 本文档为微信小程序设计规范的完整索引，供AI参考使用。

## 概述

微信小程序设计指南基于微信小程序轻快的特点拟定，建立在充分尊重用户知情权与操作权的基础之上。旨在微信生态体系内，建立友好、高效、一致的用户体验，同时最大程度适应和支持不同需求，实现用户与小程序服务方的共赢。

## 文档索引

### 核心设计原则

| 文档 | 说明 |
|------|------|
| [01-design-principles.md](./01-design-principles.md) | 设计原则：友好礼貌、清晰明确、便捷优雅、统一稳定 |

### 视觉规范

| 文档 | 说明 |
|------|------|
| [02-visual-specifications.md](./02-visual-specifications.md) | 字体规范、色板系统、间距规范 |

### 交互规范

| 文档 | 说明 |
|------|------|
| [03-navigation.md](./03-navigation.md) | 导航设计：小程序菜单、页面内导航、标签分页 |
| [04-loading-feedback.md](./04-loading-feedback.md) | 加载反馈：启动页、下拉刷新、页面内加载、结果反馈 |
| [05-error-handling.md](./05-error-handling.md) | 异常处理：表单报错、异常状态处理 |

### 组件规范

| 文档 | 说明 |
|------|------|
| [06-components.md](./06-components.md) | WeUI组件库：按钮、表单、对话框、提示等基础组件 |

### 适配规范

| 文档 | 说明 |
|------|------|
| [07-accessibility.md](./07-accessibility.md) | 无障碍设计指南：残障人士适配 |
| [08-elderly-adaptation.md](./08-elderly-adaptation.md) | 适老化设计指南：老年用户群体适配 |
| [09-large-screen-adaptation.md](./09-large-screen-adaptation.md) | 大屏适配指南：PC端和多尺寸屏幕适配 |

### 物料规范

| 文档 | 说明 |
|------|------|
| [10-material-design.md](./10-material-design.md) | 物料设计指引：收银台贴牌、海报、易拉宝等线下物料 |

## 设计原则总览

### 一、友好礼貌
减少无关的设计元素对用户目标的干扰，礼貌地向用户展示程序提供的服务，友好地引导用户进行操作。

### 二、清晰明确
清晰明确地告知用户身在何处、又可以往何处去，确保用户在页面中游刃有余地穿梭而不迷路。

### 三、便捷优雅
充分利用手机特性，让用户便捷优雅的操控界面，减少输入，避免误操作。

### 四、统一稳定
不同页面间保持统一性和延续性，使用一致的控件和交互方式。

## 页面层级结构

WeUI页面元素所属层级（从低到高）：

1. **Content（内容层）**：承载页面主要内容
2. **Navigation（导航层）**：位于内容层之上，承载导航栏等固定元素
3. **Mask（蒙层）**：配合Popout层使用，锁定内容层和导航层操作
4. **Popout（弹出层）**：承载弹窗通知、操作菜单、Toast等弹出内容

## 相关资源

- 官方设计指南：https://developers.weixin.qq.com/miniprogram/design/
- WeUI组件库：https://github.com/Tencent/weui-wxss
- Sketch设计控件库：https://wximg.gtimg.com/shake_tv/mina/WEUI_1_0_161226_Sketch.zip
- Photoshop设计控件库：https://wximg.gtimg.com/shake_tv/mina/WeUI1.0.psd.zip

---

*最后更新：2024年*
