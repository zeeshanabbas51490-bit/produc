# 15 — Spec: Navigation Components (Breadcrumb, Dropdown, Menu)

> Source: `https://arco.design/docs/en-US/spec/...` (Breadcrumb, Dropdown, Menu)

---

## Breadcrumb

Used to display the location of the current page and quickly return to the history page.

### Definition
Breadcrumbs are **auxiliary navigation components** that help user locate their current position and allow them to return upwards.

### Anatomy

| Anatomy | Description |
|---|---|
| 1. Text labels | Used to indicate the name of the page. Text labels can be replaced with icons. |
| 2. Separator | Used to separate each level of pages. The **default separator is `/`**. The default separator can be replaced with other delimiters or indicative icons, e.g. **right arrow `>`**, **middle dot `-`**, etc. |

### Size
The size of the breadcrumbs can be defined according to the actual scene. Two common sizes are **14px and 12px**.

**How to choose the size of the breadcrumbs?** The breadcrumbs act as a navigation aid for the user and **should not be the first thing that draws the user's attention** to the page when they arrive. Therefore, the size of the breadcrumbs should be at least smaller than the main navigation menu.

### Status

| Anatomy | Status |
|---|---|
| 1. Parent pages | By default, parent pages are **clickable links**. |
| 2. Separator | **Non-interactive**. |
| 3. Current page | **Non-interactive**. |

### When to use

**Hierarchical websites** — when your website has two or more page levels and it is a multi-level structure with clear categories, breadcrumbs should be used to assist users in navigating between pages.

**Breadcrumbs with drop-down menus** — show the related pages of the parent page, providing a more flexible way to navigate while making the user aware of their location and facilitating faster access to the entire site.

**Meatball menu (overflow)** — when space is limited (for example, if more than five levels of breadcrumbs appear), the omissions menu can be used to truncate the breadcrumbs. **The first and last two page links should be shown**, the rest of the crumbs are put away in the omission menu.

### When not to use

**Breadcrumbs and Back buttons** — when the site hierarchy / structure is **flat**, it is recommended to use **back buttons** instead of the breadcrumbs. In general, the breadcrumb component is not recommended for pages with a back button.

**Breadcrumbs should not replace the global navigation** — pages should still use the regular navigation menu.

**Use Steps for a multi-step process** — breadcrumbs as a navigation component should not be used in scenes where the user is guided through a multi-step process; when a **Steps** component should be used.

### Layout
Breadcrumbs are located in the **top left corner** of the page or module and should also be located **under the main navigation or heading** on the page.

### Content
Keep breadcrumb text tags as short and clear as possible. Page names at all levels should be short and accurately reflect the content of the page. Excessively long text content should be avoided.

If the breadcrumb text tag is too long, there are two ways to use it:
1. **Text tag truncation** — use an ellipsis to truncate the content, and after the mouse hover, a **tooltip** should be used to display the full content.
2. **Shorter alternatives** — use shorter alternatives to avoid breadcrumbs for long text labels.

### Interaction
**Mouse click** — by default, neither the breadcrumb separator nor the current page is clickable. Breadcrumbs with links added can be clicked on to jump to the corresponding page.

### Related
- Link
- Steps
- PageHeader
- Menu

---

## Dropdown

When there are too many commands, the alternative commands can be stored in the floating container that expands downward.

### Definition
Collapse alternative commands or menus into a floating container that expands downward.

### Anatomy

1. **Menu item (required)** — the menu item is to convey the content or operation currently selected by the user.
2. **Drop-down items (optional)** — display other menu items.
3. **Search (optional)** — search allows users to quickly find alternative menu items.

### Component Type — By menu / drop-down item style

1. **Menu item type** — 1) text-type menu items, 2) button-type menu items.
2. **Drop-down item type** — 1) text drop-down item, 2) left icon drop-down item, 3) right icon drop-down item.

### Component Type — By purpose

1. **Basic drop-down menu** — looks very similar to a text input field; the user can click on it to open a menu. Menu items can be composed of icons + text labels.
2. **Multi-level drop-down menu** — when there are multiple levels of operation commands, they float on the parent level and display the commands of the children.
3. **Group drop-down menu** — when there are **more than 10 commands** in the drop-down menu, or scroll bars appear in the floating layer, classify the commands. You can directly use the dividing line to classify; if the scene needs to clearly group the category, add the group title.
4. **Dropdown menu with search** — when there are **more than 25 operation commands**, support the search function to quickly find the specified related content.

