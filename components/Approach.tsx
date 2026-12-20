'use client';

import { useEffect, useRef, useState } from 'react';
import { approach } from '@/lib/content';
import { LogoMark } from './Icons';

// Three steps, three parts of the symbol: the part for the step being read is filled in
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
        {approach.map((a) => (
          <li key={a.name}>
            <h3>{a.name}</h3>
            <p>{a.text}</p>
            <p className="ap-out">You get: {a.outputs.map((o) => o.charAt(0).toLowerCase() + o.slice(1)).join(', ')}.</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
