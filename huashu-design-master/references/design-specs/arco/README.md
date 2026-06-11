# ArcoDesign — Design Specifications for AI Reference

> **Source:** https://arco.design/react/en-US/docs/ · https://arco.design/docs/en-US/spec/
> **Scope:** English original (auto-translated) design language, design tokens, style guideline, palette, dark mode, custom theme, i18n, design lab, and the full "Component Usage" (design guide) section.
> **Purpose:** A consolidated, machine-readable spec file pack that an AI can consult to produce UI work that conforms to the ArcoDesign system.
> **Note on code:** No code samples are included by design. The pack focuses on **definitions, anatomy, sizes, statuses, layout rules, when-to-use / when-not-to-use, copywriting, interaction, and accessibility-by-implication**.

---

## File Index

### 1. Foundations
| File | Covers |
|---|---|
| [01-design-language.md](01-design-language.md) | Introduce, Design Values (Clear / Consistent / Rhythmic / Open), Design Philosophy (8 principles), "Pragmatic Romanticism" |
| [02-style-guideline.md](02-style-guideline.md) | Color (Primary / Neutral / Functional / Mask), Typography (Font / Size / Line-height / Weight / Paragraph), Shadow (4 levels), Copywriting style (Date/Time, Punctuation, English rules, CJK rules, Numbers) |
| [03-design-tokens.md](03-design-tokens.md) | All global Tokens: Primary / Success / Warning / Danger / Link / Data palette / Border / Fill / Text / Background / Font size / Font weight / Size / Component size / Border / Radius / Shadow |
| [04-color-palette.md](04-color-palette.md) | The 13 built-in color palettes (Red → Gray) × 10 gradients + their HEX values |
| [05-dark-mode.md](05-dark-mode.md) | Dark mode switch, theory (CSS vars + Less), light/dark color mapping for backgrounds and texts |
| [06-custom-theme.md](06-custom-theme.md) | Less variable replacement, CSS custom properties, build-time vs runtime theming |
| [07-i18n-locales.md](07-i18n-locales.md) | Supported languages and their locale codes |
| [08-design-lab.md](08-design-lab.md) | Arco Design Lab platform (guideline, partial dark, theme package, config provider) |
| [09-component-overview.md](09-component-overview.md) | Complete inventory of all 60+ components, grouped by category |

### 2. Component Usage Specs (Design Guidelines)
| File | Covers |
|---|---|
| [10-spec-general.md](10-spec-general.md) | Link, Typography |
| [11-spec-layout.md](11-spec-layout.md) | Grid, Layout, Space |
| [12-spec-data-display.md](12-spec-data-display.md) | Avatar, Badge, Comment, Descriptions, Empty, List, Popover, Table, Tabs, Tooltip |
| [13-spec-data-entry.md](13-spec-data-entry.md) | Cascader, Checkbox, Input, Radio, Select, Transfer, Upload |
| [14-spec-feedback.md](14-spec-feedback.md) | Alert, Drawer, Message, Modal, Notification, Popconfirm, Progress, Skeleton |
| [15-spec-navigation.md](15-spec-navigation.md) | Breadcrumb, Dropdown, Menu |
| [16-spec-others.md](16-spec-others.md) | ConfigProvider |

### 3. Reference
| File | Covers |
|---|---|
| [17-component-faq.md](17-component-faq.md) | Common component usage questions (antd coexistence, SSR, popup positioning, prefix override, focus lock, etc.) |

---

## How an AI should read this pack

1. **Start with `01–05`** to understand the design language, semantic tokens, palette and dark mode.
2. **Use `09`** to find the right component for a need.
3. **Open the relevant `10–16` file** for that component's anatomy, sizes, statuses, when/when-not-to-use, layout and copywriting rules.
4. **Use `08`** when producing a customized theme (Design Lab flow).
5. **Use `17`** to understand common pitfalls and cross-component interaction rules.

> **Translation caveat:** The English pages are auto-translated by Google and may be slightly stilted. Where a Chinese term is more precise, the original Chinese is preserved in parentheses. When in doubt, prefer the structural intent over the exact wording.
