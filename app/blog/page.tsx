import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PostList from '@/components/PostList';
import { ModalButton } from '@/components/ContactModal';
import { postsIn } from '@/lib/posts';

const posts = postsIn('blog');

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Practical notes from Codon Labs on using AI in quality, safety, regulatory and clinical work in pharma.',
  alternates: { canonical: '/blog' },
  robots: posts.length ? undefined : { index: false, follow: true },
};

export default function Blog() {
  return (
    <>
      <Nav />
      <main className="pub wrap">
        <header>
          <h1>Blog</h1>
          <p>Practical notes on using AI in quality, safety, regulatory and clinical work.</p>
        </header>
        {posts.length ? (
          <PostList posts={posts} />
        ) : (
          <section className="pub-empty">
            <h2>The first post is on its way.</h2>
            <div>
              <p>Is there something you would like us to write about? Tell us.</p>
              <ModalButton tab="message" className="btn btn-white">
                Send a message
              </ModalButton>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
