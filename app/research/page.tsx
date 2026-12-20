import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PostList from '@/components/PostList';
import { postsIn, topics } from '@/lib/posts';

const posts = postsIn('research');

export const metadata: Metadata = {
  title: 'Research',
  description: 'Research and writing from Codon Labs on biopharma science and the pharma market, with sources and methods shown.',
  alternates: { canonical: '/research' },
  robots: posts.length ? undefined : { index: false, follow: true },
};

export default function Research() {
  return (
    <>
      <Nav />
      <main className="pub wrap">
        <header>
          <h1>Research</h1>
          <p>Our work on biopharma research and the market. Every piece shows its sources and how we did it.</p>
        </header>
        <div className="topics">
          {Object.entries(topics).map(([key, t]) => {
            const list = posts.filter((p) => p.section === 'research' && p.topic === key);
            return (
              <section key={key} className={list.length ? undefined : 'soon'}>
                <div>
                  <h2>{t.name}</h2>
                  <p>{t.text}</p>
                </div>
                {list.length ? <PostList posts={list} /> : <p className="topic-note">Nothing published yet.</p>}
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
