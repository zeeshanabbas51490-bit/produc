# Material Design 3 - 排版系统

> 使用排版使内容可读和美观

## 排版系统概述

### M3类型比例

Material 3有一个类型比例，包含两组类型样式：**15个基线**和**15个强调**样式。

**类型比例特点**：
- 两组样式遵循相同的比例，从Display Large到Label Small
- 强调样式在表达性更新中添加
- 与基线样式相比，强调样式具有更高的权重和其他细微调整
- 基线和强调样式旨在一起使用

### 类型样式角色

类型样式由五个角色定义：**display、headline、title、body和label**。

这些名称更具描述性，允许更容易地将类型样式与用例匹配。

**Display**：
- 最大和最重的样式
- 用于简短、重要的文本
- 如屏幕标题、英雄时刻

**Headline**：
- 用于强调的标题
- 比display小
- 如部分标题、卡片标题

**Title**：
- 中等强调的标题
- 如列表项标题、应用栏标题

**Body**：
- 较长的文本内容
- 如段落、描述
- 最常用的样式

**Label**：
- 小文本
- 如标签、按钮文本、辅助文本

## 类型比例令牌

### 基线类型样式令牌

每个30种样式都有一个单一令牌，捕获所有默认属性。

**Display样式**：
- `md.sys.typescale.display-large`
- `md.sys.typescale.display-medium`
- `md.sys.typescale.display-small`

**Headline样式**：
- `md.sys.typescale.headline-large`
- `md.sys.typescale.headline-medium`
- `md.sys.typescale.headline-small`

**Title样式**：
- `md.sys.typescale.title-large`
- `md.sys.typescale.title-medium`
- `md.sys.typescale.title-small`

**Body样式**：
- `md.sys.typescale.body-large`
- `md.sys.typescale.body-medium`
- `md.sys.typescale.body-small`

**Label样式**：
- `md.sys.typescale.label-large`
- `md.sys.typescale.label-medium`
- `md.sys.typescale.label-small`

### 强调类型样式令牌

M3类型比例有15个强调类型样式。基线和强调类型样式一起使用，以实现表达性体验。

**Emphasized Display样式**：
- `md.sys.typescale.emphasized.display-large`
- `md.sys.typescale.emphasized.display-medium`
- `md.sys.typescale.emphasized.display-small`

**Emphasized Headline样式**：
- `md.sys.typescale.emphasized.headline-large`
- `md.sys.typescale.emphasized.headline-medium`
- `md.sys.typescale.emphasized.headline-small`

**Emphasized Title样式**：
- `md.sys.typescale.emphasized.title-large`
- `md.sys.typescale.emphasized.title-medium`
- `md.sys.typescale.emphasized.title-small`

**Emphasized Body样式**：
- `md.sys.typescale.emphasized.body-large`
- `md.sys.typescale.emphasized.body-medium`
- `md.sys.typescale.emphasized.body-small`

**Emphasized Label样式**：
- `md.sys.typescale.emphasized.label-large`
- `md.sys.typescale.emphasized.label-medium`
- `md.sys.typescale.emphasized.label-small`

## 强调样式使用

### 组件中使用

当在组件中使用时，强调类型样式可以传达层次或重要性。

**适用场景**：
- 活动或选中的组件
- 未读消息
- 主要操作
- 选中的列表项
- 选中的菜单项

**使用方法**：
- Material组件默认不使用强调类型样式
- 要使用强调类型样式，将基线令牌替换为相同样式的强调令牌
- 例如：
  - 基线：`md.sys.typescale.display-large`
  - 强调：`md.sys.typescale.emphasized.display-large`

### 权重使用

在已经使用权重（如medium、bold）传达层次的文本上使用强调样式。

### 上下文使用

使用强调样式引起对组件特定方面的注意，如选中状态、未读消息或关键交互。

强调上下文和权重可以同时使用。

## 字体系统

### 可变字体

Material Design 3支持可变字体，提供更大的灵活性和表现力。

**Roboto Flex**：
- Google的可变字体
- 支持多个可调轴
- 包括权重、宽度、等级、光学大小等

