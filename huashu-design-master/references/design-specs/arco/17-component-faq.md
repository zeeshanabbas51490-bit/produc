# 17 — Component FAQ (Common Pitfalls, Edge Cases)

> Source: `https://arco.design/react/en-US/docs/question` · `…/docs/changelog` · `…/docs/migrate_to_v2`
> A practical supplement to the spec files. This file collects the cross-component rules that an AI should apply whenever it generates or reviews Arco UI.

---

## 1. Coexistence with `antd` — Style Collision

**Problem:** If both `antd` and `arco-design` are used in the project, and **both use `less`** to import styles, then the LESS variables will overlay each other when compiling.

**Fix:** Use **CSS** to import styles, so the LESS variables will not be overlaid. (i.e. prefer `import '@arco-design/web-react/dist/css/arco.css';` over the LESS entry.)

## 2. SSR Support

**Does ArcoDesign support SSR?** Yes.

## 3. Popup Positioning / Scroll Tracking — `getPopupContainer`

**Problem:** When the popup realized by `Trigger` components (e.g. `Tooltip`, `Popover`, `Select`) has the **wrong position**, or the popup **does not follow the scroll** when scrolling.

**Why:** The popup box is **mounted under `<body>` by default**. If your scroll container is **not `body`**, the popup's positioning is broken.

**Fix:** Set `getPopupContainer` to mount the popup to your scrolling container. **Remember to add `position: relative`** to the style for the container set by `getPopupContainer`.

## 4. `Select` — `null` and `""` are Values, Not Placeholders

**Problem:** `null` and `''` are regarded as a value in Select, not as a placeholder.

**Implication:** An `<Option value={null}>` and an `<Option value={''}>` are both **real options**. If you want a "not selected" state, render the Select without an Option for the empty case and use the Select's own `placeholder` prop.

## 5. Tooltip-like Components Wrapping Custom Components

**Problem:** When `Tooltip` and other pop-up components wrap components, **the pop-up does not take effect**.

**Why:** The component needs to receive the attributes that `Tooltip` (etc.) sneaks to the **DOM** of the wrapping element. A custom component that doesn't forward the props to a real DOM will not receive the mouse events.

**Two solutions:**

1. **Wrap a div** outside the component:
   ```
   <Tooltip>
     <div>
       <MyComponent />
     </div>
   </Tooltip>
   ```

2. **Deconstruct the upper props in the component to the outermost DOM**:
   ```
   <Tooltip>
     <MyComponent />
   </Tooltip>

   function MyComponent(props) {
     const { a, b, c, ...rest } = props;
     return <div {...rest} />;
   }
   ```

## 6. Nested `Popconfirm` / `Tooltip` / `Popover` — Only One Takes Effect

**Problem:** When `Popconfirm`, `Tooltip`, and `Popover` are nested, only one of them takes effect.

Example:
```
<Popover /* ... */>
  <Tooltip /* .... */>
    <Button>click</Button>
  </Tooltip>
</Popover>
```
Result: `Tooltip` takes effect, `Popover` doesn't take effect.

**Fix:** Wrap a `span` tag outside `Tooltip`:
```
<Popover>
  <span>
    <Tooltip>
      <Button>click</Button>
    </Tooltip>
  </span>
</Popover>
```

## 7. CSS Class-name Prefix Override (`arco` → custom)

To replace the default `arco-` prefix (e.g. for embedding into a host page that already has its own prefix), you need **three** changes:

1. **Globally via `ConfigProvider`:**
   ```
   // The css class name prefix of all components will become "byte", default is "arco".
   <ConfigProvider prefixCls="byte">
     <App />
   </ConfigProvider>
   ```

