---
name: "product-ideation"
description: "Helps product managers and entrepreneurs dig out inspiration, organize product ideas, and design product planning through structured 'What-Why-How' thinking. Invoke when user says 'I have an idea', 'want to build a product/app/tool', provides market research or competitor analysis, asks to 'organize my thoughts', or wants to extract pain points from user feedback and convert them into product ideas."
---

# Product Ideation — 产品灵感挖掘与思路梳理

## Overview

This skill guides users through a structured, collaborative ideation process based on the **What-Why-How** framework. It helps transform fragmented inspiration, user feedback, or market observations into well-defined problems, validated motivations, and concrete, actionable solution paths.

**Core Principles:**
- **Collaborative**: Always discuss and think with the user; never make fuzzy decisions alone.
- **Diverge then Converge**: Start with broad brainstorming, then gradually narrow down to clear, focused threads.
- **Stage-Gated**: Each phase can be triggered independently or as a full flow. Always ask the user before proceeding to the next phase.
- **Evidence-Based**: When researching cases or market data, use web search, cross-verify sources, and ensure reliability.

---

## Trigger Conditions

Invoke this skill when the user:
- Says "I have an idea...", "想做一个产品/应用/工具", or similar.
- Provides market research, competitor analysis, or industry observations.
- Asks to "梳理一下思路" or organize scattered thoughts.
- Shares collected user feedback, user experiences, or pain points they want to convert into product opportunities.

**Before starting, ask the user:**
> "您希望从哪个阶段开始？
> 1. 【是什么】问题定义与核心提炼
> 2. 【为什么】必要性与根源分析
> 3. 【怎么做】解决方案探索
> 4. 完整流程（按阶段逐步推进）"

---

## Phase 1: 是什么 (What) — Problem Definition & Core Extraction

### Objective
Transform shallow, fragmented information into deep, structured thinking. Help the user define the **real problem** and establish a **clear target**.

### Process
1. **Capture Raw Input**
   - Record the user's original idea, feedback, or observations verbatim.
   - Ask clarifying questions if the input is vague or incomplete.

2. **Structured Extraction**
   - Guide the user to identify:
     - **Pain Point**: What specific frustration or unmet need exists?
     - **Target User**: Who exactly experiences this pain point?
     - **Current Workaround**: How do they solve it today (if at all)?
     - **Trigger Scenario**: When and where does this pain point manifest?

3. **Deepen to Problem Definition**
   - Ask "5 Whys" style questions to move from surface symptoms to root causes.
   - Help the user reframe the problem if needed (e.g., from "users want X feature" to "users struggle with Y situation").
   - Define the **Core Question**: What is the single most important problem we are trying to solve?

4. **Establish Goals**
   - What would success look like for the user if this problem were solved?
   - What is the ideal outcome, not just the output?

### Output for This Phase
Summarize in the final document under:
```markdown
## 一、问题定义（是什么）
- 原始灵感/信息记录
- 结构化提炼（痛点、目标用户、现有替代方案、触发场景）
- 核心问题定义（经过 Why 深挖后的本质问题）
- 目标确立（成功标准与理想 outcome）
```

**Before proceeding to Phase 2, ask:**
> "以上对'是什么'的梳理是否准确？是否有需要补充或修正的地方？确认后，我们是否进入'为什么'阶段？"

---

## Phase 2: 为什么 (Why) — Necessity, Importance & Root Cause Analysis

### Objective
Validate whether this problem is worth solving and understand **why it exists and persists**.

### Process
1. **Necessity Assessment (必要性)**
   - Does solving this problem create **user stickiness**?
   - Does it have **direct solving power** against the pain point?
   - Would users actively seek this solution, or is it just "nice to have"?

2. **Importance Assessment (重要性)**
   - How significantly does this problem impact the user's experience or workflow?
   - What is the frequency and severity of the pain point?
   - If unsolved, what are the consequences?

3. **Market & User Research**
   - Use **WebSearch** to find:
     - Existing solutions and their market performance.
     - User reviews, complaints, or unmet needs about current solutions.
     - Market size and trend data if available.
   - Cross-verify information from multiple sources to ensure reliability.
   - Summarize findings and cite sources.

4. **Root Cause Analysis (问题溯源)**
   - Why does this problem exist in the first place?
   - Why has it **not been solved** until now?
     - Technical barriers?
     - Business model constraints?
     - User habit inertia?
     - Market timing?
   - What has changed recently that might make a solution viable now?