**Roboto Serif**：
- 衬线可变字体
- 用于编辑和阅读体验
- 支持可变轴

**Roboto Mono**：
- 等宽可变字体
- 用于代码和技术内容
- 支持可变轴

### 可变字体轴

可变字体有多个可调轴，可以创建视觉变化。

**Weight (权重)**：
- 控制字体的粗细
- 范围：100-900
- 100 = 最细，900 = 最粗

**Width (宽度)**：
- 控制字体的宽度
- 范围：通常25%-200%
- 更窄或更宽的字符

**Grade (等级)**：
- 微调权重，而不影响宽度
- 类似于权重，但保持相同的宽度
- 用于细微的视觉调整

**Optical Size (光学大小)**：
- 根据大小优化字体外观
- 小尺寸：更开放的字形
- 大尺寸：更精细的细节

**Slant (倾斜)**：
- 控制倾斜角度
- 0 = 直立
- 正值 = 向右倾斜

### 品牌和普通字体

M3类型比例可以选择在不同大小设置不同的字体。

**品牌字体 (Brand)**：
- 用于较大的类型样式，如Headline和Display
- 专注于表达
- 可以是品牌特定字体

**普通字体 (Plain)**：
- 用于较小的类型样式，如Body和Label
- 专注于可读性
- 通常是无衬线字体

**默认**：
- Roboto是两者的默认字体
- 可以替换为不同的字体以增强品牌表达

## 类型比例自定义

### 自定义类型样式

**步骤**：

1. **更改字体**
   - 更改品牌和普通字体令牌
   - 选择适合品牌的字体

2. **调整属性**
   - 调整行高和字间距以优化外观
   - 避免更改字体大小；这会影响组件渲染和重排
   - 考虑字体的特性（如上升部和下降部）

3. **应用于基线和强调样式**
   - 对基线和强调类型样式重复
   - 尝试保持强调样式视觉一致，如都比基线更宽

**注意事项**：
- 较重的字体可能需要更宽的字间距
- 具有长上升部和下降部的字体需要不同的行高
- 可以进一步调整轴
- 自定义M3类型比例或个别样式可能会阻止您从Material接收排版令牌更新

### 自定义类型比例

当需要与默认不同的大小时，可以自定义类型比例。

**方法**：

1. **添加或删除样式**
   - 根据需要添加新样式
   - 删除未使用的样式
   - 产品可能不需要所有15种默认样式

2. **更改字体**
   - 将Roboto替换为您选择的字体
   - 确保字体支持所需的权重和样式

3. **调整大小**
   - Material Design使用Major Second类型比例，以14为关键基础大小
   - 比例因子：1.125
   - 可以调整个别大小以适应需求

**类型比例类型**：
- Major Second (1.125) - Material默认
- 提供尺寸之间的明显对比
- 避免小差异

### 字体大小单位

**Android**：
- 单位：sp (scale-independent pixels)
- 转换比例：1.0

**Web**：
- 单位：rem (root em)
- 转换比例：0.0625
- 计算：SP_SIZE/16 = rem

**示例转换**：

| Android | Web |
|---------|-----|
| 10sp | 0.625rem |
| 12sp | 0.75rem |
| 14sp | 0.875rem |
| 16sp | 1rem |
| 24sp | 1.5rem |
| 60sp | 3.75rem |

### 字间距单位

**Android**：
- 单位：em
- 计算：(Tracking value in px / font size in sp) = letter spacing

**Web**：
- 单位：rem
- 计算：(Tracking value in px / font size in sp) = letter spacing

**示例**：
- Android: (.2 tracking / 16sp font size) = 0.0125 em
- Web: (.2 tracking / 16px font size) = 0.0125 rem

## 编辑处理

编辑处理使用排版创造视觉冲击力和层次。

### 编辑时刻

**英雄时刻**：
- 使用Display样式
- 大而粗体
- 创造视觉焦点

**标题层次**：
- 使用Headline和Title样式
- 创建清晰的信息层次
- 引导读者

**引用和亮点**：
- 使用较大的样式
- 可能使用不同的字体
- 突出重要内容

