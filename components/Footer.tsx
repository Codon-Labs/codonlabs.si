import { site } from '@/lib/content';
import { Logo } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-row">
        <a href="/" className="foot-logo">
          <Logo />
        </a>
        <div className="foot-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href="/blog">Blog</a>
          <a href="/research">Research</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
        <p>© 2026 Codon Labs</p>
      </div>
    </footer>
  );
}
