import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';
import { postsIn } from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${site.url}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
  ];
  for (const section of ['blog', 'research'] as const) {
    const list = postsIn(section);
    if (!list.length) continue;
    pages.push({ url: `${site.url}/${section}`, lastModified: new Date(list[0].date), changeFrequency: 'weekly', priority: 0.7 });
    for (const p of list) pages.push({ url: `${site.url}/${section}/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly', priority: 0.6 });
  }
  return pages;
}
