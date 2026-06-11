# 16 — Spec: Other Components (ConfigProvider)

> Source: `https://arco.design/docs/en-US/spec/config-provider`

---

## ConfigProvider

Configure in the outermost layer of the application to set global params.

### Definition
Provide a **unified global configuration** for components; set once, take effect globally.

### Component Type — 3 common forms of global configuration

| Type | Description |
|---|---|
| **1. Switch form** | Used to switch back and forth between two configuration options. |
| **2. Tab page format** | Use when there are multiple configuration options. |
| **3. Filter box form** | Use when there are multiple configuration options. |

Examples:
- Switch form — set whether to hide table paging.
- Tab page form — modify the default component size.
- Filter box form — realize multi-language copywriting switch.

### When to use
Realize scenarios such as **multilingual copywriting switching, modifying the default component size, etc.**

### Common global config items exposed by `ConfigProvider`

| Config | What it does |
|---|---|
| `locale` | i18n locale (see `07-i18n-locales.md`). |
| `prefixCls` | Global CSS class-name prefix (default `arco`). |
| `componentConfig` | Per-component default props (e.g. `Modal: { focusLock: false }`). |
| `theme` | Theme tokens (rare; usually done at build time). |
| `rtl` | Right-to-left layout switch. |
| `renderEmpty` | Custom empty-state component. |

### Related
- Switch
- Tabs

(See also `06-custom-theme.md` and `08-design-lab.md` for theme-related configuration via `ConfigProvider`.)