2. **In LESS via `modifyVars`:**
   ```
   // webpack.config.js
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
               prefix: 'byte',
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

3. **For static-method dialogs (e.g. `Modal.info`, `Notification.success`, `Message.loading`):**
   ```
   Modal.config({ prefixCls: 'byte' });
   ```

After all three, the component CSS class name prefix and style prefix will become `byte-` instead of `arco-`.

## 8. Modal / Drawer Focus Lock

**Problem:** After `Modal` and `Drawer` are opened, the input component **outside** cannot be focused / typed in.

**Why:** `Modal` and `Drawer` enable `focusLock` by default, locking focus inside them.

**Two fixes:**
- Set `focusLock={false}` on the specific `Drawer` / `Modal`.
- Or use `ConfigProvider` for a global default:
  ```
  <ConfigProvider componentConfig={{ Modal: { focusLock: false }, Drawer: { focusLock: false } }}>
    <App />
  </ConfigProvider>
  ```

## 9. `Popover` / `Tooltip` / `Popconfirm` / `Trigger` Wrapping a Custom Component

The custom component must **receive the attributes passed in by `Trigger` / `Popover` / `Tooltip` / `Popconfirm`** and forward them to its root DOM. Otherwise the popup will not appear.

```
function Demo(props) {
  // Receive the properties passed in by Popover
  return <div {...props}> ... </div>;
}

<Popover>
  <Demo />
</Popover>
```

(If the custom component renders multiple roots, it is broken — use a single root.)

## 10. React 19 Compatibility

React 19 is supported. To use it, **import the adapter at the top of the entry file**:
```
import '@arco-design/web-react/es/_util/react-19-adapter';
```

## 11. On-demand Loading

`@arco-design/web-react` supports `tree shaking` by default, so:
```
import { Button } from '@arco-design/web-react';
```
is already on-demand.

If `tree-shaking` fails, or if you also want **style on-demand** and **icon on-demand**, use one of:

- **The official Arco plugin** — `@arco-plugins/unplugin-react` (multi-bundler), `@arco-plugins/webpack-react`, `@arco-plugins/vite-react`, `@arco-plugins/vite-vue`. Capabilities:
  - Component library styles are loaded on demand
  - Component library icons are loaded on demand
  - Theme exported by Design Lab is imported
  - Icon library replacement for component library
- **`babel-plugin-import`** for older Webpack setups (see `06-custom-theme.md` for the babel config).

## 12. Browser Support

| Browser | Supported from |
|---|---|
| **IE / Edge** | Edge 16 |
| **Firefox** | 31 |
| **Chrome** | 49 |
| **Safari** | 31 |
| **Opera** | 36 |
| **Electron** | last 2 versions |

> Note: CSS custom properties are used heavily. **IE is not compatible** with them — use the `postcss-custom-properties` plugin to inline variables if IE is required.

## 13. V2 Migration Highlights

For a project upgrading from v1, the major shifts are:
- New dark-mode API (`document.body.setAttribute('arco-theme', 'dark')`).
- The component library now ships as ES modules with first-class tree-shaking.
- ConfigProvider is the canonical place for global defaults (locale, prefixCls, componentConfig, rtl, renderEmpty).
- The `@arco-plugins/*` family replaced the older `@arco-design/arco-vite-plugin` / similar one-off plugins.

## 14. AI-Applicable Quick Rules

| Rule | Why |
|---|---|
| Popup position broken | Add `getPopupContainer` to the scroll container with `position: relative`. |
| Custom child of Tooltip/Popover invisible | Forward props to the root DOM. |
| Two popups nested | Wrap inner with a `<span>`. |
| External input blocked after Modal opens | Set `focusLock={false}` (or globally). |
| `arco-` prefix collision | Apply all three prefix overrides. |
| `antd` + `arco` style conflict | Import `arco.css` (not LESS) for arco. |
| React 19 issues | Import the `react-19-adapter` at the top of the entry. |
| `null` / `""` in Select treated as value | Don't use it for "unselected"; use `placeholder`. |
| Need style on-demand | Use `@arco-plugins/webpack-react` (or matching bundler variant) with the `theme` field. |
| Need to rename `arco-` prefix in static `Modal.info` etc. | Call `Modal.config({ prefixCls })` (and the equivalents). |
