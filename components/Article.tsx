import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/lib/content';
import { longDate, posts, type Section } from '@/lib/posts';
import LegalPage from './LegalPage';

// Shared by /blog/[slug] and /research/[slug]
export type Params = { params: Promise<{ slug: string }> };
const find = async (section: Section, { params }: Params) => {
  const { slug } = await params;
  return posts.find((p) => p.section === section && p.slug === slug);
};

export const paramsFor = (section: Section) => posts.filter((p) => p.section === section).map((p) => ({ slug: p.slug }));

export async function metadataFor(section: Section, props: Params): Promise<Metadata> {
  const p = await find(section, props);
  if (!p) return {};
  const url = `/${section}/${p.slug}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, type: 'article', publishedTime: p.date, url },
  };
}

export default async function Article({ section, ...props }: Params & { section: Section }) {
  const p = await find(section, props);
  if (!p) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    mainEntityOfPage: `${site.url}/${section}/${p.slug}`,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };
  return (
    <LegalPage title={p.title} byline={longDate(p.date)} back={section === 'blog' ? { href: '/blog', label: 'Blog' } : { href: '/research', label: 'Research' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {p.body.map((b, i) =>
        'h' in b ? (
          <h2 key={i}>{b.h}</h2>
        ) : 'ul' in b ? (
          <ul key={i}>
            {b.ul.map((li) => (
              <li key={li}>{li}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{b.p}</p>
        ),
      )}
      {p.sources && (
        <>
          <h2>Sources</h2>
          <ul>
            {p.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url}>{s.label}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </LegalPage>
  );
}
