# 05 — Dark Mode

> Source: `https://arco.design/react/en-US/docs/dark` · `…/designlab/partial-dark`

The component library has a built-in dark theme. You can easily switch to dark mode or simply **adjust the color palette to automatically generate a new dark theme** based on the color palette.

Click the icon in the upper-right corner of the official site to switch the dark mode and preview.

---

## 1. Switch to Dark Mode

The component library uses **`arco-theme` attribute of the `<body>` tag** to indicate the current theme, so you only need to modify this property to switch the theme.

```
// Set dark theme
document.body.setAttribute('arco-theme', 'dark');

// Restore bright theme
document.body.removeAttribute('arco-theme');
```

**Note:** Setting `arco-theme` to `dark` only switches the **component library** to dark mode. You also need to use the **CSS variables** below to adjust the overall page style to dark.

### Auto-follow the system theme

```
const darkThemeMq = window.matchMedia('(prefers-color-scheme: dark)');
darkThemeMq.addEventListener('change', (e) => {
  if (e.matches) {
    document.body.setAttribute('arco-theme', 'dark');
  } else {
    document.body.removeAttribute('arco-theme');
  }
});
```

### Page background and font

```
body {
  background-color: var(--color-bg-1);
  color: var(--color-text-1);
}
```

---

## 2. Theory

ArcoDesign uses **CSS custom properties (CSS variables)** to build the dark theme. There are two sets of color palettes built into the component:

1. A **bright (light) color palette** (default)
2. A **dark color palette** auto-generated from the bright one

LESS variables and CSS variables **co-exist** in ArcoDesign, and the color algorithm for bright and dark colors is built-in. This means:

> If you want to change the dominant color, you only need to change the value of `@arcoblue-6`. The algorithm will automatically generate colors from 1 to 10 for you, and will also automatically generate the inverted colors from 1 to 10 in dark colors.

See `04-color-palette.md` for the bright ramp; the dark ramp is the auto-inverted counterpart.

---

## 3. Variable Mapping (Light → Dark)

**Use the variables below to adjust the background and text on the page** to an appropriate color so it matches the dark theme of the component library.

### 3.1 Background

| Variable | Role | Light | Dark |
|---|---|---|---|
| `--color-bg-1` | Overall background | `#fff` | `#17171A` |
| `--color-bg-2` | First level container background | `#fff` | `#232324` |
| `--color-bg-3` | Secondary container background | `#fff` | `#2A2A2B` |
| `--color-bg-4` | Three-level container background | `#fff` | `#313132` |
| `--color-bg-5` | Dropdown, Tooltip background | `#fff` | `#373739` |

### 3.2 Text

| Variable | Role | Light | Dark |
|---|---|---|---|
| `--color-text-1` | Title | `#1D2129` | `rgba(255, 255, 255, 0.9)` |
| `--color-text-2` | Paragraph | `#4E5969` | `rgba(255, 255, 255, 0.7)` |
| `--color-text-3` | Secondary | `#86909C` | `rgba(255, 255, 255, 0.5)` |
| `--color-text-4` | Disabled | `#C9CDD4` | `rgba(255, 255, 255, 0.3)` |

---

## 4. Partial Dark Mode (局部暗黑)

In actual business, sometimes only **part of a page or part of the content** of a page needs to be rendered in a dark style. This is achieved by changing the dark style application location via the LESS variable **`arco-theme-tag`**.

### Steps

1. **Confirm that the LESS style file of the component library is referenced in the project, not CSS** — because you need to modify a LESS variable, the project must compile LESS.
2. **Configure the value of the override variable `arco-theme-tag` in `less-loader`.** Example: configure `arco-theme-tag` to `.arco-theme`.

   ```
   // webpack.config.js (less-loader@6+)
   module.exports = {
     rules: [{
       test: /\.less$/,
       use: [
         'style-loader',
         'css-loader',
         {
           loader: 'less-loader',
           options: {
             modifyVars: {
               'arco-theme-tag': '.arco-theme', // override
             },
             javascriptEnabled: true,
           },
         },
       ],
       ...
     }],
     ...
   };
   ```

3. **Add the class name in the HTML tag.**
   - Add the class name `arco-theme` to the body tag.
   - Add the class name `arco-theme` and the attribute `arco-theme="dark"` on the label that you want to apply the dark style to.

   The class name is added to the body because **all the CSS variables are defined on `.arco-theme`**. If it is not set, there will be a problem of style display.

This way a single sub-tree can render darkly while the rest of the page stays light.

---

## 5. Dark Mode Design Heuristics for AI

1. **Never hard-code a hex value in dark mode.** Always reference the semantic token (`--color-bg-1`, `--color-text-1`, etc.).
2. **Contrast must still meet WCAG.** In dark mode the `-1` text color (`rgba(255,255,255,0.3)`) is intentionally low-contrast — use only for genuinely disabled or watermark content.
3. **Borders in dark mode use gray-5 / gray-6** in the bright ramp's dark-inverted counterpart, not bright-mode gray-3.
4. **Primary color steps stay the same in dark mode** (`arcoblue-6` is still the brand color) — only the neutral ramp inverts.
5. **Use 5 distinct background levels** to create Z-axis separation: `--color-bg-1` (page) → `2` (card) → `3` (nested) → `4` (deepest container) → `5` (popup/tooltip).
