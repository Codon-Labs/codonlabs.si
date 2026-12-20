'use client';

import { useEffect, useRef, useState } from 'react';
import { approach } from '@/lib/content';
import { LogoMark } from './Icons';

// Three steps, three parts of the symbol. The card being read takes the colour of the part it adds.
export default function Approach() {
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setStep(items.indexOf(e.target))), { rootMargin: '-45% 0px -45% 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ap">
      <div className="ap-mark" data-step={step}>
        <LogoMark />
      </div>
      <ol ref={list}>
        {approach.map((a, i) => (
          <li key={a.name} className={i === step ? 'now' : undefined}>
            <h3>{a.name}</h3>
            <p>{a.text}</p>
            <div className="ap-get">
              <h4>You get</h4>
              <ul>
                {a.outputs.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
