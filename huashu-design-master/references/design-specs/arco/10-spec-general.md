# 10 — Spec: General Components (Link, Typography)

> Source: `https://arco.design/docs/en-US/spec/link` · `…/spec/typography`

---

## Link

A text with navigation properties, which jumps to a certain page when clicked.

### Anatomy
| Constituent | Description |
|---|---|
| Icon (optional) | Use icons to convey more meaning. |
| Text label | Concisely, clearly and accurately convey the content of the link. |

### Status

**Link status**: failure, warning, success.
**Link interaction status**: default, hover, active, disabled.

The three states of default, hover, and click **must** be presented. The disabled state is optional and can be used per scenario.

### When to use
Use links when you want users to do the following:
- Jump to other pages in the system
- Open a completely different site
- Jump to other elements on the same page

#### Scenes

**As a standalone link**
- Independent links cannot use them in sentences or paragraphs.
- A standalone link can be combined with an icon. The icon is placed next to the link, and the icon always uses **the same color as the link text**.

**Inline link level**
- Inline links are used in sentences or text paragraphs.
- The default is **blue**, which helps to distinguish it from the text next to it and allows users to interact with it clearly.
- The interactive behavior of embedded links is the same as that of independent links.
- Embedded links are **not used alone or in combination with icons**.

### When not to use
If the trigger is an operation or state change on the **current page**, use **Buttons** instead of Links.

### Interactive behavior
- **Mouse state**: the user can trigger the link by clicking the link text with the mouse.
- The mouse in the **hovering** state turns into a **smaller hand** (pointer cursor).
- The mouse in the **disabled** state turns into a **circle slash** (not-allowed cursor).

### Related
- Button
- Breadcrumb

---

## Typography

Used to display titles, paragraphs, and text content.

### Definition
It is used to display the basic format of headings, paragraphs, and text content to express **hierarchical structure and brand image**.

### Anatomy

| Component | Description |
|---|---|
| 1. Title (optional) | Title is used to display the content hierarchy, which is very important for improving the user's reading experience. |
| 2. Text (required) | Text with different styles and hyperlink components. |
| 3. Paragraph (optional) | Can form a text paragraph style. |
| 4. Operation button (optional) | Provides functions such as copying and editing text. |

### Component size

**Text — divided by size**:
- **Title** (large, e.g. `font-size-display-1/2/3` = 36/48/56px)
- **Text** (body, e.g. `font-size-body-3` = 14px)
- **Auxiliary copy** (small, e.g. `font-size-body-1` = 12px)

**Row height** (line height, line spacing): a way to create density in a typographic layout. The line height of the text is directly proportional to its font size.
- Larger line height examples: 44px, 40px
- Smaller line height examples: 36px, 32px, 20px

**Paragraph spacing**: consistent spacing makes the interface clearer and easier to navigate. (Default per `02-style-guideline.md → Paragraph Spacing` = 1.5× font size.)

### When to use
- Use when you need to display headings, paragraphs, and list content (e.g. the text styles of articles / blogs / posts).
- Use when you need a list of text-based basic operations (e.g. copy / omit / editable).

### Layout — three types of alignment

- **Left Alignment** — when the text is aligned with the left margin.
- **Right Alignment** — when the text is aligned with the right margin. Left-to-right languages can use right-aligned text, but **it is not recommended for long copy**.
- **Centered** — when the text is aligned with the center of the area where it is located. Centered text is best used to **distinguish short typographic elements in the layout** (e.g. copy within quotes), and is **not recommended for long copy**.

### Related
- Grid
