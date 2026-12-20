// Everything published on /research, articles and short posts alike.
// To publish, add one object to `posts`. While it is empty the page stays out of Google and the sitemap.
export type Block = { h: string } | { p: string } | { ul: string[] };

export const topics = {
  biopharma: { name: 'Biopharma research', text: 'Genes, diseases, targets and trials: what the public data shows, and where it runs out.' },
  market: { name: 'The market', text: 'Who is buying, what the rules are changing, and where the work gets stuck.' },
  practice: { name: 'AI at work', text: 'Practical notes on using AI in pharma teams: what helps, what fails, and how to check it.' },
} as const;

export type Post = {
  topic: keyof typeof topics;
  slug: string; // URL part, lowercase with hyphens
  title: string;
  description: string; // 150 to 160 characters, shown in Google results
  date: string; // YYYY-MM-DD
  body: Block[];
  sources?: { label: string; url: string }[];
};

export const posts: Post[] = [];

export const newestFirst = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const longDate = (d: string) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d));
