# DSW 个人作品集与技术博客

基于 **Astro** + **GitHub Actions** 搭建的个人求职作品集与 Markdown 博客。

## 目录结构

```text
DSW_CV/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建部署
├── public/
│   ├── images/                    # 头像、顶部大图（可替换成你自己的图片）
│   └── resume.pdf                 # （可选）放你的简历 PDF
├── src/
│   ├── site.config.ts             # 网站名称、个人签名、社交链接、头像等配置
│   ├── content/
│   │   ├── pages/home.md          # 首页个人简介（Markdown）
│   │   ├── projects/              # 项目作品集（每个项目一个文件夹）
│   │   └── articles/              # 技术文章（支持同目录放图片）
│   ├── components/
│   ├── layouts/
│   └── pages/
└── astro.config.mjs               # site 与 base 路径配置
```

## 本地开发与预览

```bash
# 安装依赖
npm install

# 启动本地预览（默认 http://localhost:4321/DSW_CV/）
npm run dev

# 构建静态站点
npm run build
```

> Windows PowerShell 如果遇到脚本执行策略限制，可改用 `npm.cmd run dev` 或在 CMD / Git Bash 中运行。

## 日常内容维护

1. **修改个人信息**：编辑 `src/site.config.ts`（名称、标语、GitHub/邮箱、头像、简历 PDF 路径）。
2. **编辑首页个人简介**：直接修改 `src/content/pages/home.md`。
3. **新增项目**：在 `src/content/projects/` 下新建文件夹（如 `my-project/`），放入 `index.md` 和封面图 `cover.png`，在 frontmatter 中填写标题、简介、技术栈和链接。
4. **发布 Markdown 文章**：在 `src/content/articles/` 下新建文件夹（如 `my-post/`），把 `index.md` 和插图放在一起，正文中直接用 `![描述](./pic.png)` 引用。可在文章顶部 frontmatter 中设置 `priority: 10`（数字越大排越前，不填默认为 `0`，相同优先级按发布日期从新到旧排序）。

## 部署到 GitHub Pages

1. 将代码提交并推送到 GitHub 仓库的 `main` 分支：
   ```bash
   git add .
   git commit -m "init portfolio site"
   git push origin main
   ```
2. 打开 GitHub 仓库页面：**Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 等待 Actions 运行完成，即可通过 `https://geraltshaowen233.github.io/DSW_CV/` 访问你的网站。