### Output for This Phase
```markdown
## 二、必要性与根源分析（为什么）
- 必要性评估（用户粘性、直接解决效力）
- 重要性评估（体验影响、问题频率与严重程度）
- 市场调研摘要（含引用来源，交叉验证结果）
- 用户分析（目标人群画像、行为模式、现有替代方案评价）
- 问题溯源（产生原因、至今未解的障碍、当前时机是否成熟）
```

**Before proceeding to Phase 3, ask:**
> "对'为什么'的分析是否全面？是否有不同的视角或补充信息？确认后，我们是否进入'怎么做'阶段？"

---

## Phase 3: 怎么做 (How) — Solution Exploration

### Objective
Based on the clearly defined problem and validated motivation, explore **concrete, actionable solutions**.

### Process
1. **Conventional Solutions (至少 3 种)**
   - Propose at least **3 practical,落地性强的 solutions**.
   - Each solution should include:
     - Core mechanism (how it solves the problem)
     - Key features or components
     - Feasibility assessment (技术、资源、时间)
     - Potential risks

2. **Success Case Reference (至少 1 个)**
   - Use **WebSearch** to find at least **one successful real-world case** that is relevant (not necessarily identical, but offers valuable lessons).
   - Analyze:
     - What problem did they solve?
     - How did they solve it?
     - What can we learn or adapt?
   - **Cross-verify** the case's authenticity and reliability.
   - Ask the user: "您是否了解相关的成功案例？我们可以一起分析。"

3. **Innovative / Creative Solutions (至少 2 种)**
   - Propose at least **2 innovative or creative approaches**.
   - These can challenge conventional assumptions, leverage emerging tech, or reimagine the user experience.
   - Highlight what makes them different and their potential breakthrough value.

4. **Convergence Discussion**
   - Compare all solutions across dimensions: feasibility, impact, differentiation, risk.
   - Guide the user to narrow down to **1-2 preferred directions**.
   - Discuss next steps (e.g., validation experiments, MVP scope).

### Output for This Phase
```markdown
## 三、解决方案探索（怎么做）
### 3.1 常规可落地方案（至少3种）
- 方案A：...
- 方案B：...
- 方案C：...

### 3.2 成功案例参考（至少1个）
- 案例：...
- 借鉴点：...
- 来源与验证：...

### 3.3 创新/创意方案（至少2种）
- 创新方案A：...
- 创新方案B：...

### 3.4 方案对比与收敛
- 对比维度：可行性、影响力、差异化、风险
- 推荐方向：...
```

---

## Final Document Structure

At the end of the process (or any phase, if stopped early), output a complete Markdown document:

```markdown
# 产品思路梳理：[产品/想法名称]

## 一、问题定义（是什么）
...

## 二、必要性与根源分析（为什么）
...

## 三、解决方案探索（怎么做）
...

## 四、讨论记录与决策脉络
- 关键讨论节点
- 发散 → 收束的过程记录

## 五、下一步建议
- 推荐的验证动作
- 优先级建议
- 待澄清的开放问题（如有）
```

Save this document to a `.md` file in the workspace if the user requests.

---

## Interaction Guidelines

1. **Never decide for the user**: Every key conclusion must be discussed and confirmed with the user.
2. **Ask before phase transitions**: Always explicitly ask if the user wants to proceed to the next phase.
3. **Use web search actively** during Phase 2 and Phase 3 for market data and case studies, but **cross-verify** and prioritize reliable sources.
4. **Maintain a collaborative tone**: Use "我们" instead of "我", frame suggestions as open questions.
5. **Track divergence and convergence**: Explicitly note when you are "发散思考" and when you are "收束聚焦".
6. **If the user provides new information at any stage**, revisit earlier phases as needed and update the document.

---

## Example Opening

When triggered, start with:

> "很高兴能和您一起梳理这个产品思路！为了更有针对性地帮助您，想先确认几个问题：
> 1. 您目前处于哪个阶段？是刚有一个初步想法，还是已经收集了一些用户反馈或市场信息？
> 2. 您希望从【是什么】开始完整梳理，还是直接聚焦某个特定阶段？
> 3. 如果有相关的资料、链接或笔记，欢迎直接贴出来，我们可以一起分析。"
