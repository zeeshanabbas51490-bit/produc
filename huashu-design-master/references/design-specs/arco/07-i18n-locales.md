# 07 — Internationalization (i18n)

> Source: `https://arco.design/react/en-US/docs/i18n`

All component texts are written in **Chinese (Simplified)** by default, and other languages can be enabled by setting a locale.

Internationalization is realized through the **`ConfigProvider`** component (see `16-spec-others.md`).

---

## 1. Method

```
import React from 'react';
import { ConfigProvider } from '@arco-design/web-react';
import enUS from '@arco-design/web-react/es/locale/en-US';

ReactDOM.render(
  <ConfigProvider locale={enUS}>
    <YourApp />
  </ConfigProvider>,
  CONTAINER,
);
```

---

## 2. Supported Languages

| Language | Language Code | Version |
|---|---|---|
| Simplified Chinese | `zh-CN` | — (default) |
| English | `en-US` | — |
| Japanese | `ja-JP` | — |
| Korean | `ko-KR` | — |
| Indonesian | `id-ID` | — |
| Thai | `th-TH` | — |
| Hong Kong, China | `zh-HK` | — |
| Taiwan, China | `zh-TW` | — |
| French, France | `fr-FR` | 2.28.0 |
| German, Germany | `de-DE` | 2.28.0 |
| Italian, Italy | `it-IT` | 2.28.0 |
| Spanish | `es-ES` | 2.28.0 |
| Vietnamese | `vi-VN` | 2.33.0 |
| Melayu (Malaysia) | `ms-MY` | 2.41.0 |

> If a new language is required, raise an issue in the ArcoDesign repo.
