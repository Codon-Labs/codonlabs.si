'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Plays a section's animation once, when the reader reaches it.
// The server sends the finished state, so nothing is hidden without JavaScript or with reduced motion.
export default function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.anim = 'wait';
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.anim = 'go';
        io.disconnect();
      },
      { rootMargin: '0px 0px -22% 0px', threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
