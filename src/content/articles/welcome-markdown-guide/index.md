---
title: 如何使用 Markdown 写作并插入本地图片
subtitle: 一篇示例文章：演示本地图片引用、代码高亮、数学公式与目录生成
pubDate: 2026-12-01
priority: 0
tags:
  - 写作指南
  - Astro
---

这是一篇示例文章，用来演示本博客支持的 Markdown 写作方式。你可以随时删除它，或者照着它的结构写你的第一篇技术文章。

## 1. 文章与图片的目录结构

推荐**每篇文章一个文件夹**，把 `index.md` 和文章里用到的图片放在同一个目录下：

```text
src/content/articles/
└── my-first-post/
    ├── index.md
    ├── fig1.png
    └── diagram.svg
```

这样在 Markdown 里直接写相对路径就能引入图片，无需配置第三方图床：

```markdown
![自动部署流程示意图](./diagram.svg)
```

渲染效果如下：

![自动部署流程示意图](./diagram.svg)

## 2. 代码高亮

支持常见编程语言的语法高亮：

```ts
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

## 3. 数学公式（KaTeX）

如果你写图形学、算法或机器学习笔记，可以直接写 LaTeX 公式。行内公式例如 $E = mc^2$，块级公式如下：

$$
L_o(p, \omega_o) = L_e(p, \omega_o) + \int_{\Omega} f_r(p, \omega_i, \omega_o) L_i(p, \omega_i) (\omega_i \cdot n) \, d\omega_i
$$

## 4. 表格与引用

| 目录 | 用途 |
| --- | --- |
| `src/content/pages/home.md` | 首页个人简介 |
| `src/content/projects/` | 项目作品集（每个项目一个文件夹） |
| `src/content/articles/` | 技术文章（支持本地图片与标签筛选） |

> 提示：在文章顶部的 Frontmatter 中设置 `draft: true` 可以把未写完的文章存为草稿，不会发布到线上。
