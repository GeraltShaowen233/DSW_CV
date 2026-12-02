/**
 * 为站内路径自动拼接 Astro 的 base 前缀（例如 /DSW_CV），
 * 确保在 GitHub Pages 子路径部署和根域名部署下链接都能正常访问。
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

/**
 * 文章排序：优先按 priority 从高到低；优先级相同时按发布日期从新到旧。
 */
export function sortArticles<T extends { data: { priority: number; pubDate?: Date } }>(
  articles: T[]
): T[] {
  return [...articles].sort((a, b) => {
    if (b.data.priority !== a.data.priority) {
      return b.data.priority - a.data.priority;
    }
    const timeA = a.data.pubDate ? a.data.pubDate.valueOf() : 0;
    const timeB = b.data.pubDate ? b.data.pubDate.valueOf() : 0;
    return timeB - timeA;
  });
}
