'use client';

import { useEffect, useState } from 'react';
import { nav } from '@/lib/content';
import { Logo } from './Icons';
import { ModalButton } from './ContactModal';

export default function Nav() {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="/" className="brand" onClick={() => setMenu(false)}>
          <Logo />
        </a>
        <nav className={`links${menu ? ' open' : ''}`} id="menu" aria-label="Main" onClick={() => setMenu(false)}>
          {nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <ModalButton tab="book" className="btn btn-ink">
            Book a call
          </ModalButton>
        </nav>
        <button type="button" className="menu-btn" aria-controls="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
