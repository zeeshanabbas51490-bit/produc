# 02 — Style Guideline (Color · Typography · Shadow · Copywriting)

> Source: `https://arco.design/docs/en-US/spec/style-guideline`

The in-depth design details from all style aspects, used as the deep guidance for designers and the basis for the design tokens (see `03-design-tokens.md`).

---

## A. COLOR

> Color has a very important influence on the visual communication of products and the carrying of multi-dimensional information. Good products should clearly and accurately convey effective information and brand sense in terms of color configuration.

According to different color types and functions, Arco divides colors into **Primary · Neutral · Functional · Mask** colors.

### A.1 Primary Color (主色)

- The **representative color of a product**, generally associated with the brand color.
- Commonly used for:
  - Primary buttons and text
  - Key operation status
  - Highlight reminder
  - Empty state accent
- The **default primary color of Arco is `#165DFF`** (ArcoBlue-6).
- Derived states based on the primary color: **click state, hovering state**, etc.
- Arco provides **13 common primary colors**, and based on the primary colors, 13 sets of basic color palettes are derived through dynamic gradient color algorithms. (See `04-color-palette.md` for the full list.)
- Users can also use the **Color Configuration Tool** at `https://arco.design/palette/list` to configure palettes suitable for their products.

### A.2 Neutral Colors (中性色)

- Also called **achromatic colors**.
- Function: **harmonize color matching** in the product interface, **set off the primary color** and other colors, and **help to open up the content level** so users can focus on the content.
- Commonly used for: text, background, icons, borders, dividing lines.
- Based on past business experience, Arco provides **neutral reference colors suitable for lines, fills and text** (10 levels, `gray-1` to `gray-10`).
- See `03-design-tokens.md → Neutral / Text / Fill / Border` for the specific mapping.

### A.3 Functional Color (功能色)

- The main function is to **clearly convey information and status** of success, warning, error, link, etc. to users.
- Based on users' **general knowledge of colors**, Arco provides functional colors and matching color palettes suitable for different states.
- The four functional colors map to four gradient palettes:

| Semantic | Source Palette | -6 value (Normal) |
|---|---|---|
| Success  | `green`  | `#00B42A` |
| Warning  | `orange` | `#FF7D00` |
| Danger / Error | `red` | `#F53F3F` |
| Link     | `arcoblue` | `#165DFF` |

### A.4 Mask Color (遮罩色)

- The mask color is often used as the **background color to highlight the modal window**.
- Generally **black and white are used as the base color** and used in conjunction with the **transparency percentage**.
- The **default mask color of Arco is `#1D2129` and the transparency is 60%**.
- Implemented as `rgba(29, 33, 41, 0.6)`.

---

## B. TYPOGRAPHY (WORD)

> Text is one of the important information transmission elements, and its own visual characteristics and quality affect the quality of information transmission and the efficiency of product operation.

### B.1 Font

- A scientific font system should have good readability.
- The **sans serif font is more friendly, modern, clear and easy to read**; it is the font type commonly used in web pages.
- Arco prefers to use the **default sans serif fonts in each system**.

| Category | Mac OS | Windows |
|---|---|---|
| **Chinese Fonts** | PingFang SC | Microsoft Yahei |
| **English Font** | Nunito | Nunito |
| **Number Font** | Regular: Nunito · Special Number: Byte Number | Regular: Nunito · Special Number: Byte Number |

**Alternate font stack** (used in code via `@font-family`):

```
nunito_for_arco, Helvetica Neue, Helvetica, PingFang SC,
Hiragino Sans GB, Microsoft YaHei, 微软雅黑, Arial, sans-serif
```

### B.2 Font Size

The size, level, contrast etc. of the text are all important factors that affect visual readability and reading efficiency. The interface text must meet:

- **Minimum recognizable text size: 12px**
- **Font level**: distinguish the main and sub-level; the **font size gap should be kept 2–4px**
- **Do not have too many font levels in a product** — it is recommended to choose **between 3 and 5 types**. For text that needs user attention, highlight it by **increasing the font weight**.

**Arco defined font sizes** (also see `03-design-tokens.md → Font Size`):

| Token | px | Role |
|---|---|---|
| `font-size-body-1` | 12px | Auxiliary / Secondary copywriting |
| `font-size-body-2` | 13px | Body - Regular - Small |
| `font-size-body-3` | 14px | **Body - General** (default) |
| `font-size-caption` | 12px | Watermark text |
| `font-size-title-1` | 16px | Title - Small |
| `font-size-title-2` | 20px | Title - Medium |
| `font-size-title-3` | 24px | Title - Large |
| `font-size-display-1` | 36px | Operational Title - Small |
| `font-size-display-2` | 48px | Operational Title - Medium |
| `font-size-display-3` | 56px | Operational Title - Large |

> Main text is **14px** by default.

### B.3 Line Height

- For Western language, the **basic line height is about 1.2× font size**.
- Because Chinese characters are dense and consistent in height (no ascender/descender), the line height generally needs to be **larger**.
- For different reading populations (children, young people, old people), it can reach **1.5 to 2× or even greater**.
- **The default line height of Arco is 1.4×** font size.

### B.4 Font Weight

Different weights of the same font convey different information weights and emotions.

- Thin fonts → **delicate and brisk** feeling
- Bold fonts → **emphasis and serious** perception

