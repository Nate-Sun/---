# 工资计时器 + Todo + 摸鱼计时器

一个可以直接部署到 Vercel 的 Vite + React + TypeScript 网页应用。

## 本地运行

```bash
pnpm install
pnpm run dev
```

打开 `http://127.0.0.1:5173`。

## 上传到 Vercel

最简单方式：

1. 打开 https://vercel.com
2. 登录后点击 `Add New...` -> `Project`
3. 选择上传项目，或者把项目传到 GitHub 后导入
4. Vercel 会读取 `vercel.json`
5. 确认配置：
   - Framework Preset: `Vite`
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
6. 点击 Deploy
7. 部署成功后复制 Vercel 给你的网址发给别人

别人只需要打开网址，不需要下载或安装任何东西。

## iPhone 添加到主屏幕

1. 用 iPhone 的 Safari 打开部署后的网址
2. 点击底部分享按钮
3. 选择“添加到主屏幕”
4. 点击“添加”

之后它会像一个独立 App 一样从桌面打开。
