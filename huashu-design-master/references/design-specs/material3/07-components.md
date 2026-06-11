# Material Design 3 - 组件库

> 组件是创建用户界面的交互式构建块

## 组件库概述

组件可以按目的组织成类别：**Action、Containment、Communication、Navigation、Selection和Text Input**。

## Action Components (操作组件)

### Buttons (按钮)

按钮提示UI中的大多数操作。

**类型**：
- **Filled Button (填充按钮)**：主要操作，最高强调
- **Tonal Button (色调按钮)**：次要操作，中等强调
- **Outlined Button (轮廓按钮)**：可选操作，低强调
- **Text Button (文本按钮)**：最低强调，如对话框操作

**状态**：
- Enabled (启用)
- Disabled (禁用)
- Hover (悬停)
- Focus (聚焦)
- Press (按下)

### Button Groups (按钮组)

按钮组组织按钮并在它们之间添加交互。

**用途**：
- 相关操作分组
- 切换选项
- 工具栏

### Floating Action Button (FAB)

浮动操作按钮帮助人们采取主要操作。

**类型**：
- **FAB**：标准浮动操作按钮
- **Small FAB**：小尺寸FAB
- **Large FAB**：大尺寸FAB
- **Extended FAB**：扩展FAB，包含文本标签

### FAB Menu

FAB菜单从FAB打开以显示多个相关操作。

**特点**：
- 从单个FAB展开
- 显示多个操作选项
- 快速访问相关功能

### Icon Buttons (图标按钮)

图标按钮帮助人们通过单击采取操作。

**类型**：
- **Standard Icon Button**：标准图标按钮
- **Filled Icon Button**：填充图标按钮
- **Filled Tonal Icon Button**：填充色调图标按钮
- **Outlined Icon Button**：轮廓图标按钮

### Segmented Buttons (分段按钮)

分段按钮帮助人们选择选项、切换视图或排序元素。

**特点**：
- 多个选项分组
- 单选或多选
- 类似传统分段控件

### Split Buttons (拆分按钮)

拆分按钮打开菜单以为人们提供与操作相关的更多选项。

**特点**：
- 主要操作 + 下拉菜单
- 相关操作访问
- 节省空间

## Navigation Components (导航组件)

### Navigation Bar (导航栏)

导航栏让人们在较小设备上切换UI视图。

**特点**：
- 底部定位
- 3-5个目的地
- 图标 + 标签
- 手势导航支持

### Navigation Drawer (导航抽屉)

导航抽屉让人们在较大设备上切换UI视图。

**类型**：
- **Standard Drawer**：标准抽屉，始终可见
- **Modal Drawer**：模态抽屉，临时覆盖
- **Bottom Drawer**：底部抽屉，移动设备

### Navigation Rail (导航轨道)

导航轨道让人们在中等尺寸设备上切换UI视图。

**特点**：
- 侧边定位
- 垂直布局
- 图标 + 可选标签
- 扩展支持

### App Bars (应用栏)

应用栏放置在屏幕顶部，帮助人们导航产品。

**类型**：
- **Top App Bar**：顶部应用栏
  - Small
  - Medium
  - Large
- **Bottom App Bar**：底部应用栏

### Tabs (标签页)

标签页组织跨不同屏幕和视图的内容。

**类型**：
- **Primary Tabs**：主要标签页
- **Secondary Tabs**：次要标签页

## Communication Components (通信组件)

### Dialogs (对话框)

对话框在用户流程中提供重要提示。

**类型**：
- **Alert Dialog**：警报对话框
- **Simple Dialog**：简单对话框
- **Confirmation Dialog**：确认对话框
- **Full-screen Dialog**：全屏对话框

### Snackbar

Snackbar在屏幕底部显示有关应用进程的简短更新。

**特点**：
- 短暂显示
- 可包含操作
- 自动消失
- 可撤销

### Badges (徽章)

徽章在导航项和图标上显示通知、计数或状态信息。

**类型**：
- **Dot Badge**：点徽章
- **Count Badge**：计数徽章

### Progress Indicators (进度指示器)

进度指示器实时显示进程状态。

**类型**：
- **Linear Progress Indicator**：线性进度指示器
- **Circular Progress Indicator**：圆形进度指示器
- **Determinate**：确定进度（显示百分比）
- **Indeterminate**：不确定进度（动画）

### Loading Indicator (加载指示器)

加载指示器显示短等待时间的进程进度。

**特点**：
- 短暂显示
- 通常不确定
- 简单动画

## Containment Components (容器组件)

### Cards (卡片)

卡片显示有关单个主题的内容和操作。

**类型**：
- **Filled Card**：填充卡片
- **Outlined Card**：轮廓卡片
- **Elevated Card**：提升卡片

### Lists (列表)

列表是文本和图像的连续垂直索引。

**类型**：
- **One-line List**：单行列表
- **Two-line List**：双行列表
- **Three-line List**：三行列表

### Bottom Sheets (底部抽屉)

底部抽屉显示锚定在屏幕底部的次要内容。

**类型**：
- **Standard Bottom Sheet**：标准底部抽屉
- **Modal Bottom Sheet**：模态底部抽屉
- **Expanding Bottom Sheet**：扩展底部抽屉

### Side Sheets (侧边抽屉)

