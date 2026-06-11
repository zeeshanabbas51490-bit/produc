# 09 — Component Overview

> Source: `https://arco.design/react/en-US/docs/overview`

ArcoDesign provides a wealth of components, organized into 7 categories. For the **design guideline** of each component, see the relevant file in the `10-…` range.

> **Conventions used in this file:**
> - The **Component Usage spec** link points to the in-depth design guideline in `10–16`.
> - The **API** link points to the `https://arco.design/react/en-US/components/<name>` reference page (the live site; not duplicated in this pack because it is API-focused and code-heavy).

---

## 1. General (通用)

| Component | What it is | Spec page |
|---|---|---|
| **Icon** | Vector icons. | (API only) |
| **Button** | The primary action trigger. | (API only) |
| **Link** | Text with navigation properties; jumps on click. | [10-spec-general.md → Link](10-spec-general.md#link) |
| **Typography** | Title, paragraph, text content display. | [10-spec-general.md → Typography](10-spec-general.md#typography) |

## 2. Layout (布局)

| Component | What it is | Spec page |
|---|---|---|
| **Grid** | Row + column system for layout. | [11-spec-layout.md → Grid](11-spec-layout.md#grid) |
| **Divider** | A separating line. | (API only) |
| **Layout** | Header / Sider / Content / Footer scaffold. | [11-spec-layout.md → Layout](11-spec-layout.md#layout) |
| **Space** | Standardized gap between elements. | [11-spec-layout.md → Space](11-spec-layout.md#space) |

## 3. Data Display (数据展示)

| Component | What it is | Spec page |
|---|---|---|
| **Avatar** | User / object representation. | [12-spec-data-display.md → Avatar](12-spec-data-display.md#avatar) |
| **Badge** | A dot / number on the upper-right of an icon. | [12-spec-data-display.md → Badge](12-spec-data-display.md#badge) |
| **Calendar** | Date grid view. | (API only) |
| **Card** | A container for concise info. | (API only) |
| **Carousel** | Image / content slider. | (API only) |
| **Collapse** | Accordion panel. | (API only) |
| **Comment** | Feedback / discussion of content. | [12-spec-data-display.md → Comment](12-spec-data-display.md#comment) |
| **Descriptions** | Read-only field list, often on detail pages. | [12-spec-data-display.md → Descriptions](12-spec-data-display.md#descriptions) |
| **Empty** | A state with no data. | [12-spec-data-display.md → Empty](12-spec-data-display.md#empty) |
| **Image** | Image with preview. | (API only) |
| **List** | The most basic list display. | [12-spec-data-display.md → List](12-spec-data-display.md#list) |
| **Popover** | A floating card popped on hover / focus / click. | [12-spec-data-display.md → Popover](12-spec-data-display.md#popover) |
| **Statistic** | Numerical emphasis. | (API only) |
| **Table** | Tabular data display + operations. | [12-spec-data-display.md → Table](12-spec-data-display.md#table) |
| **Tabs** | View-scope switcher at the same level. | [12-spec-data-display.md → Tabs](12-spec-data-display.md#tabs) |
| **Tag** | Categorical label. | (API only) |
| **Timeline** | Chronological event list. | (API only) |
| **Tooltip** | A simple text popup tip. | [12-spec-data-display.md → Tooltip](12-spec-data-display.md#tooltip) |
| **Tree** | Hierarchical list. | (API only) |

## 4. Data Entry (数据输入)

| Component | What it is | Spec page |
|---|---|---|
| **AutoComplete** | Input with suggestions. | (API only) |
| **Cascader** | Multi-level cascading dropdown. | [13-spec-data-entry.md → Cascader](13-spec-data-entry.md#cascader) |
| **Checkbox** | Multi-select option. | [13-spec-data-entry.md → Checkbox](13-spec-data-entry.md#checkbox) |
| **ColorPicker** | Color selector. | (API only) |
| **DatePicker** | Date selection. | (API only) |
| **Form** | Form orchestrator with validation. | (API only) |
| **Input** | Single-line text input. | [13-spec-data-entry.md → Input](13-spec-data-entry.md#input) |
| **InputTag** | Input that emits tags. | (API only) |
| **InputNumber** | Numeric input. | (API only) |
| **VerificationCode** | OTP-style segmented input. | (API only) |
| **Mentions** | @-mention input. | (API only) |
| **Radio** | Single-select option. | [13-spec-data-entry.md → Radio](13-spec-data-entry.md#radio) |
| **Rate** | Star rating. | (API only) |
| **Select** | One-or-more from a list. | [13-spec-data-entry.md → Select](13-spec-data-entry.md#select) |
| **Slider** | Numeric range input. | (API only) |
| **Switch** | Boolean on/off. | (API only) |
| **TimePicker** | Time selection. | (API only) |
| **Transfer** | Two-column multi-select. | [13-spec-data-entry.md → Transfer](13-spec-data-entry.md#transfer) |
| **TreeSelect** | Tree-structured select. | (API only) |
| **Upload** | File upload. | [13-spec-data-entry.md → Upload](13-spec-data-entry.md#upload) |

## 5. Feedback (反馈)

| Component | What it is | Spec page |
|---|---|---|
| **Alert** | Non-blocking page-level warning. | [14-spec-feedback.md → Alert](14-spec-feedback.md#alert) |
| **Drawer** | A floating layer that slides in from the edge. | [14-spec-feedback.md → Drawer](14-spec-feedback.md#drawer) |
| **Message** | Lightweight global feedback. | [14-spec-feedback.md → Message](14-spec-feedback.md#message) |
| **Modal** | A floating layer for key operations. | [14-spec-feedback.md → Modal](14-spec-feedback.md#modal) |
| **Notification** | Global notification message. | [14-spec-feedback.md → Notification](14-spec-feedback.md#notification) |
| **Popconfirm** | A bubble confirmation box of an action. | [14-spec-feedback.md → Popconfirm](14-spec-feedback.md#popconfirm) |
| **Progress** | Progress feedback. | [14-spec-feedback.md → Progress](14-spec-feedback.md#progress) |
| **Result** | Page-level result feedback. | (API only) |
| **Spin** | A spinner for loading. | (API only) |
| **Skeleton** | Gray placeholder while loading. | [14-spec-feedback.md → Skeleton](14-spec-feedback.md#skeleton) |
| **Watermark** | A semi-transparent overlay text / image. | (API only) |

## 6. Navigation (导航)

| Component | What it is | Spec page |
|---|---|---|
| **Breadcrumb** | Display the current page location. | [15-spec-navigation.md → Breadcrumb](15-spec-navigation.md#breadcrumb) |
| **Dropdown** | A floating container that expands. | [15-spec-navigation.md → Dropdown](15-spec-navigation.md#dropdown) |
| **Menu** | Organize, arrange, display a list of options. | [15-spec-navigation.md → Menu](15-spec-navigation.md#menu) |
| **PageHeader** | A page top bar with breadcrumb + title + action. | (API only) |
| **Pagination** | A page-number navigation. | (API only) |
| **Steps** | A step-by-step guide. | (API only) |

## 7. Others (其他)

| Component | What it is | Spec page |
|---|---|---|
| **Affix** | Pin a node to a scroll position. | (API only) |
| **Anchor** | A scroll-spy navigation. | (API only) |
| **ConfigProvider** | Global config (locale, size, prefixCls, componentConfig). | [16-spec-others.md → ConfigProvider](16-spec-others.md#configprovider) |
| **BackTop** | A button that scrolls to the top. | (API only) |
| **ResizeBox** | A resizable split container. | (API only) |
| **Trigger** | The underlying primitive for all popups (Tooltip, Popover, Dropdown, Popconfirm, Select, Cascader, TreeSelect, DatePicker, TimePicker, AutoComplete). | (API only) |

---

## Component Family Map (for AI)

The **Trigger** family — all of these share the same positioning / scroll-tracking engine:
`Tooltip` · `Popover` · `Dropdown` · `Popconfirm` · `Select` · `Cascader` · `TreeSelect` · `DatePicker` · `TimePicker` · `AutoComplete`

This means:
- They all have the same `getPopupContainer` semantics (see `17-component-faq.md`).
- They all support 12 trigger positions (top-left … bottom-right).
- They all need the custom child component to forward props (otherwise the popup won't trigger — see FAQ).

The **Form** field-control family shares the same form-control pattern:
`Input` · `InputNumber` · `InputTag` · `VerificationCode` · `Select` · `Cascader` · `TreeSelect` · `DatePicker` · `TimePicker` · `AutoComplete` · `Slider` · `Rate` · `Checkbox` · `Radio` · `Switch` · `Upload` · `Transfer` · `Mentions`
