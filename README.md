# 个人主页

个人主页源码，部署于 [GitHub Pages](https://qqhuang94.github.io)，通过自定义域名 [qqhuang.cn](https://qqhuang.cn) 访问。

## 本地预览

直接用浏览器打开 `index.html` 即可，无需构建工具。

## 目录结构

```
homepage/
├── index.html        # 主页
├── CNAME             # 自定义域名配置
├── css/
│   └── style.css     # 样式
├── js/
│   └── main.js       # 交互逻辑
├── assets/           # 图片等静态资源（头像放这里）
└── blog/             # 博客文章（每篇一个 .html 文件）
```

## 部署到 GitHub Pages

1. 在 GitHub 创建仓库 `qqhuang94.github.io`
2. 将本目录推送到该仓库的 `main` 分支
3. 进入仓库 Settings → Pages → Source 选择 `main` 分支根目录
4. 域名配置见下方

## 自定义域名配置

在域名服务商处添加以下 DNS 记录：

| 类型  | 主机记录 | 记录值                  |
|-------|----------|-------------------------|
| A     | @        | 185.199.108.153         |
| A     | @        | 185.199.109.153         |
| A     | @        | 185.199.110.153         |
| A     | @        | 185.199.111.153         |
| CNAME | www      | qqhuang94.github.io     |

DNS 生效后（通常几分钟到几小时），GitHub Pages 会自动签发 HTTPS 证书。
