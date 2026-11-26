# Mira Sokolova — Portfolio

一个纯静态的单页作品集，黑白编辑风格。视觉语言参考了深色画布、超大标题、药丸导航、人物肖像与竖条标记这套 UI 语法；内容与交互是为创意人作品集重新设计的，与音响、产品无关。

无框架、无构建步骤、无依赖。

## 功能

- **严格黑白**：整站只用黑、白与灰阶，没有彩色强调。
- **中英双语**：默认英文，页头 `EN / 中文` 即时切换，选择会被记住。
- **作品详情**：点击作品行打开原生 `<dialog>`，含大图、类别年份与项目故事。
- **响应式**：桌面双栏、平板单栏、手机端汉堡菜单。
- **克制的动效**：滚动淡入、跑马灯、悬停位移；尊重 `prefers-reduced-motion`。
- **图片不变形**：照片始终按原始 880 × 1184 比例显示，不做拉伸或强制裁切。

## 本地运行

任选一种静态服务器：

```bash
python3 -m http.server 3000
# 打开 http://localhost:3000
```

```bash
npx serve .
```

直接双击 `index.html` 也能看，但 `localStorage` 在 `file://` 下的行为因浏览器而异，建议用本地服务器。

## 文件结构

```
.
├── index.html   # 页面结构、data-i18n 标记、语言切换器
├── styles.css   # 设计变量、布局、中英文排版微调
├── app.js       # i18n 词典与切换、作品弹窗、滚动揭示、移动端菜单
├── assets/      # 黑白图片（肖像 2 张、作品 4 张，均为 880 × 1184）
└── README.md
```

## 语言（i18n）

- 所有文案通过 `data-i18n`、`data-i18n-alt`（图片 alt）、`data-i18n-aria`（无障碍标签）绑定键名。
- 词典在 `app.js` 顶部的 `I18N` 对象里，包含 `en` 与 `zh` 两套。
- 默认语言为英文，不跟随浏览器语言；切换后写入 `localStorage` 的 `mira-lang`。
- 作品弹窗的类别与故事通过 `data-meta-key` / `data-desc-key` 从当前语言的词典读取，因此切换语言后再打开弹窗即为对应语言。
- **新增一种语言**：在 `I18N` 里复制一份词典并翻译；在 `index.html` 的 `.lang` 中加一个按钮，例如 `<button type="button" data-set-lang="ja" aria-pressed="false">日本語</button>`。`applyLang()` 会自动处理其余部分。

## 交互

| 元素 | 行为 |
| --- | --- |
| 作品行 | 悬停时标题右移、行内出现微弱白色渐变；点击打开弹窗 |
| 弹窗 | 关闭按钮 / `Esc` / 点击遮罩关闭；打开时锁定页面滚动并聚焦关闭按钮 |
| 语言切换 | 即时替换文案，同时更新 `<html lang>`、`document.title` 与 meta description |
| 页头 | 滚动后加上毛玻璃背景与分隔线 |
| 移动端 | 汉堡菜单，点击链接或 `Esc` 关闭 |

## 无障碍

- 原生 `<dialog>` 自带焦点管理与遮罩。
- 语言按钮使用 `aria-pressed`，菜单按钮与弹窗带有随语言切换的 `aria-label`。
- 保留 `:focus-visible` 键盘焦点样式。
- 启用「减少动态效果」时，动画与过渡会被关闭。

## 浏览器支持

面向现代浏览器（近年的 Chrome / Edge / Safari / Firefox），用到了 `aspect-ratio`、`<dialog>`、`backdrop-filter`、`IntersectionObserver` 与 `localStorage`。不支持 `<dialog>` 的旧浏览器无法打开作品详情。

## 内容说明

「Mira Sokolova」是占位人物设定，作品、客户与数据均为虚构；图片由 AI 生成并统一处理为黑白。

## 部署

纯静态站点，把仓库根目录直接部署到任意静态托管即可（GitHub Pages、Netlify、Cloudflare Pages 等），无需构建命令。若部署在子路径下，请确认 `index.html` 中 `styles.css`、`app.js`、`assets/` 使用相对路径（当前即为相对路径）。
