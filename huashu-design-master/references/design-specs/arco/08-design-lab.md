# 08 — Design Lab (Style Configuration Platform)

> Source: `https://arco.design/docs/en-US/spec/...` and `https://arco.design/docs/en-US/designlab/...`

The **Arco Design Lab** (`https://arco.design/themes`) is a design system configuration platform aimed at **improving design and development efficiency**. It helps companies build a personalized design system, manage the design system, and improve the efficiency of the entire product-design process.

---

## 1. Preface — The Platform Is the Source

> The style configuration platform provides a series of **particle variables** (颗粒变量).
> These particle variables are defined here, whether you use them or not, it has nothing to do with what component library you use.
> In other words: **the platform is the source of all style variables**, and the Arco component library is just **the best practice for these style variables**.
> Other component libraries can also write their own component styles based on these style variables.

This is why customizing via the platform propagates to the whole product — colors, fonts, borders, shadows, sizes, and even individual component defaults are all driven from these particle variables.

---

## 2. Highlight Features

1. **Complete enterprise-level design system plan.**
2. **WYSIWYG pleasant configuration experience.**
3. **Collaborative design language easily maintains unity.**
4. **Release the system to generate a complete set of code packages intelligently** — users only need to customize the design system template provided by the platform, and release the design system after completing the relevant configuration. The platform will intelligently generate a code package and it can be put into production immediately.

---

## 3. Getting Started — A Few Steps

### 3.1 Create a design system with one click
- On the **Platform Home Page** (`https://arco.design/themes`), you can quickly create your own design system. The default style of the new system is the design style of Arco Design.
- If you see a design system you like in the system list, you can also use **one-click copy** in the operation menu to create your own design system based on that.

### 3.2 Style Configuration
Style configuration is divided into two parts: **Basic style** and **Component style**.

#### Basic Style
**Basic style: When the configuration of the basic style is modified, it has a strong influence on the global style.**

The basic style mainly includes a series of particle variables defined in the Arco Design design system, such as **color, font, size**, etc. It is a set of specifications agreed by design and front-end. As basic variables, they are referenced by basic components such as Button and Checkbox. Basic components are part of complex components such as Modal and Tree. Therefore, the modification of the basic variables will directly affect the design style of **all components**.

The basic style on the configuration page supports the configuration of:
- **Colors** (palette + semantic)
- **Fonts** (family, size, weight)
- **Borders** (width, radius, color)
- **Shadows** (4 levels)
- **Sizes** (4 standard component heights: 24/28/32/36)

Click the preview button in the upper right corner of the page to call up the preview page and see your configuration effect in real time.

#### Component Style Configuration
Fine-grained customization of the style of **individual components**.

Example with `Input`:
- The default Input is a flat design with a gray background and no borders.
- Select the example, you can modify its **background color** and **border color** in the right configuration panel to adjust the visual standard.

### 3.3 Developer Mode
Although the configuration platform provides a wealth of configuration items, there are always some requirements that cannot be achieved through configuration items. In the configuration panel, you can click the button in the upper right corner to enter the **developer mode**, and write the `less` code in the pop-up editor to achieve style coverage. **Because it involves code writing, it is recommended that the R&D students can modify it.**

### 3.4 How to use in the project
After the configuration is complete, click the **publish** button in the upper right corner to configure the relevant information in the pop-up publishing pop-up window, and execute the publishing process to publish the theme configuration to **npm**.

