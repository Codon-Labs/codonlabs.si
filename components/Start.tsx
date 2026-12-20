'use client';

import { useCallback, useRef } from 'react';
import { engagements } from '@/lib/content';
import { useScrub } from '@/lib/useScrub';

const part = (p: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

// Each step is built from the ground up as you scroll, and its words arrive once there is room for them
export default function Start() {
  const track = useRef<HTMLElement>(null);

  const draw = useCallback((progress: number) => {
    track.current?.querySelectorAll<HTMLElement>('.en li').forEach((card, i) => {
      const from = i * 0.31;
      const words = card.firstElementChild as HTMLElement;
      const shown = part(progress, from + 0.17, from + 0.36);
      card.style.clipPath = `inset(${(1 - part(progress, from, from + 0.34)) * 100}% 0 0 round 12px)`;
      words.style.opacity = String(shown);
      words.style.transform = `translateY(${(1 - shown) * 20}px)`;
    });
  }, []);
  useScrub(track, draw, 0.3);

  return (
    <section className="track start" id="start" ref={track}>
      <div className="pin wrap">
        <h2>
          Prove it once. <span>Then roll it out.</span>
        </h2>
        <ol className="en" data-scrub>
          {engagements.map((e) => (
            <li key={e.name}>
              <div>
                <h3>{e.name}</h3>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
