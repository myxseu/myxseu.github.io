# 马钰翔的个人学术主页

纯静态网页，不需要安装任何东西，可以直接放到 GitHub Pages 上。

## 文件说明

- `index.html`：网页骨架，一般不用改
- `assets/js/data.js`：**所有内容都在这里**（简介、新闻、论文、教育、荣誉）。改内容只改这个文件
- `assets/css/style.css`：颜色和排版
- `assets/js/main.js`：中英文切换、深色模式、论文筛选、点击放大图片
- `assets/img/photo.jpg`：头像（竖版 3:4，600×800），换照片就用同名文件替换
- `assets/img/page1-*.jpg`：每篇论文完整的第一页图片（`thumb` 指向它）；点击会打开 `pdf` 字段里的 PDF（arXiv 论文链到 arXiv 的 PDF，SkillCIR 用 `assets/papers/` 里的正式版 PDF）

## 本地预览

直接双击 `index.html` 用浏览器打开即可。

## 部署到 GitHub Pages（约 5 分钟）

1. 登录 GitHub，新建一个仓库，名字必须是 `你的用户名.github.io`（比如用户名是 myxseu，就叫 `myxseu.github.io`），设为 Public。
2. 把本文件夹里的所有文件（包括隐藏文件 `.nojekyll`）上传到仓库根目录。
   - 网页上传：仓库页面点 Add file → Upload files，把文件夹内容拖进去，点 Commit。
   - 或命令行：
     ```bash
     git init
     git add .
     git commit -m "first version"
     git branch -M main
     git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
     git push -u origin main
     ```
3. 仓库 Settings → Pages，Source 选 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`，保存。
4. 等 1～2 分钟，打开 `https://你的用户名.github.io` 就能看到。

## 以后怎么更新

- 论文录用、拿奖、发新闻：改 `assets/js/data.js` 里对应的列表，保存后重新上传（或 `git push`）即可。
- 在审稿期、还没公开的论文先不放到主页上。等论文公开（arXiv 或录用）后，在 `data.js` 的 `pubs` 里照着已有条目的格式加一条即可。
- 加一篇新论文：把 PDF 第一页整页导出成图片（例如 `pdftoppm -f 1 -l 1 -r 150 -png paper.pdf page1`，再缩到宽 800 像素左右，不要裁剪），放进 `assets/img/`；在 `data.js` 里写上 `thumb`（图片路径）和 `pdf`（arXiv 的 PDF 链接，或放进 `assets/papers/` 的 PDF）。
- 论文按 `year` 分组显示；`highlight: true` 会加淡黄色底，用来标出自己是一作/共一的论文。
- 注意：审稿保密版 PDF 和它们的截图都不要上传到这个仓库。

### 新闻（News）怎么写
在 `assets/js/data.js` 的 `news` 里加一条：`pub` 填论文的 `id`，文字里写 `{title}`，页面会自动换成论文全名（斜体，点击跳到下面的论文条目）。`links` 可选，比如代码或 arXiv 链接。

### 浏览器标签页图标
`assets/img/favicon.svg`（主用）、`favicon-32.png`（老浏览器）、`apple-touch-icon.png`（苹果设备加到主屏幕时用），都是蓝底白色“马”字。标签页标题中文模式显示“马钰翔”，英文模式显示“马钰翔 | Yuxiang Ma”。
