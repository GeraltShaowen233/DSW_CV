import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// GitHub Pages 部署配置：
// 当前仓库名为 DSW_CV，部署后地址为 https://geraltshaowen233.github.io/DSW_CV/
// 如果以后改名为 GeraltShaowen233.github.io 根仓库，将 base 改为 '/' 即可。
export default defineConfig({
  site: 'https://geraltshaowen233.github.io',
  base: '/DSW_CV',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
