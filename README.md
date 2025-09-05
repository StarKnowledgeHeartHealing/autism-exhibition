# 自闭症主题展｜线上展厅（React + Vite）

一个可直接部署到 GitHub Pages 的最小可用模板：已包含首页、沉浸式体验区、基础组件与样式。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库（例如 `autism-exhibition`）。
2. 如需使用二级路径，修改 `vite.config.js` 的 `base` 为 `'/仓库名/'`。
3. 运行：

```bash
npm run deploy
```

## 资源放置

- 图片：`public/images/`，页面可用 `/images/xxx.jpg`
- 音频：`public/videos/`（示例使用 `audio1.mp3` 等占位）

## 路由

- 使用 `HashRouter` 以兼容 GitHub Pages 静态托管。

## 扩展建议

- 新增展区页面：在 `src/pages/` 新建并在 `App.jsx` 的 `<Routes>` 中注册。
- Q&A 收集：可替换为提交到 Google Forms / Airtable / Firebase。
