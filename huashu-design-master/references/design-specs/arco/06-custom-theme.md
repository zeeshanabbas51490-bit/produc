# 06 — Custom Theme

> Source: `https://arco.design/react/en-US/docs/theme`

A set of blue theme (**ArcoBlue**) is provided by default, and users can customize new themes according to their own needs, in order to meet the diverse needs of business and brand.

For the higher-level **Design Lab** platform workflow (visual configuration + code generation), see `08-design-lab.md`.

---

## 1. The Customization Layers

ArcoDesign defines a set of default particle variables (the **global variables in `components/style/theme/global.less`**). You can customize the theme by modifying and overlaying the particle variables.

Inside the component library, a **very detailed extraction of component style variables** has been done. For example:
- `components/Button/style/token.less` corresponds to the `Button` component,
- `components/Modal/style/token.less` corresponds to `Modal`,
- etc.

This means fine-grained customization of a single component is possible.

---

## 2. Less Variable Replacement (Build-Time Theming)

ArcoDesign uses **LESS** as the pre-compiled language. Through the **`modifyVars` function of LESS**, you can easily customize the style particle variables.

When Webpack is packing, all variables can be replaced by `modifyVars` of `less-loader`:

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
          modifyVars: {  // in less-loader@6 modifyVars config moved into lessOptions
            'arcoblue-6': '#f85959',  // override the primary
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

### In essence

> ArcoDesign has adopted **CSS custom properties** (CSS variables).
> So it is **not compatible with IE** browser.
> If IE compatibility is required, use the `postcss-custom-properties` plugin to inline the variables.

---

## 3. The Customization Workflow

1. **Decide what to override** — global particle (e.g. `arcoblue-6`) for a brand change, or per-component token for a single component look.
2. **Inject via `modifyVars`** in LESS loader (or use one of the official Arco plugins — see Quick Start).
3. **Verify dark mode** — the dark ramp is auto-derived from the light ramp, so changing `arcoblue-6` cascades into dark too.
4. **Use Design Lab** if you want a **no-code** theming experience that publishes an npm package.

---

## 4. Component-level Token Override (Fine-grained)

Each component exposes its own token file under `components/<Name>/style/token.less`. To customize one component without affecting others, override the variables in that file. For example, to change only the Button's background and border, override:

- `btn-primary-bg`
- `btn-primary-border`
- `btn-primary-color`
- `btn-padding-horizontal`
- `btn-border-radius`
- etc.

(See the actual `token.less` of each component for the complete list.)

---

## 5. Theme Package Distribution

The output of a customized theme is a normal npm package (e.g. `@arco-themes/theme-line`). To use it:

1. **Install** the package: `npm i @arco-themes/theme-line`.
2. **Remove the reference** to the default style of `@arco-design/web-react` (`@arco-design/web-react/dist/css/arco.css` or `…/dist/index.less`).
3. **Add configuration** in the bundler:
   - If using **on-demand**: use the `@arco-plugins/webpack-react` plugin (or its Rspack / Vite / Vue counterparts) and specify the theme package name via the `theme` field.
   - If **not using on-demand**:
     - Option A: import the LESS file directly: `import '@arco-themes/theme-line/index.less';`
     - Option B: import the CSS file: `import '@arco-themes/theme-line/css/arco.css';` (then verify the bundled component version matches the business project version).

---

## 6. ConfigProvider — Runtime Default-Property Overrides

For **runtime** (not build-time) defaults, use `ConfigProvider.componentConfig`. Example: globally disable focus-lock on Modal.

(See `16-spec-others.md → ConfigProvider` for the design guideline of this component, and `17-component-faq.md` for the `focusLock` example.)

---

## 7. The CSS Prefix Override

Sometimes you need to namespace the CSS to avoid conflict (e.g. when embedding into a host page that already has a `.btn`):

1. **Global via `ConfigProvider`:**
   ```
   <ConfigProvider prefixCls="byte">   // default is "arco"
     <App />
   </ConfigProvider>
   ```
2. **In LESS** via `modifyVars`:
   ```
   modifyVars: { prefix: 'byte' }
   ```
3. **For `Modal` / `Notification` / `Message` (created via static methods)**, use:
   ```
   Modal.config({ prefixCls: 'byte' });
   ```

After all three steps, the component CSS class name prefix and style prefix in ArcoDesign will become `byte-` instead of `arco-`.

---

## 8. Custom Theme — Heuristics for AI

| Need | Approach |
|---|---|
| Re-skin to a brand color | Override `arcoblue-6` (or any palette's `-6`) via `modifyVars`. |
| Tweak one component only | Override the per-component `token.less` variables. |
| Ship a theme to other teams | Publish a npm package and document the install steps (see Design Lab). |
| Change at runtime | Use `ConfigProvider.componentConfig` for default props. |
| Avoid `.arco-` collision | Set `prefix` / `prefixCls`. |