**In most cases, two weights are used:**

| Weight | Number | Use |
|---|---|---|
| Regular | 400 | Body text, default |
| Medium (bold) | 500 | Slight emphasis, button label |
| Semibold | 600 | Bold English or numerical display |
| Light | 300 | Some special large-display scenes |

(See `03-design-tokens.md → Font Weight` for the full 100–900 ladder.)

### B.5 Paragraph Spacing

- Readability of a paragraph is determined by **font size × line height × paragraph spacing**.
- In content with more text, there needs to be a certain distance between paragraphs.
- Per the **WCAG AAA standard**, paragraph spacing is at least **1.5× font size**.
- A 14px text therefore needs a **21px** paragraph spacing.

---

## C. SHADOW (阴影)

> In the interface, we often use shadows to simulate the physical hierarchical relationship between elements. Clear and natural shadows help users quickly understand the spatial relationship of elements in the interface.

Different shadow heights represent different element levels. **Arco defines four basic shadow heights** to adapt to the commonly used element levels on the page:

| Level | Token | Use |
|---|---|---|
| Primary (Level 1) | `shadow-special` = `0 0 1px rgba(0,0,0,0.30)` | Low-level elements (cards, etc.) — default resting shadow |
| Secondary (Level 2) | `shadow1-center` = `0 -2px 5px rgba(0,0,0,0.10)` | Hover state of regular interaction |
| Tertiary (Level 3) | `shadow2-center` = `0 0 10px rgba(0,0,0,0.10)` | Emphasize upper-element in space — dropdown menus |
| Quaternary (Level 4) | `shadow3-center` = `0 0 20px rgba(0,0,0,0.10)` | The uppermost element — modal boxes, popovers |

**Rule of thumb:** the higher the element should feel on the Z-axis (closer to the user), the larger and softer the shadow.

---

## D. COPYWRITING STYLE (文案)

> The style of the copywriting affects the efficiency and accuracy of information transmission in the interface. The style of the Chinese version of the interface should conform to the corresponding text specifications, and be concise, clear and consistent in expression.

### D.1 Date and Time

- Time is a very commonly used data format in the interface.
- Arco recommends using a **24-hour system** to avoid confusion and misunderstanding caused by inconsistent formats.

### D.2 Universal Punctuation (通用标点)

- Use **`...`** as an ellipsis.
- The **dash should occupy two spaces for Chinese characters** (full-width em-dash, 「——」).
- Use **`≤`** to mean "less than or equal to" (not "≤ " or "less than and equal to").
- The **period (stop, comma, period, etc.), closing quotation mark, closing bracket**, etc. **cannot appear at the beginning of a line** (CJK line break rules).
- The **opening quotation mark, opening bracket, opening double title number**, etc. **cannot appear at the end of a line**.

### D.3 English Punctuation

| Rule | Example |
|---|---|
| A **space is required** after the comma, period and other labels. | "Hello, world" not "Hello,world" |
| Do **not add spaces before** the signs of degrees, percent signs and other symbols. | "100%" not "100 %" |
| **No spaces should be added after** symbols such as currency signs, positive and negative signs. | "$100" not "$ 100" |
| Add a **space after** symbols such as "@" signs (except e-mails), copyright signs, bullet points. | "(c) 2024" not "(c)2024" |
| Add **spaces before and after** the brackets and quotation marks, and there is **no space in the middle**. | ( Note ) not (Note) |
| The hyphen `-` combines two related words into one word. | "high-level", "well-known" |
| The full-width connection number `—` often indicates an interruption, turning point, or explanation. | "There are two things I love — design and code." |

### D.4 Chinese and English Typesetting Rules

| Rule | Note |
|---|---|
| A **space must be added between Chinese and English**. | "使用 ArcoDesign 设计" not "使用ArcoDesign设计" |
| Add a **space between Chinese and the link**. | "查看 [文档] (link)" |
| **Use the correct abbreviation.** | "iOS" not "IOS"; "App" not "APP" |
| **No spaces** between **full-width punctuation and English or numbers**. | "苹果（Apple）" not "苹果（ Apple ）" |
| Use **half-width punctuation** when you encounter **complete English sentences**. | "Use ArcoDesign. It's easy." not "Use ArcoDesign。It's easy。" |

### D.5 Numbers

- **Boundary conditions:** if there are constantly changing numbers in the copy, the boundary conditions should be considered.
  - Bad: "最多 100 个字" (always 100)
  - Good: "最多 100+ 个字" or "最多 99+ 个字" with overflow handling.

---

## E. Style Guideline Quick Reference Table

| Style Aspect | Key Numbers / Decisions |
|---|---|
| Primary color | `#165DFF` (ArcoBlue-6) |
| Mask color | `#1D2129` @ 60% opacity |
| Base font size | 14px |
| Title scale | 16 / 20 / 24 / 36 / 48 / 56 |
| Min text | 12px |
| Line height | 1.4× default |
| Font weight ladder | 300 / 400 / 500 / 600 (Light/Regular/Medium/Semibold) |
| Paragraph spacing | 1.5× font size (WCAG AAA) |
| Shadow levels | 4 (1px · 5px · 10px · 20px blur) |
| Time format | 24-hour |
| CJK–English spacing | required |
