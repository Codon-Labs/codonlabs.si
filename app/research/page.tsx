import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PostList from '@/components/PostList';
import { site } from '@/lib/content';
import { newestFirst, topics } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

const posts = newestFirst();

export const metadata: Metadata = {
  ...pageMeta('Research and Blogs', 'Research and blogs from Codon Labs on biopharma science, the pharma market and using AI at work.', '/research'),
  robots: posts.length ? undefined : { index: false, follow: true },
};

export default function Research() {
  return (
    <>
      <Nav />
      <main className="pub wrap">
        <header>
          <h1>Research and&nbsp;Blogs</h1>
          <p>Biopharma science, the pharma market, and what we learn from putting AI to work.</p>
        </header>
        {posts.length ? (
          <PostList posts={posts} />
        ) : (
          <div className="topics">
            {Object.entries(topics).map(([key, t]) => (
              <section key={key}>
                <div>
                  <h2>{t.name}</h2>
                  <p>{t.text}</p>
                </div>
                {key === 'practice' && (
                  <p className="topics-ask">
                    The first pieces are on their way. What should we look into? Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
                  </p>
                )}
              </section>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