### 可变字体的编辑应用

使用可变字体轴创造表达性编辑时刻：

**权重变化**：
- 在标题中使用更重的权重
- 在正文中使用较轻的权重
- 创造对比

**宽度变化**：
- 紧凑标题
- 宽松正文
- 优化空间使用

**等级变化**：
- 微调视觉权重
- 不影响布局
- 细微的视觉调整

## 排版最佳实践

### 可读性

**行长度**：
- 最佳：每行45-75个字符
- 太短：频繁换行，阅读不流畅
- 太长：难以找到下一行

**行高**：
- 正文：1.5倍字体大小
- 标题：可以更紧凑
- 根据字体调整

**段落间距**：
- 至少是行高的1倍
- 清晰分隔段落
- 创建视觉呼吸空间

### 层次结构

**视觉层次**：
- 使用大小、权重和颜色
- 重要信息应该突出
- 次要信息应该适当弱化

**信息层次**：
- 标题 → 副标题 → 正文
- 清晰的阅读流程
- 逻辑分组

**对比度**：
- 确保文本和背景之间的对比度
- WCAG AA：至少4.5:1
- 大文本：至少3:1

### 一致性

**样式一致性**：
- 使用定义的类型样式
- 避免任意大小
- 保持一致性

**用法一致性**：
- 相同类型的内容使用相同的样式
- 如所有标题使用title-large
- 创建可预测的体验

**字体一致性**：
- 限制字体数量
- 通常2-3种字体
- 品牌字体 + UI字体

### 响应式排版

**大小调整**：
- 根据屏幕大小调整
- 移动设备：较小的样式
- 桌面：较大的样式

**行长度控制**：
- 使用max-width限制
- 确保最佳阅读体验
- 响应容器大小

**字体切换**：
- 可以在不同设备使用不同字体
- 优化可读性
- 考虑性能

## 排版令牌结构

### 令牌组成

每个类型样式令牌包含多个属性：

**字体属性**：
- `font` - 字体家族
- `weight` - 字重
- `size` - 字体大小
- `line-height` - 行高
- `tracking` - 字间距

### 令牌示例

**Display Large**：
```
md.sys.typescale.display-large
  font: Roboto
  weight: 400 (Regular)
  size: 57sp
  line-height: 64sp
  tracking: -0.25sp
```

**Body Medium**：
```
md.sys.typescale.body-medium
  font: Roboto
  weight: 400 (Regular)
  size: 14sp
  line-height: 20sp
  tracking: 0.25sp
```

**Label Large**：
```
md.sys.typescale.label-large
  font: Roboto
  weight: 500 (Medium)
  size: 14sp
  line-height: 20sp
  tracking: 0.1sp
```

## 排版系统更新

### 2025年5月：更新的M3类型比例

**强调样式**：
- 添加了15个强调类型样式
- 更高的权重和其他调整
- 用于选择、操作、标题和其他编辑处理

**Roboto Flex**：
- 可以单独使用以显示一系列情感状态
- 尚未成为M3类型比例的一部分

### 可变字体支持

**Roboto Flex、Roboto Serif和Roboto Mono**：
- 流体范围的轴，如权重
- 跨所有光学大小
- 更多控制表达

### 样式角色

类型样式由五个角色定义：display、headline、title、body和label。

这些名称更具描述性，允许更容易地将类型样式与用例匹配。

## 资源和工具

### 设计资源

**Figma设计套件**：
- 完整的类型比例
- 可自定义的样式
- 与代码同步

**Google Fonts**：
- Roboto Flex
- Roboto Serif
- Roboto Mono
- 其他Material兼容字体

### 开发资源

**Android**：
- Jetpack Compose
- Material Components for Android
- 支持可变字体

**Flutter**：
- Material Design 3支持
- Typography类
- 可自定义类型比例

**Web**：
- CSS自定义属性
- Material Web Components
- 可变字体支持

---

**相关文档**：
- [设计令牌](./10-design-tokens.md)
- [色彩系统](./02-color-system.md)
- [无障碍设计](./09-accessibility.md)
