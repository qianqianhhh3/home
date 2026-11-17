# 个人主页

像素风格个人主页，桌面 / 手机双版本自动适配，纯静态、零构建。

## 特性

- **单文件页面**：`index.html` / `desktop.html` / `phone.html` 的 CSS 与 JS 全部内联，无打包步骤
- **自动分流**：`index.html` 通过 UA 检测跳转到桌面版或手机版
- **字体自托管**：`Press Start 2P` 的 woff2 分片放在 `fonts/`，不依赖 Google Fonts，断网也能正常显示
- **零外部请求**：除页面自身资源外不加载任何第三方资源

## 目录结构

```
.
├── index.html      入口，按设备跳转
├── desktop.html    桌面版
├── phone.html      手机版
├── hero.png        头部插图
├── icon.png        站点图标
├── img/            配图
└── fonts/
    ├── fonts.css                  @font-face 声明
    └── PressStart2P-*.woff2       按 unicode-range 分片的字体
```

## 本地预览

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

> 直接双击 `index.html` 也能看，但 `file://` 下部分浏览器会限制字体加载，建议起一个本地服务。

## 部署

当前部署在 Cloudflare Workers，仓库改动推送后会自动构建发布。

## License

页面内容版权归作者所有。字体 `Press Start 2P` 采用 SIL Open Font License 1.1。
