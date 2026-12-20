// Everything published on /blog and /research.
// To publish, add one object to the array. While a page has no posts it stays out of Google and the sitemap.
export type Block = { h: string } | { p: string } | { ul: string[] };

export const topics = {
  biopharma: { name: 'Biopharma research', text: 'Genes, diseases, targets and trials: what the public data shows, and where it runs out.' },
  market: { name: 'The market', text: 'Who is buying, what the rules are changing, and where the work gets stuck.' },
} as const;

type Base = {
  slug: string; // URL part, lowercase with hyphens
  title: string;
  description: string; // 150 to 160 characters, shown in Google results
  date: string; // YYYY-MM-DD
  body: Block[];
  sources?: { label: string; url: string }[];
};
export type Post = Base & ({ section: 'blog' } | { section: 'research'; topic: keyof typeof topics });
export type Section = Post['section'];

export const posts: Post[] = [];

export const postsIn = (section: Section) => posts.filter((p) => p.section === section).sort((a, b) => b.date.localeCompare(a.date));

export const longDate = (d: string) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d));
