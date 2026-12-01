export const SITE_CONFIG = {
  // 网站名称（显示在左上角导航栏和浏览器标签页）
  title: 'DSW Portfolio',
  // 你的名字（显示在首页主标题、侧边栏和页脚）
  author: '丁少文 (DSW)',
  // 一句话个人标语（显示在首页顶部大图下方）
  tagline: '热爱工程与创造 · 个人作品集与技术笔记',
  // 网站描述（用于 SEO）
  description: '个人求职作品集、项目复盘与技术文章博客。',
  // 侧边栏简短介绍
  sidebarBio: '在这里写一段 1–2 句话的个人简介，例如你的求职方向、核心技能或兴趣领域。',
  // 所在城市 / 状态（可选，留空不显示）
  location: '中国 · 求职中',
  // 个人头像（放在 public/images/ 下，或换成你自己的图片）
  avatar: '/images/avatar.svg',
  // 顶部默认背景图（放在 public/images/ 下，随时可替换成你喜欢的风景/作品大图）
  heroBanner: '/images/hero-bg.svg',
  // 简历 PDF 路径（把你的简历 PDF 放到 public/resume.pdf 即可生效，留空则隐藏按钮）
  resumePdf: '',
  // 社交与联系方式（留空则不显示对应图标）
  links: {
    github: 'https://github.com/GeraltShaowen233',
    email: 'mailto:your-email@example.com',
    // 可按需补充：
    // zhihu: 'https://www.zhihu.com/people/your-id',
    // bilibili: 'https://space.bilibili.com/your-id',
  },
  // 顶部导航栏菜单
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '文章', href: '/articles/' },
  ],
} as const;
