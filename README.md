# 一石2000 · 安沙乡土家园

[浏览项目](https://weinixiong04.github.io/yishi2000/)

官网展示安沙花园实景、庄园与庭院设计、花园体验和场地预约。入园请通过一石小程序或园方电话确认。首页打开时自动静音循环播放 public/film 下的 24 秒实拍，garden 用于横屏，garden-portrait 用于竖屏。更新视频时请同步替换同名 WebP 封面，并核对自动播放与暂停功能。

## 开发与发布

使用 Node.js 24 和 npm。运行 `npm ci` 安装依赖，`npm run dev` 本地预览，`npm run build` 构建静态资源。main 分支保存网站源码，gh-pages 分支保存 dist 的发布内容。所有图像、样式和视频均使用站内相对路径。

## 国内官网

[xyishi.cn](https://xyishi.cn/) 使用 `npm run build -- --base=/yishi2000/` 构建。此构建会生成主域名的规范链接、分享图地址和页脚 ICP 备案链接。检查生成的 dist/index.html 后，将 dist 的内容放入发布目录的 yishi2000 子目录。仅更新 main 不会自动部署国内服务器。GitHub Pages 备用站继续使用默认构建。
