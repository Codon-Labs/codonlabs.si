import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';
import { newestFirst } from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${site.url}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
  ];
  const posts = newestFirst();
  if (posts.length) pages.push({ url: `${site.url}/research`, lastModified: new Date(posts[0].date), changeFrequency: 'weekly', priority: 0.7 });
  for (const p of posts) pages.push({ url: `${site.url}/research/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly', priority: 0.6 });
  return pages;
}
