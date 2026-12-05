# 邱李香个人网站

AI 产品经理个人作品集：项目展示、公众号文章、个人经历。

## 本地预览

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:5173`。

## 内容管理

本地开发地址（`127.0.0.1` 或 `localhost`）页面底部有“内容管理”：

- 精选作品：维护项目卡片、GitHub 链接和在线 Demo 链接。
- 文章：新增文章，把公众号文章正文粘贴到正文框；图片默认不自动导入，避免带水印，使用“在光标处插入配图”上传原图。
- 保存后会写入 `public/content.json` 和 `public/uploads/`。

线上公开版不会显示内容管理入口，也没有写入接口。修改内容需要在本机保存后重新构建、推送。

## 构建与发布

```bash
npm run build
```

发布前运行 `npm run build:pages`，然后把 `docs/` 一起提交到 GitHub；Pages 选择 `main` 分支的 `/docs` 目录。