How to apply the theme configuration to the business project: see [How to use theme package in project](https://arco.design/docs/designlab/use-theme-package) (also summarized in `06-custom-theme.md`).

---

## 4. Use Theme Package in Project

After the theme is configured and published by the style configuration platform, you can see the **npm package** published by yourself on npm. The following uses `@arco-themes/theme-line` as an example.

### Install
```
npm i @arco-themes/theme-line
```

### Use in the project

**Step 1 — Remove the reference to the default style of the Arco component library**

Make sure to remove references to the `@arco-design/web-react` component library style files in the project, such as:
- `@arco-design/web-react/dist/css/arco.css`
- or `@arco-design/web-react/dist/index.less`

**Step 2 — Add configuration items**

Confirm whether the project needs to use **load on demand** for the style.

#### Need to load styles on demand
Introduce the theme package through the [Arco plugins](https://github.com/arco-design/arco-plugins/blob/main/README.md).

Introduce the `@arco-plugins/webpack-react` plugin in the webpack configuration. Specify the theme package name through the `theme` field.
```
const ArcoWebpackPlugin = require('@arco-plugins/webpack-react');
// webpack config
{
  plugins: [
    new ArcoWebpackPlugin({
      theme: '@arco-themes/theme-line',
    }),
  ],
}
```

#### Don't need to load on demand (choose one of the following two)

**Option A** — Introduce the LESS file directly into the project:
```
import '@arco-themes/theme-line/index.less';
```

**Option B** — Import CSS files directly into the project:
```
import '@arco-themes/theme-line/css/arco.css';
```

> When directly importing the CSS file, you need to check whether it is consistent with the component library version used in the business project. Mainly because the CSS is packaged according to the specified version of the component library when the theme is released.

### QA
- **Q: The style configured using the developer mode does not take effect?**
  - If you use the on-demand loading of styles, please upgrade the ArcoWebpack plugin to the latest version.
  - If you don't use styles to load on demand, please check if you have introduced the theme package `index.less` in your project.

---

## 5. Use Config Provider (Global Default-Property Overrides)

The platform provides a configuration function for the **global default properties of components**.

### Use in the project

**Step 1** — Configure on the DesignLab. Use the DesignLab to configure the corresponding global default properties.

**Step 2** — Publish theme package. After the configuration is complete, publish the theme package. The relevant configuration files are included in the theme package product.

**Step 3** — Product usage. After installing the latest theme package, import `componentConfig` from the theme package and use it with `ConfigProvider`.

```
import { ConfigProvider } from '@arco-design/web-react';
import { componentConfig } from '@arco-design/theme-line/config'; // your theme package name

export default () => {
  return (
    <ConfigProvider componentConfig={componentConfig}>
      {...}
    </ConfigProvider>
  );
};
```

### FAQ
- **Q: The configured style does not take effect in the DesignLab?**
  - The global properties of components have lower priority, mostly because the corresponding properties have been overridden by the code in the configuration platform.
  - Or the currently configured properties need to be used with other properties in the component. (Even if the DesignLab is not displayed, the product of the theme package will still cover the relevant configuration.)

---

## 6. Partially Apply Dark Style

In the component library, the default dark style is mounted on the body. For details on how to switch, see `05-dark-mode.md`. The specific performance can also be checked by clicking on the upper right corner of the official website to switch the theme.

However, in actual business scenarios, sometimes **part of the page or part of the content of the page** needs to be rendered in a dark style. This is achieved by **changing the dark style application location** via the LESS variable `arco-theme-tag`.

**Implementation steps** (see `05-dark-mode.md → 4. Partial Dark Mode` for the full code):

1. Confirm that the **LESS** style file of the component library is referenced in the project, not CSS.
2. Configure the value of the override variable `arco-theme-tag` in `less-loader` (e.g. to `.arco-theme`).
3. Add the class name `arco-theme` to the body tag, and set the class name `arco-theme` plus the attribute `arco-theme="dark"` on the label that you want to apply the dark style to.

---

## 7. Design Lab Workflow Heuristics for AI

| Step | Output |
|---|---|
| 1. Brand decision | Choose the 13-palette brand color (most teams pick `arcoblue`, `purple`, or a custom HEX). |
| 2. Override `*-6` in Design Lab | All semantic tokens (Primary, Success, Warning, Danger, Link) auto-recompute. |
| 3. Tweak component tokens | For unusual surfaces (e.g. Input with no border + tinted background). |
| 4. Use Developer Mode | For things the form does not expose (e.g. an obscure inner padding). |
| 5. Publish npm package | `npm i @your-org/theme-x`. |
| 6. Wire via `ArcoWebpackPlugin` | Auto-applied for on-demand builds. |
| 7. Configure `ConfigProvider.componentConfig` | For runtime default props. |
