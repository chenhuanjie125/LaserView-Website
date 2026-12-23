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
│   └── images/            自制设计渲染图与网站图标
├── .nojekyll              静态站点发布
└── CNAME                  laser.showleafy.com
```

主页中的 Finder 界面为示意图。四张项目图来自本项目自制的 LightBurn 2.1.04 设计，通过 Laser View 的实际渲染器生成，均返回完整预览。这些图片与网站图标属于此次官网制作素材。没有引入第三方项目样本或网络素材。

## 本地预览

在项目根目录执行：

```sh
python3 -B -m http.server 8765 --bind 127.0.0.1 --directory 主页
```

访问 `http://127.0.0.1:8765/`。使用静态 HTTP 服务可验证页面之间的语言偏好、相对链接及目录路由。

## 后续 GitHub Pages 发布

1. 仅将本文件夹中的网站内容发布到独立的 Laser View 官网仓库或已配置的 Pages 构建产物中。若采用独立网站仓库，将本目录内容置于发布分支根目录，保留 `.nojekyll`、`CNAME` 及两个子目录。
2. 在 GitHub 仓库的 Settings → Pages 中选择对应发布源。配置自定义域名 `laser.showleafy.com`，根据实际 GitHub Pages 站点配置 DNS，验证域名后启用 HTTPS。
3. 验证下面三个正式 HTTPS URL，尤其是没有登录的公开访问、浏览器语言切换、移动端布局与邮箱链接。

发布时参考 [GitHub Pages 官方指南](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) 和 [配置自定义域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)。本目录的 CNAME 只是未来发布配置，实际 DNS 和 GitHub Pages 尚未变更。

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
- 将 App 内的隐私政策和技术支持入口指向上述正式页面，待网站发布后复验打开与联系行为。
- 隐私页按计划使用 GitHub Pages 托管，发布时确认实际托管、DNS 代理及任何统计或第三方组件是否与政策一致；如有所变化先更新政策。确认 ShowLeafy 的支持邮件可接收，并核对当地法规要求的联系资料。
- 保存版本、格式范围与资源限制以项目 `docs/FORMAT_SUPPORT_MATRIX.md` 中冻结的首版公开范围为依据。新增或调整兼容能力时同时更新网站及 App 内帮助。
