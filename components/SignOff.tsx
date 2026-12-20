'use client';

import { useEffect, useRef, useState } from 'react';
import { example } from '@/lib/content';
import { LogoMark } from './Icons';

// The brand promise as a working example: pick a sentence, see its source, clear the unsupported one, then sign.
export default function SignOff() {
  const [active, setActive] = useState(0);
  const [removed, setRemoved] = useState(false);
  const [signed, setSigned] = useState<string | null>(null);
  const signBtn = useRef<HTMLButtonElement>(null);
  const resetBtn = useRef<HTMLButtonElement>(null);
  const firstBtn = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  const lines = removed ? example.draft.filter((d) => d.sources.length) : example.draft;
  const current = lines[active];

  // Removing a sentence or signing takes the pressed button away, so hand focus to the next step
  useEffect(() => {
    if (!moved.current) return;
    (signed ? resetBtn : removed ? signBtn : firstBtn).current?.focus({ preventScroll: true });
  }, [removed, signed]);

  const remove = () => {
    moved.current = true;
    setRemoved(true);
    setActive(0);
  };
  const sign = () => {
    moved.current = true;
    setSigned(new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeStyle: 'short' }).format(new Date()));
  };
  const reset = () => {
    setSigned(null);
    setRemoved(false);
    setActive(0);
  };

  return (
    <section className="so" aria-label="Example: check an AI draft and sign it">
      <div className="so-head">
        <p>
          <strong>Deviation {example.id}</strong> {example.name}
        </p>
        <p className="so-sample">Sample data</p>
      </div>

      <div className="so-body">
        <div className="so-draft">
          <h3>AI draft</h3>
          <ol>
            {lines.map((d, i) => (
              <li key={d.text}>
                <button ref={i === 0 ? firstBtn : undefined} type="button" className={d.sources.length ? undefined : 'nosrc'} aria-pressed={active === i} onClick={() => setActive(i)}>
                  <span className="so-text">{d.text}</span>
                  <span className="so-src">{d.sources.length ? `${d.sources.length > 1 ? 'Lines' : 'Line'} ${d.sources.join(' and ')}` : 'No source found'}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="so-record">
          <h3>Batch record</h3>
          <ol>
            {example.record.map((r) => (
              <li key={r.n} className={current?.sources.includes(r.n) ? 'hit' : undefined}>
                <span className="so-n">{r.n}</span>
                <span className="so-time">{r.time}</span>
                <span>
                  <span className="so-mark">{r.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className={`so-foot${signed ? ' signed' : ''}`} aria-live="polite">
        {signed ? (
          <>
            <LogoMark className="so-stamp" />
            <dl>
              <div>
                <dt>Signed by</dt>
                <dd>You, as sample reviewer</dd>
              </div>
              <div>
                <dt>Date and time</dt>
                <dd>{signed}</dd>
              </div>
              <div>
                <dt>Meaning</dt>
                <dd>Reviewed and approved</dd>
              </div>
            </dl>
            <button ref={resetBtn} type="button" className="btn btn-line" onClick={reset}>
              Start again
            </button>
          </>
        ) : removed ? (
          <>
            <p>Every sentence now has a source.</p>
            <button ref={signBtn} type="button" className="btn btn-blue" onClick={sign}>
              Approve and sign
            </button>
          </>
        ) : (
          <>
            <p>Signing is locked. One sentence has no source in the record.</p>
            <button type="button" className="btn btn-line" onClick={remove}>
              Remove that sentence
            </button>
          </>
        )}
      </div>
    </section>
  );
}
