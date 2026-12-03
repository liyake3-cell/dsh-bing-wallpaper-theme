# Bing Wallpaper Theme / 必应每日壁纸主题

Sets the DeepSeek Harness conversation background to **Bing's wallpaper of the day** — full image, refreshed automatically. / 把 DeepSeek Harness 的对话页面背景设为**必应每日壁纸**，整张铺满、每天自动更新。

## What it does / 功能

- On startup, and every 6 hours after, fetches Bing's current wallpaper of the day. / 启动时（之后每 6 小时）拉取必应当天壁纸。
- The conversation page background becomes the full image — not a translucent wash. / 对话页面背景直接是整张图片，不是半透明淡染。
- An adaptive scrim keeps text readable: a white veil in light mode, a black veil in dark mode. / 一层自适应遮罩保证文字可读：亮色模式用白纱、暗色模式用黑纱。
- The sidebar keeps a light veil so its dense small text stays legible. / 侧边栏保留一层轻薄底色，密集小字依然清晰。
- Network failures leave the default theme untouched. / 网络失败时保留默认主题，不影响使用。

## Install / 安装

From the repo (source install): / 从仓库安装（源码安装）：

```sh
dsh plugin --profile web add https://github.com/liyake3-cell/dsh-bing-wallpaper-theme
```

Or in the app: **Plugins → Add plugin** and paste the repo URL. / 或在应用内 **插件 → 添加插件** 粘贴仓库地址。

From npm (once published): / 从 npm 安装（发布后）：

```sh
dsh plugin add dsh-bing-wallpaper-theme
```

## Screenshots / 截图

<!-- Add 1–8 screenshots under assets/ and list them in screenshots.json. -->

## License / 许可

MIT