侧边抽屉显示锚定在屏幕侧边的次要内容。

**类型**：
- **Standard Side Sheet**：标准侧边抽屉
- **Modal Side Sheet**：模态侧边抽屉

### Carousel (轮播)

轮播显示可以滚动到屏幕上和屏幕外的项目集合。

**特点**：
- 水平滚动
- 项目对齐
- 可配置可见项目数

## Selection Components (选择组件)

### Checkbox (复选框)

复选框让用户从列表中选择一个或多个项目，或打开或关闭项目。

**状态**：
- Unchecked (未选中)
- Checked (选中)
- Indeterminate (不确定)

### Radio Button (单选按钮)

单选按钮让人们从一组选项中选择一个选项。

**特点**：
- 单选
- 互斥选项
- 通常成组使用

### Switch (开关)

开关切换项目的选择打开和关闭。

**状态**：
- Off (关闭)
- On (打开)

### Chips (芯片)

芯片帮助人们输入信息、进行选择、过滤内容或触发操作。

**类型**：
- **Assist Chip**：辅助芯片
- **Filter Chip**：过滤芯片
- **Input Chip**：输入芯片
- **Suggestion Chip**：建议芯片

### Sliders (滑块)

滑块允许用户从值范围中进行选择。

**类型**：
- **Continuous Slider**：连续滑块
- **Discrete Slider**：离散滑块
- **Range Slider**：范围滑块

## Text Input Components (文本输入组件)

### Text Fields (文本字段)

文本字段让用户将文本输入UI。

**类型**：
- **Filled Text Field**：填充文本字段
- **Outlined Text Field**：轮廓文本字段

**变体**：
- Single-line (单行)
- Multi-line (多行)
- Text area (文本区域)

### Search (搜索)

搜索让人们输入关键词或短语以获取相关信息。

**特点**：
- 搜索输入
- 建议列表
- 搜索历史
- 语音搜索支持

### Date Pickers (日期选择器)

日期选择器让人们选择日期或日期范围。

**类型**：
- **Calendar Date Picker**：日历日期选择器
- **Input Date Picker**：输入日期选择器
- **Date Range Picker**：日期范围选择器

### Time Pickers (时间选择器)

时间选择器帮助人们选择和设置特定时间。

**类型**：
- **Dial Time Picker**：表盘时间选择器
- **Input Time Picker**：输入时间选择器

## Other Components (其他组件)

### Menus (菜单)

菜单在临时表面上显示选择列表。

**类型**：
- **Dropdown Menu**：下拉菜单
- **Exposed Dropdown Menu**：暴露下拉菜单
- **Context Menu**：上下文菜单

### Toolbars (工具栏)

工具栏显示与当前页面相关的常用操作。

**特点**：
- 操作按钮组
- 可包含FAB
- 可滚动

### Divider (分隔线)

分隔线是在列表或其他容器中分组内容的细线。

**类型**：
- **Full-width Divider**：全宽分隔线
- **Inset Divider**：插入分隔线
- **Middle Divider**：中间分隔线

### Tooltips (工具提示)

工具提示显示简短标签或消息。

**特点**：
- 悬停触发
- 短暂显示
- 补充信息

## 组件状态

### 交互状态

所有交互组件都支持以下状态：

**Enabled (启用)**：
- 组件正常工作
- 可以交互
- 默认状态

**Disabled (禁用)**：
- 组件不可用
- 不能交互
- 视觉弱化

**Hover (悬停)**：
- 鼠标悬停在组件上
- 指示可交互
- 视觉反馈

**Focus (聚焦)**：
- 组件获得焦点
- 键盘导航
- 清晰指示

**Pressed (按下)**：
- 组件被按下
- 触摸或点击
- 即时反馈

**Dragged (拖动)**：
- 组件被拖动
- 可移动元素
- 视觉反馈

## 组件设计原则

### 一致性

**视觉一致性**：
- 使用一致的颜色、排版和形状
- 保持间距一致
- 确保品牌识别度

**行为一致性**：
- 组件行为应该可预测
- 交互模式一致
- 状态变化清晰

### 可访问性

**触摸目标**：
- 最小48x48dp触摸区域
- 足够的间距
- 防止误触

**键盘导航**：
- 所有交互可通过键盘访问
- 清晰的焦点指示
- 逻辑Tab顺序

**辅助技术**：
- 适当的ARIA标签
- 屏幕阅读器支持
- 语义化HTML

### 响应式

**自适应大小**：
- 根据屏幕大小调整
- 触摸与鼠标优化
- 不同设备适配

**布局适应**：
- 组件可以重新排列
- 响应容器大小
- 保持可用性

## 组件使用指南

### 选择组件

**考虑上下文**：
- 操作重要性
- 空间限制
- 用户期望

**强调层次**：
- 主要操作：高强调组件
- 次要操作：中等强调组件
- 辅助操作：低强调组件

### 组合组件

**避免过度组合**：
- 不要嵌套太多组件
- 保持简洁
- 确保清晰

**保持一致性**：
- 使用一致的组合模式
- 建立设计模式
- 创建可预测体验

---

**相关文档**：
- [色彩系统](./02-color-system.md)
- [排版系统](./03-typography.md)
- [布局系统](./08-layout.md)
