# FuelCoder's Zoo

> Praise to Lord

基于 **Vue 3 + Vite + Vue Router** 构建的个人产品主页，遵循 Apple Human Interface Guidelines（浅色极简风格），包含 3D 收藏卡牌式产品入口、独立产品详情页、中英文切换及 GitHub Releases 实时下载中心。

## 展示产品

- **[codog](https://github.com/fuelcoder/codog)**：全平台（macOS / Windows / Linux / Android / iOS / iPadOS）流式文件加解密工具
- **[catcut](https://github.com/fuelcoder/catcut)**：无损极速视频切片与拼接复原工具（macOS / Windows / Linux）

## 本地开发与构建

```bash
# 安装依赖
npm install

# 启动本地热更新开发服务器
npm run dev

# 构建生产静态产物（输出至 dist/）
npm run build

# 预览生产构建结果
npm run preview
```

## 上线到 GitHub Pages（全自动构建）

项目已内置 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)：

1. 在 GitHub 上新建公开仓库 `fuelcoder.github.io`。
2. 推送本项目到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Launch FuelCoder's Zoo (Vue 3)"
   git branch -M main
   git remote add origin https://github.com/fuelcoder/fuelcoder.github.io.git
   git push -u origin main
   ```
3. 打开仓库的 **Settings → Pages**，将 **Source** 设置为 **GitHub Actions**。
4. 每次推送到 `main`，GitHub Actions 会自动执行 `npm run build` 并部署到 `https://fuelcoder.github.io`。
