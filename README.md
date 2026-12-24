# Laser View 官网

此文件夹包含 ShowLeafy 的 Laser View 静态官网。页面支持简体中文和英文，首次访问跟随浏览器语言，手动选择后将语言偏好保存在当前浏览器的 localStorage 中。站点不包含远程脚本、统计跟踪、上传表单或需要构建的依赖。

## 网站目录

```text
主页/
├── index.html             产品主页
├── privacy/index.html     隐私政策
├── support/index.html     技术支持
├── assets/
│   ├── site.css           共用样式与响应式布局
│   ├── language.js        浏览器语言及手动语言切换
│   ├── screenshots.js     首页截图切换和当前状态
│   └── images/            产品截图、自制设计渲染图与网站图标
├── .nojekyll              静态站点发布
└── CNAME                  laser.showleafy.com
```

主页首屏展示两张可横向滑动的产品图片。第一张基于实际快览画面整理出 macOS 桌面，第二张为 Finder 实拍截图。下方功能示意仍使用 Laser View 渲染的自制设计。

## 本地预览

在项目根目录执行：

```sh
python3 -B -m http.server 8765 --bind 127.0.0.1 --directory 主页
```

访问 `http://127.0.0.1:8765/`。使用静态 HTTP 服务可验证页面之间的语言偏好、相对链接及目录路由。

## GitHub Pages 发布

站点已发布于 [LaserView-Website](https://github.com/chenhuanjie125/LaserView-Website)，发布源为 `main` 分支根目录。腾讯云 DNSPod 的 `laser` CNAME 指向 `chenhuanjie125.github.io`，GitHub Pages 自定义域名为 `laser.showleafy.com`。

更新时仅同步本目录网站内容至官网仓库，保留 `.nojekyll`、`CNAME` 及两个子目录。部署后重新验证下面三个正式 HTTPS URL、浏览器语言切换、移动端布局与邮箱链接。

发布维护参考 [GitHub Pages 官方指南](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) 和 [配置自定义域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)。

## App Store Connect

| 字段 | 地址 |
|---|---|
| Marketing URL（主页） | `https://laser.showleafy.com/` |
| Privacy Policy URL（隐私政策） | `https://laser.showleafy.com/privacy/` |
| Support URL（技术支持） | `https://laser.showleafy.com/support/` |

Apple 要求 macOS App 的隐私政策 URL 和支持 URL 有效，营销 URL 可选。还要求在 App 内便捷访问隐私政策，并提供有效的联系我们入口。上架前需核对最新应用版本的实际隐私行为、App Store Connect 隐私回答以及各地区适用的联系资料要求。

官方依据：[版本信息字段](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/) · [App 隐私](https://developer.apple.com/help/app-store-connect/reference/app-information/app-privacy/) · [App Review Guidelines 1.5、2.1 和 5.1.1](https://developer.apple.com/app-store/review/guidelines/)。

## 上架前维护事项

- 当前主页显示「即将在 Mac App Store 推出」。获得实际可访问的商店产品页面后，将该状态更新为有效的下载链接，保留支持格式入口。
- App 内的隐私政策和技术支持入口已指向上述正式页面，更新时复验打开与联系行为。
- 隐私页使用 GitHub Pages 托管。托管方式、DNS 代理或统计及第三方组件变化时更新政策。确认 ShowLeafy 的支持邮件可接收，并核对当地法规要求的联系资料。
- 保存版本、格式范围与资源限制以项目 `docs/FORMAT_SUPPORT_MATRIX.md` 中冻结的首版公开范围为依据。新增或调整兼容能力时同时更新网站及 App 内帮助。
