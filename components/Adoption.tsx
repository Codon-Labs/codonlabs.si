'use client';

import { useCallback, useRef } from 'react';
import { adoption } from '@/lib/content';
import { useScrub } from '@/lib/useScrub';

const { done, pilot, plan } = adoption;
const groups = [
  { key: 'done', count: done, label: 'have fully rolled them out' },
  { key: 'pilot', count: pilot, label: 'are in pilot' },
  { key: 'plan', count: plan, label: 'say they will build them' },
  { key: 'rest', count: 100 - done - pilot - plan, label: 'are not explained in the source' },
].map((g, i, all) => ({ ...g, from: all.slice(0, i).reduce((n, x) => n + x.count, 0) }));

const squares = groups.flatMap((g) => Array.from({ length: g.count }, () => g.key));

// One square per leader. Scrolling fills them in and counts them up; scrolling back undoes it.
export default function Adoption() {
  const track = useRef<HTMLElement>(null);

  const draw = useCallback((progress: number) => {
    const n = Math.round(progress * 100);
    track.current?.querySelectorAll('.squares i').forEach((sq, i) => sq.classList.toggle('off', i >= n));
    track.current?.querySelectorAll('[data-count]').forEach((el, i) => {
      el.textContent = String(Math.min(groups[i].count, Math.max(0, n - groups[i].from)));
    });
  }, []);
  useScrub(track, draw, 0.12);

  return (
    <section className="track stat" ref={track}>
      <div className="pin wrap">
        <h2>
          Many pharma teams plan AI agents. <span>Few have finished.</span>
        </h2>
        <figure data-scrub>
          <div className="squares" aria-hidden="true">
            {squares.map((key, i) => (
              <i key={i} className={key} />
            ))}
          </div>
          <figcaption>
            <ul>
              {groups.map((g) => (
                <li key={g.key} className={g.key}>
                  <strong aria-hidden="true" data-count style={{ minWidth: `${String(g.count).length}ch` }}>
                    {g.count}
                  </strong>
                  <span className="sr">{g.count}</span> {g.label}
                </li>
              ))}
            </ul>
            <p>
              Answers from 100 senior pharma leaders. <a href={adoption.source}>Norstella research, published by Evaluate, December 2026</a>
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
