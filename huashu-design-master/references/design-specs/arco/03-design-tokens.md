# 03 — Design Tokens (Global Token Table)

> Source: `https://arco.design/react/en-US/docs/token`
> Light mode is shown. Dark mode is detailed in `05-dark-mode.md`.

The global Token of the component library, exposing all built-in design variables and default values. The **light theme** is the default. Every Token below is also available as a **CSS custom property** (CSS variable) under the `--` prefix.

CSS variables are computed from the LESS variables by a build-time generator.

---

## 1. Primary (主色)

> Maps to the `arcoblue` palette. See `04-color-palette.md` for the full 10-step ramp.

| Token | Value | CSS Var | State Description |
|---|---|---|---|
| `primary-6` | `rgb(var(--arcoblue-6))` | `--primary-6` | **Normal** (default) |
| `primary-5` | `rgb(var(--arcoblue-5))` | `--primary-5` | **Hover** |
| `primary-7` | `rgb(var(--arcoblue-7))` | `--primary-7` | **Click** |
| `primary-4` | `rgb(var(--arcoblue-4))` | `--primary-4` | **Special scene** |
| `primary-3` | `rgb(var(--arcoblue-3))` | `--primary-3` | **Normally disabled** |
| `primary-2` | `rgb(var(--arcoblue-2))` | `--primary-2` | **Text disabled** |
| `primary-1` | `rgb(var(--arcoblue-1))` | `--primary-1` | **Light / white suspension** (background tint) |

## 2. Success (成功)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `success-6` | `rgb(var(--green-6))` | `--success-6` | Normal |
| `success-5` | `rgb(var(--green-5))` | `--success-5` | Hover |
| `success-7` | `rgb(var(--green-7))` | `--success-7` | Click |
| `success-4` | `rgb(var(--green-4))` | `--success-4` | Special scene |
| `success-3` | `rgb(var(--green-3))` | `--success-3` | Normally disabled |
| `success-2` | `rgb(var(--green-2))` | `--success-2` | Text disabled |
| `success-1` | `rgb(var(--green-1))` | `--success-1` | Light/white suspension |

## 3. Warning (警告)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `warning-6` | `rgb(var(--orange-6))` | `--warning-6` | Normal |
| `warning-5` | `rgb(var(--orange-5))` | `--warning-5` | Hover |
| `warning-7` | `rgb(var(--orange-7))` | `--warning-7` | Click |
| `warning-4` | `rgb(var(--orange-4))` | `--warning-4` | Special scene |
| `warning-3` | `rgb(var(--orange-3))` | `--warning-3` | Normally disabled |
| `warning-2` | `rgb(var(--orange-2))` | `--warning-2` | Text disabled |
| `warning-1` | `rgb(var(--orange-1))` | `--warning-1` | Light/white suspension |

## 4. Danger (危险)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `danger-6` | `rgb(var(--red-6))` | `--danger-6` | Normal |
| `danger-5` | `rgb(var(--red-5))` | `--danger-5` | Hover |
| `danger-7` | `rgb(var(--red-7))` | `--danger-7` | Click |
| `danger-4` | `rgb(var(--red-4))` | `--danger-4` | Special scene |
| `danger-3` | `rgb(var(--red-3))` | `--danger-3` | Normally disabled |
| `danger-2` | `rgb(var(--red-2))` | `--danger-2` | Text disabled |
| `danger-1` | `rgb(var(--red-1))` | `--danger-1` | Light/white suspension |

## 5. Link (链接)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `link-6` | `rgb(var(--arcoblue-6))` | `--link-6` | Normal |
| `link-5` | `rgb(var(--arcoblue-5))` | `--link-5` | Hover |
| `link-7` | `rgb(var(--arcoblue-7))` | `--link-7` | Click |
| `link-4` | `rgb(var(--arcoblue-4))` | `--link-4` | Special scene |
| `link-3` | `rgb(var(--arcoblue-3))` | `--link-3` | Normally disabled |
| `link-2` | `rgb(var(--arcoblue-2))` | `--link-2` | Text disabled |
| `link-1` | `rgb(var(--arcoblue-1))` | `--link-1` | Light/white suspension |

## 6. Data (数据色 — 调色板)

> 20 colors for **chart and data-viz series**. Same step is for the same data series across the dashboard. See `04-color-palette.md` for the full HEX table.

| Token | CSS Var | Token | CSS Var |
|---|---|---|---|
| `data-1` | `--data-1` | `data-11` | `--data-11` |
| `data-2` | `--data-2` | `data-12` | `--data-12` |
| `data-3` | `--data-3` | `data-13` | `--data-13` |
| `data-4` | `--data-4` | `data-14` | `--data-14` |
| `data-5` | `--data-5` | `data-15` | `--data-15` |
| `data-6` | `--data-6` | `data-16` | `--data-16` |
| `data-7` | `--data-7` | `data-17` | `--data-17` |
| `data-8` | `--data-8` | `data-18` | `--data-18` |
| `data-9` | `--data-9` | `data-19` | `--data-19` |
| `data-10` | `--data-10` | `data-20` | `--data-20` |

## 7. Border Color (边框)

> The neutral-based border ramp. For colored borders (success / warning / danger), use the corresponding `-3` step of the semantic token.

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `color-border-1` | `var(--color-neutral-2)` | `--color-border-1` | Light color |
| `color-border-2` | `var(--color-neutral-3)` | `--color-border-2` | **Normal** (default border) |
| `color-border-3` | `var(--color-neutral-4)` | `--color-border-3` | Deep / Hover |
| `color-border-4` | `var(--color-neutral-6)` | `--color-border-4` | Heavy / Button Border |

