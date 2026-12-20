import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/content';
import { longDate, posts, topics } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug);
};

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  if (!p) return {};
  const url = `/research/${p.slug}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, type: 'article', publishedTime: p.date, url },
  };
}

export default async function Article(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    mainEntityOfPage: `${site.url}/research/${p.slug}`,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };
  return (
    <LegalPage title={p.title} byline={`${topics[p.topic].name}, ${longDate(p.date)}`} back={{ href: '/research', label: 'Research and Blogs' }}>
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
