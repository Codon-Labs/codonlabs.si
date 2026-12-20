'use client';

import { useCallback, useRef } from 'react';
import { adoption } from '@/lib/content';
import { useScrub } from '@/lib/useScrub';

const { done, pilot, plan } = adoption;
const groups = [
  { key: 'done', count: done, label: 'have fully rolled them out' },
  { key: 'pilot', count: pilot, label: 'are in pilot' },
  { key: 'plan', count: plan, label: 'say they will build them' },
  { key: 'rest', count: 100 - done - pilot - plan, label: 'everyone else' },
].map((g, i, all) => ({ ...g, from: all.slice(0, i).reduce((n, x) => n + x.count, 0) }));

const squares = groups.flatMap((g) => Array.from({ length: g.count }, () => g.key));

// One square per leader. Scrolling fills them in and counts them up; scrolling back undoes it.
export default function Adoption() {
  const track = useRef<HTMLElement>(null);

  const draw = useCallback((progress: number) => {
    const n = Math.round(progress * 100);
    track.current?.querySelectorAll('.squares i').forEach((sq, i) => sq.classList.toggle('off', i >= n));
    track.current?.querySelectorAll('[data-count]').forEach((el, i) => {
      el.textContent = `${Math.min(groups[i].count, Math.max(0, n - groups[i].from))}%`;
    });
  }, []);
  useScrub(track, draw, 0.12);

  return (
    <section className="track stat" ref={track}>
      <div className="pin wrap">
        <h2>
          Many pharma teams plan AI agents. <span>Few have finished.</span>
        </h2>
        <div data-scrub role="img" aria-label={`Of 100 senior pharma leaders: ${groups.map((g) => `${g.count}% ${g.label}`).join(', ')}.`}>
          <div className="squares">
            {squares.map((key, i) => (
              <i key={i} className={key} />
            ))}
          </div>
          <ul className="key">
            {groups.map((g) => (
              <li key={g.key} className={g.key}>
                <strong data-count>{g.count}%</strong>
                {g.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