### Component Status
Statuses: **default, hovering, click, and disabled**.
- **Menu disabled** — the user cannot activate; the menu is grayed out and the user cannot click.
- **Option disabled** — the option cannot be clicked, but does not affect the entire option. Choose a situation. The font of the disabled option is grayed out, and there will be **no Hover status** in the disabled option.

### When to use
The drop-down menu is often used to **filter or sort** the content on the page. The main usage scenarios are in the navigation, tool menu, and part of the operation set.

1. **In the navigation menu** — through the drop-down menu, product navigation can be grouped and placed together.
2. **In the Tools menu** — the toolbar is presented by using the drop-down menu.
3. **In some operation sets** — e.g. in the operation area of a table, a drop-down menu is often used to group multiple operations together.

### When not to use
1. If there are **two options** to choose from, it is best not to use the drop-down menu. In this case, use a **radio button**.
2. It is **not recommended to nest drop-down lists or use them to display overly complex information**. Make the selection of options as straightforward as possible.

### Layout — Eject direction
The drop-down panel in the drop-down menu supports specifying **6 pop-up orientations**: **up, top left, top right, bottom (default), bottom left, bottom right**.

### Copywriting Guide
1. The operation commands displayed in the drop-down menu should be **relevant**.
2. It is recommended that the **text label in the drop-down menu does not exceed 6 Chinese characters**.

### Interactive behavior
Supports **floating and clicking** two trigger methods to activate the drop-down floating layer.

1. **Mouse hovering trigger** — after moving into the drop-down menu area, the drop-down floating layer expands. When the user removes the mouse or clicks on other areas of the page or retracts the arrow, the drop-down floating layer is closed.
2. **Triggered by mouse click (left / right click)** — the user can click the mouse to expand the drop-down menu.

### Related
- Selector (Select) — Select is used for selection, while Dropdown is a collection of commands.

---

## Menu

A component to organize, arrange, and display a list of options.

### Definition
Menus are the **main form of navigation** in the system, and users can access target functions through menus.

### Anatomy
The menu consists of:
1. **Text labels** — the text label is the main element of the menu, indicating the functional module to which the menu item is linked.
2. **Icons (optional)** — icons can assist in illustrating text labels, and graphical representations can increase the efficiency of user identification of menu items.

### Component Type

| Component Type | Description |
|---|---|
| **Top navigation menu** | Appears as a page-level navigation; commonly used in information display class website. |
| **Side navigation menu** | Can be used with the top navigation menu as a secondary menu, or as a primary menu on its own. |
| **Float button menu** | Use the form of buoys to carry functions; generally located in the lower right corner of the page; suitable for carrying auxiliary functions. |

### Component Size
The **width of the side navigation** can be defined according to the length of the text label in the actual business. The common ones are **200, 220, 240, 260 px**.

### Component Status — 4
**Default, hover, active, disabled.** Default, hover, active 3 states **must** be presented; when the menu item is inaccessible due to permission or system reasons, the disabled state can be used.

### When to use
When the system has more functions, the navigation menu can be used to organize and split the functions to help users recognize the overall functions of the product more quickly and make it easy for them to find the target content quickly.

| Component Type | Description |
|---|---|
| **Top navigation menu** | When the system level is simple and the number of functions is small, the top navigation menu can be used for the "top and bottom layout". This is a simple overall visual layout, suitable for information display systems. |
| **Side navigation menu** | When the system has a simple hierarchy but a large number of functions, you can use the side navigation menu for "left-right layout". The vertical arrangement allows for more menu items to be displayed. |
| **Top Guide Menu & Side Guide Menu** | When the system has a simple hierarchy but a large number of functions, you can use the side navigation menu for "left-right layout". The vertical arrangement allows for more menu items to be displayed. |
| **Float button menu** | The buoy button menu is suitable for carrying auxiliary functions, without affecting the user's access to the main functions, to ensure the user's demand for convenient use of auxiliary functions. |

### Principles of use

- **Keep the menu flat** — a flat hierarchy allows more features to be exposed to users first, thus increasing the efficiency of reaching information and reducing operation steps.
- **Control the number of menu items** — according to **Miller's Law**, the average user can remember 5–9 items. Too many items will increase the user's selection time, too many menu items will also make the user feel intimidated by the system's extensive content.

### When not to use
Navigation menus are suitable for system-level functional navigation and **should not be used in the content and functional organization of sub-modules**, which should use **tabbed components** for information navigation.

### Copywriting Guide
Text tags need to clearly summarize the content of the module and should use **concise terms**, such as "Home", "Discover", "Wallet", etc.

### Related
- Tabs
