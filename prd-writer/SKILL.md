---
name: prd-writer
description: 撰写产品需求文档(PRD)。触发条件：用户提到"需求文档"、"PRD"、"产品需求"、"写需求"、"feature list"等关键词。输出结构化 PRD 文档，可对接 huashu-design skill 生成高保真原型。
---
# PRD Writer
产品需求文档撰写工作流。专注于需求分析、功能规划、文档输出。

## 核心原则

1. **专注 PRD**：本 skill 专注于需求文档撰写，不生成原型
2. **交互确认**：每个阶段结束后等待用户确认
3. **协作接口**：PRD 完成后可对接 huashu-design skill 生成原型

## 工作流程

### 阶段1：需求采集

整理用户输入（会议记录/需求描述）为结构化格式：
```
## 核心业务流程
- 🔴 P0 功能名称：功能描述
## 用户端功能
- 🟡 P1 功能名称：功能描述
## 管理端功能
- 🟢 P2 功能名称：功能描述
```
优先级：🔴 P0（必须）/ 🟡 P1（重要）/ 🟢 P2（优化）

详细 prompt 模板见 [references/prompts.md](references/prompts.md)

**[检查点1]** 展示提取结果，询问用户：
- "我理解的核心需求是否正确？"
- "是否有遗漏的重要功能？"
- 等待用户确认后再进入下一阶段

### 阶段2：Feature List

按模块组织功能表格，使用 [references/feature-list-template.md](references/feature-list-template.md)

**完整性检查**：主动指出缺失环节（如有"加购物车"但没"购物车编辑"）

**[检查点2]** 发现缺失项时询问：
- "检测到可能缺失的功能：购物车编辑、订单取消，是否补充？"
- 等待用户确认

### 阶段3：PRD 文档

使用 [references/prd-template.md](references/prd-template.md) 生成完整 PRD。

**[检查点3]** 展示 PRD 摘要，询问用户：
- "PRD 已生成，核心模块包括：X、Y、Z，是否需要调整？"
- 等待用户确认

### 阶段4：质量审查

完成后以四角色审视，详见 [references/quality-checklist.md](references/quality-checklist.md)：
1. **技术负责人**：实现难度、性能、安全
2. **挑剔用户**：操作便捷性、流程合理性
3. **运营负责人**：数据分析、营销推广
4. **测试工程师**：异常场景、边界问题

**[检查点4]** 展示审查问题，询问用户：
- "技术负责人提出 3 个问题，是否采纳建议？"
- "运营负责人建议补充埋点需求，是否添加？"
- 等待用户确认后更新 PRD

### 阶段5：设计参考推荐（可选）

PRD 完成后，可提供设计参考推荐（非原型生成）：

```bash
# 推荐设计风格
python3 scripts/ui-ux-pro-max/search.py "<产品类型>" --design-system -p "项目名"

# 推荐配色方案
python3 scripts/ui-ux-pro-max/search.py "modern elegant" --domain color

# 推荐字体配对
python3 scripts/ui-ux-pro-max/search.py "professional" --domain typography
```

可用 domain: `style`, `color`, `typography`, `ux`, `product`, `landing`, `chart`

**[检查点5]** 展示设计推荐，询问用户：
- "推荐设计风格：Minimalism，是否满意？"
- "是否需要生成高保真原型？"

### 阶段6：原型交接（可选）

如用户需要原型，对接 huashu-design skill：

**方式1：自动触发**
```
调用 huashu-design skill，传入：
- PRD 文档路径
- 核心页面列表（按优先级）
- 设计参考（如有）
```

**方式2：手动交接**
告知用户：
```
PRD 已完成，建议使用 huashu-design skill 生成高保真原型。

可参考以下页面优先级：
1. 首页（P0）
2. 商品详情页（P0）
3. 购物车（P1）

设计参考已保存至 design-reference.md
```

## 输出文件

- `feature_list.md` - 功能清单
- `PRD.md` - 完整需求文档
- `design-reference.md` - 设计参考推荐（可选）

## 与 huashu-design 协作

本 skill 专注于 PRD 撰写，原型生成由 huashu-design skill 负责：

| prd-writer | huashu-design |
|-----------|---------------|
| 需求采集 | 设计方向顾问 |
| Feature List | 设计变体 |
| PRD 文档 | 高保真原型 |
| 四角色审查 | 设计评审 |
| 设计参考推荐 | 设计系统应用 |

协作流程：
1. prd-writer 输出 PRD 文档
2. huashu-design 读取 PRD 作为设计上下文
3. huashu-design 生成高保真原型
