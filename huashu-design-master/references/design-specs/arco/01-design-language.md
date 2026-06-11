# 01 — Design Language

> Source: `https://arco.design/docs/en-US/spec/introduce`, `…/values-of-arcodesign`, `…/philosophy`

## 1. Introduction

- **ArcoDesign** is short for "a set of design system".
- It is an enterprise-level product design system upgraded from **Byte Design** (ByteDance internal design system).
- The objective of ArcoDesign is to **solve experience problems** that occur when using a generic design system and to **provide guiding principles** for product design to address business problems.
- It promotes cooperation between design and R&D, and serves as the **shared language** between them.
- It is mainly constructed and maintained by **UED designers and developers**.
- It primarily serves **experience design and technical realization in middle and back-end products of ByteDance**.

## 2. Design Language — "Pragmatic Romanticism"

The single sentence that frames the entire system:

> **Pragmatism = Empathy. Romanticism = Imagination.**

- **Pragmatism** allows the design system to **solve most needs** to greatly improve efficiency. Designers and developers can then do more "romantic" things — innovative, imaginative outcomes.
- On the product side, the team can not only build basic functions pragmatically through the design system, but also use it to **configure romantic product pursuits**.
- Romanticism and pragmatism are **not contradictory** — they are complementary and influence the design direction together.

### Working Mode ArcoDesign Tries to Establish

1. Use the design system pragmatically to cover 80% of common needs efficiently.
2. Free up design / engineering capacity to invest in the remaining 20% — the "romantic" innovation that requires bespoke design.

## 3. Design Values — Four Pillars

ArcoDesign is based on four design values: **Clear · Consistent · Rhythmic · Open**, and tries to establish a pragmatic-and-romantic working style.

### 3.1 Clear — "Clear direction improves efficiency"

- The improvement of efficiency is the basis of pragmatism.
- In design: **reduce uncertain factors and the number of user judgments**; clarify the information hierarchy and orientation; make the purpose of user operations clearer.
- The clear design system enables **intuitive product operation and one-step process**; clear information transmission and clear expression enable users to **quickly understand and make judgments in a very short time**.

### 3.2 Consistent — "Consistent design creates brand trust"

- Brand consistency is the **goal** of pragmatism.
- Highly consistent style specification, operation process and presentation act as a unified design standard, reflecting the **sense of brand and trust** of the product.
- A high-standard, consistent design system brings users a sense of brand trust and can also **reduce the cost of repeated learning** for users through consistent repetition.

### 3.3 Rhythmic — "The beating rhythm builds the beauty of ByteDance"

- The rhythm of design is the **romance of ByteDancer**.
- The rhythm in the use of the product reflects user habits. Rhythmic design makes users **operate naturally, reducing the burden of understanding and memorizing**.
- The design system has the same beauty of rhythm as **music composition**: the layout of each information module, and the **law of repetition and contrast** between elements, constitute the beauty of rhythm in UI design.
- A pleasant rhythm allows users to **easily complete tasks according to their habits**.

### 3.4 Open — "Openness and inclusiveness serve as the way of problem solving"

- Only an **inclusive and open system** can solve problems romantically.
- It is difficult to cover the complex business scenarios of middle and back-end products with a fixed design system.
- The design system needs to be **flexibly adjusted within a configurable range** and **evolve appropriate design models and interactive forms**, based on functions and scenarios.

## 4. Design Philosophy — 8 Rhetorical Principles

> "Design philosophy is equivalent to the rhetoric in the entire language system. It provides us with a patterned thinking structure in the actual word composition, which helps to enrich the language system."
>
> Pragmatic romanticism describes the language. **Clear + Consistent = pragmatism direction**. **Rhythmic + Open = romanticism direction**.

The 8 rhetoric principles to apply, each with a positive ("Feedback Timely") and a negative ("Errors as codes") illustration in the spec:

### 4.1 Feedback Timely (及时反馈)
- The system should let users know the current status and give **corresponding feedback in time**.
- Each interaction must have a visible response (hover, focus, click, loading, success, error).

### 4.2 Close to Reality (贴近现实)
- The system should use the **language, vocabulary, phrases and concepts familiar to users**, not internal terminology.
- Follow the habits in the real world; ensure the information conforms to the logic of natural thinking.
- Example: say "Trash" not "Recycle Bin Item Type 2".

### 4.3 System Consistency (系统一致性)
- Ensure the **consistency of same term, function and operation** across the system.
- A word means the same thing everywhere; an icon stands for the same action everywhere.

### 4.4 Prevent Errors (防止错误)
- **Better to prevent errors with better design than to prompt the errors after the fact.**
- Prevent users from being confused or making a wrong choice **before they operate** (e.g. disable invalid options, confirm destructive actions).

### 4.5 Abide by Habits (遵守习惯)
- Actions and options should be **visible to minimize the memory load** of users on the operation target.
- Example: after filling the form, the next stop should be to **generate** the form, not to end the process.
- Place controls where the user already expects them (Gestalt continuity, Fitts's Law).

### 4.6 Highlight Priority (突出重点)
- Users should be **scanning the content**, not reading or watching.
- Design should **highlight the key points** and **weaken / eliminate irrelevant information** that should not be in the important context.

### 4.7 Error Solution (错误的解决方案)
- Error messages should be expressed in **language** rather than codes (no raw "404" — say "Page not found").
- **Accurately reflect the problem** and **propose constructive solutions** to help users recover from errors and minimize losses.
- Provide detailed explanatory description and guidance.

### 4.8 Humanized Support (人性化的帮助)
- The best case is **no help document needed**.
- Otherwise, the best way to give prompt is the order:
  1. **No prompt** (the UI is self-explanatory)
  2. **One-time prompt** (toast / coach mark)
  3. **Resident prompt** (always-visible hint)
  4. **Help document** (last resort)

## 5. Quick Heuristics for AI Application

| Situation | Apply |
|---|---|
| Designing a new screen | Start from the **Layout** spec; pick the layout type (top-bottom, T-shape, top-middle-bottom, comprehensive). |
| Choosing colors | Use the **token** — never pick raw hex. Use `primary-6` for the dominant action, `success-6 / warning-6 / danger-6` for state. |
| Adding a new component | Check the matching **Component Usage** spec for anatomy, size, state, when-to-use, when-not-to-use, layout, copywriting. |
| Writing copy | Apply the **Copywriting style** section in 02-style-guideline.md. |
| Reviewing a screen | Walk the 8 rhetoric principles one by one. |
| Theming for a brand | Use the **Design Lab** workflow (08). |
