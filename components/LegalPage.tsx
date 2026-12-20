import type { ReactNode } from 'react';
import Nav from './Nav';
import Footer from './Footer';

// Shared shell for Privacy, Terms and the articles
export default function LegalPage({ title, updated, byline, back, children }: { title: string; updated?: string; byline?: string; back?: { href: string; label: string }; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="legal">
        <div className="wrap">
          {back && (
            <a className="back" href={back.href}>
              {back.label}
            </a>
          )}
          <h1>{title}</h1>
          <p className="updated">{byline ?? `Last updated: ${updated}`}</p>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
