'use client';

import { useEffect, type RefObject } from 'react';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Ties a drawing to the scroll position: forward on the way down, backward on the way up.
// `track` is the tall section and its first child is the part that stays on screen (see .track in globals.css).
// Where that part is not pinned (phones, short windows), progress follows the [data-scrub] element instead.
// The server sends the finished state, which is also what readers with reduced motion keep.
export function useScrub(track: RefObject<HTMLElement | null>, draw: (progress: number) => void, lead: number) {
  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pin = el.firstElementChild as HTMLElement;
    const subject = el.querySelector('[data-scrub]') as HTMLElement;

    const target = () => {
      const vh = innerHeight;
      const css = getComputedStyle(pin);
      if (css.position === 'sticky') {
        const top = parseFloat(css.top);
        const start = top + lead * vh;
        const end = top - (el.offsetHeight - pin.offsetHeight) * 0.85;
        return clamp((start - el.getBoundingClientRect().top) / (start - end));
      }
      const r = subject.getBoundingClientRect();
      const start = vh * 0.9;
      const end = vh * 0.5 - r.height / 2;
      return clamp((start - r.top) / (start - end));
    };

    let at = target();
    let frame = 0;
    let last = 0;
    draw(at);

    // Ease towards the scroll position, so a mouse wheel does not make it jump
    const step = (now: number) => {
      const to = target();
      at += (to - at) * (1 - Math.exp(-Math.min(now - last, 50) / 110));
      last = now;
      if (Math.abs(to - at) < 0.0008) at = to;
      draw(at);
      frame = at === to ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', wake);
    return () => {
      removeEventListener('scroll', wake);
      removeEventListener('resize', wake);
      cancelAnimationFrame(frame);
    };
  }, [track, draw, lead]);
}
