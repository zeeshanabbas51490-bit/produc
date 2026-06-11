# 11 — Spec: Layout Components (Grid, Layout, Space)

> Source: `https://arco.design/docs/en-US/spec/grid` · `…/spec/layout` · `…/spec/space`

---

## Grid

Grid can effectively ensure the consistency and logic of the page, strengthen teamwork and unity.

### Definition
A grid system that organizes page content into rows and columns, providing a visual structure for alignment and rhythm.

### Anatomy (Grid System Parameters)

| Term | Description |
|---|---|
| **Page width W** | The overall width of the page. |
| **Number of grids A** | How many grids there are on the whole page. |
| **Number of water tanks B** | The number of spaces between the grids. |
| **Grid width C** | The width of each grid (column). |
| **Sink (gutter) width G** | The width of each sink (gutter). |
| **Margin** | The distance between the first grid and the page border. |

### Component Type — Two Equal-Division Methods

| Type | Description |
|---|---|
| **12-division grid system** | The overall page is equally divided by 12 grids. Suitable for middle and back-end page design with less business information grouping. |
| **24-division grid system** | The overall page is equally divided by 24 grids. Suitable for page design with large amount of business information and complex scenes. |

#### 12-division grid
- Widely used in popular front-end libraries (Bootstrap, Foundation).
- Suitable for middle and back-end page design with less business information grouping and **larger volume of information in a single box**.

#### 24-division grid
- Suitable for design of middle and back-stage pages with a **large amount of business information, more information groups**, and a small volume of information in a single box.
- Compared with 12-grid systems, 24-grid systems are **more flexible** and more suitable for complex scene designs with diverse contents.

### Component Size

**Grid Width**: It is recommended to select **8 as the atomic unit** of the grid system. The current mainstream design screen resolution can be divisible by 8 in both horizontal and vertical directions, and 8 as the minimum atom is adequately adapted.

**Sink Width**: The value of the sink can be customized according to the business — for example **8, 16, 24, 32, 40**, etc. After practical experience, under normal circumstances, when the **width of the sink is 24**, the visual effect is the best.

### When to use
- **When board design and content layout**: the grid system can assist the designer to adjust the position and alignment of the content, which can make the content regular and orderly.
- **Content elements should not be left in the sink** — content elements should be aligned to the **grid** instead of the **sink**.

### When not to use
**Unconventional design** — there is no need to rigidly adhere to the traditional grid system; it can be revised according to the design scenario.

### Layout
- **Box model** — Padding is the distance between the main content and the outside of the box (button / text / picture / table); Margin is the distance between two adjacent boxes, corresponding to the **size of the sink** in the background grid system.
- **Common grids** — Most portal websites and e-commerce websites on the market basically use **960 grids**: page width 960px, 12 columns, each column 60px, sink 20.

---

## Layout

The basic layout framework which is often nested with components to build the overall layout of the page.

### Definition
The basic layout framework of the page is often nested with components to form the overall layout of the page.

### Anatomy

1. **Top navigation (optional)** — Components and elements can be nested; often used with logo / label / input box / button / avatar, etc.
2. **Sidebar (optional)** — Components and elements can be nested. Tree selectors / input boxes are often used with them.
3. **Content part (required)** — Components and elements can be nested; often used in conjunction with cards / folding panels / empty status / lists / numerical displays / tabs, etc.
4. **Bottom of the page (optional)** — Components and elements can be nested; often used in conjunction with a dividing line, etc.

### Component Type — Four Layout Patterns

| Layout | Description |
|---|---|
| **Up and down layout** | Generally, the display area of the top main navigation and the lower column content. The structure of the upper and lower levels conforms to the user's habit of browsing up and down, and the information display efficiency of the main work area is higher. |
| **"T"-shaped layout** | The upper part is the top navigation, and the lower part is the side navigation and content display area — a common page layout form in the Volcano Engine. |
| **Top, middle and bottom layout** | Generally the top main navigation and page title bar area, content display area, often used for content display of secondary subpages. |
| **Comprehensive layout** | Applicable to more complex business product layouts, providing more display module areas, with different forms of structured content display. In addition to the top navigation, fixed side navigation, and middle content area, a fixed area is added to the right to expand the content display area. |

### When to use
Use different elements to form the page layout according to different business scenarios.

- **Custom Sidebar** — flexible layout, strong maneuverability. Mostly used for functional pages; operation buttons can be placed in side navigation or top navigation.
- **Scalable Sidebar** — the size of the sidebar can be controlled by the mouse, the layout is flexible, and the user can customize it. Mostly used for sidebars with longer text and more levels.

**The top navigation should not be too high, and the sidebar should not be too wide.**

### Layout
- When the **system hierarchy is simple and the number of functions is small**, use the **top navigation menu** for an "up and down layout". The overall visual movement is simple and suitable for information display systems.
- When the **system hierarchy is simple but the number of functions is large**, use the **side navigation menu** for a "left-right layout". The vertical arrangement can display more menu items.

### Copywriting Suggestions
1. The navigation needs to provide clear guidance on the target location. Generally, the current location is highlighted by using the **background color** of the color block, **bold font**, and **highlight**.
2. It is recommended to use **dark navigation** when using the global dark theme.

### Related
(Menu · Tabs · Breadcrumb — see the appropriate spec file.)

---

## Space

Set the spacing between components; reasonable spacing can make the page have a clear and practical layout.

### Definition
Set the spacing between components.

### Component Type

| Type | Description |
|---|---|
| **Horizontal spacing** | The horizontal spacing of adjacent components. |
| **Vertical spacing** | The vertical distance between adjacent components. |
| **Wrap spacing (surrounding)** | There are spacings all around; generally used for line-wrapping scenes. |

### Component Size — 4 Spacings

| Size | Spacing |
|---|---|
| **Mini** | 4px |
| **Small** | 8px |
| **Medium** | 16px |
| **Large** | 24px |

(These match the `size-1/2/3/4/5/6` ramp in `03-design-tokens.md → Size`.)

### When to use
1. **When creating a single component** — use the spacing reasonably to create an appropriate spatial relationship.
2. **Special spacing** — In some actual scenes, there are some other marks that can be used as spacing (e.g. dividers).

### Layout — Alignment
There are three types: **Align Center**, **Align Top**, **Align Bottom**.

### Related
- Button
- Input