## 8. Fill Color (填充)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `color-fill-1` | `var(--color-neutral-1)` | `--color-fill-1` | Light / Disabled |
| `color-fill-2` | `var(--color-neutral-2)` | `--color-fill-2` | Normal / White Hover |
| `color-fill-3` | `var(--color-neutral-3)` | `--color-fill-3` | Deep / Gray Hover |
| `color-fill-4` | `var(--color-neutral-4)` | `--color-fill-4` | Heavy / Special scene |

## 9. Text Color (文字)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `color-text-1` | `var(--color-neutral-10)` | `--color-text-1` | **Emphasis / Body Title** |
| `color-text-2` | `var(--color-neutral-8)` | `--color-text-2` | Sub-Emphasis / Body Title |
| `color-text-3` | `var(--color-neutral-6)` | `--color-text-3` | Secondary information |
| `color-text-4` | `var(--color-neutral-4)` | `--color-text-4` | Grayed out information |

## 10. Background Color (背景)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `color-bg-1` | `#FFF` | `--color-bg-1` | **Overall background color** |
| `color-bg-2` | `#FFF` | `--color-bg-2` | Primary container background |
| `color-bg-3` | `#FFF` | `--color-bg-3` | Secondary container background |
| `color-bg-4` | `#FFF` | `--color-bg-4` | Tertiary container background |
| `color-bg-5` | `#FFF` | `--color-bg-5` | Popup, Tooltip background color |
| `color-bg-white` | `#FFF` | `--color-bg-white` | White background |

## 11. Font Size (字号)

| Token | Value | Role |
|---|---|---|
| `font-size-body-3` | 14px | Body - General |
| `font-size-body-2` | 13px | Body - Regular - Small |
| `font-size-body-1` | 12px | Auxiliary / Secondary copywriting |
| `font-size-caption` | 12px | Watermark text |
| `font-size-title-1` | 16px | Title - Small |
| `font-size-title-2` | 20px | Title - Medium |
| `font-size-title-3` | 24px | Title - Large |
| `font-size-display-1` | 36px | Operational Title - Small |
| `font-size-display-2` | 48px | Operational Title - Medium |
| `font-size-display-3` | 56px | Operational Title - Large |

## 12. Font Weight (字重)

| Token | Value | Use |
|---|---|---|
| `font-weight-100` | 100 | Very fine |
| `font-weight-200` | 200 | Slim |
| `font-weight-300` | 300 | Fine body (Light) |
| `font-weight-400` | 400 | **Normal** (Regular) |
| `font-weight-500` | 500 | **Medium (bold)** — most buttons, emphasized text |
| `font-weight-600` | 600 | Half thick (Semibold) — bold English / numbers |
| `font-weight-700` | 700 | Bold |
| `font-weight-800` | 800 | Medium black |
| `font-weight-900` | 900 | Black body |

## 13. Size (尺寸)

The 4-N spacing system.

| Token | Value | Token | Value |
|---|---|---|---|
| `size-none` | 0 | `size-5` | 20px |
| `size-1` | 4px | `size-N` | (4 × N)px |
| `size-2` | 8px | `size-50` | 200px |
| `size-3` | 12px | | |
| `size-4` | 16px | | |

## 14. Component Size (组件尺寸 — 4 standard heights)

| Token | Alias | Height |
|---|---|---|
| `size-mini` | mini | 24px |
| `size-small` | small | 28px |
| `size-default` | medium (default) | 32px |
| `size-large` | large | 36px |

## 15. Border (边框宽度)

| Token | Value | Description |
|---|---|---|
| `border-none` | 0 | No border |
| `border-1` | 1px | **Normal** (default) |
| `border-2` | 2px | Thicker |
| `border-3` | 3px | Bold |

## 16. Border Radius (圆角)

| Token | Value | CSS Var | Description |
|---|---|---|---|
| `border-radius-none` | 0 | `--border-radius-none` | Right angle |
| `border-radius-small` | 2px | `--border-radius-small` | Rounded Corners - Regular |
| `border-radius-medium` | 4px | `--border-radius-medium` | Rounded Corners - Medium |
| `border-radius-large` | 8px | `--border-radius-large` | Rounded Corners - Larger |
| `border-radius-circle` | 50% | `--border-radius-circle` | Rounded Corners - Full Rounded Corners |

## 17. Shadow (阴影)

| Token | Value | Use |
|---|---|---|
| `shadow-special` | `0 0 1px rgba(0, 0, 0, 0.3)` | **Special shade** (low-level elements / cards) |
| `shadow1-center` | `0 -2px 5px rgba(0, 0, 0, 0.1)` | Shadow style 1 — hover |
| `shadow2-center` | `0 0 10px rgba(0, 0, 0, 0.1)` | Shadow style 2 — dropdown |
| `shadow3-center` | `0 0 20px rgba(0, 0, 0, 0.1)` | Shadow style 3 — modal |

---

## Token-to-Visual Cheat Sheet

| Need | Reach for |
|---|---|
| Main brand action (button, link) | `primary-6` / `link-6` |
| Disabled brand action | `primary-3` |
| Brand background tint | `primary-1` |
| Success state | `success-6` |
| Error state | `danger-6` |
| Warning state | `warning-6` |
| Page background | `color-bg-1` |
| Card background | `color-bg-2` (white) or `color-fill-1` (tinted) |
| Modal/Tooltip background | `color-bg-5` |
| Main text | `color-text-1` |
| Secondary text | `color-text-2` |
| Hint text | `color-text-3` |
| Disabled / placeholder text | `color-text-4` |
| Default border | `color-border-2` |
| Component height | `size-mini/small/default/large` = 24/28/32/36 |
| Spacing step | `size-1/2/3/4/5` = 4/8/12/16/20 |
| Corner radius | `border-radius-small/medium/large` = 2/4/8 |
