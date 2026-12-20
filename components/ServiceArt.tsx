import type { CSSProperties } from 'react';
import Reveal from './Reveal';

// One sample deliverable per service. All of it is invented and labelled as a sample on the page.
const v = (vars: Record<string, number>) => vars as CSSProperties;

const ranked = [
  { name: 'Deviation summaries', note: 'High value, low risk', from: 2 },
  { name: 'Literature screening', note: 'High value, medium risk', from: 3 },
  { name: 'Batch record review', note: 'Medium value, medium risk', from: 0 },
  { name: 'Label changes', note: 'Low value, high risk', from: 1 },
];
const flow = [
  { name: 'A safety email arrives', note: 'From the shared inbox' },
  { name: 'AI drafts the case', note: 'Each field links to the email' },
  { name: 'Your safety expert checks it', note: 'Corrects, then approves', human: true },
  { name: 'The case is saved', note: 'In the safety system you already use' },
];
const tests = [
  { name: 'Shows a source for every sentence', ok: true },
  { name: 'Blocks signing when a source is missing', ok: true },
  { name: 'Records who changed what, and when', ok: true },
  { name: 'Limits access by role', ok: false },
];
const handover = [
  { name: 'Build', ours: 0.75 },
  { name: 'Pilot', ours: 0.45 },
  { name: 'Live', ours: 0.1 },
];

function Sheet({ title, kind, children }: { title: string; kind: string; children: React.ReactNode }) {
  return (
    <Reveal className={`art ${kind}`}>
      <p className="art-head">
        <strong>{title}</strong> <span>Sample</span>
      </p>
      {children}
    </Reveal>
  );
}

const art = [
  <Sheet key="rank" title="Use cases, ranked" kind="art-rank">
    <ol>
      {ranked.map((r, i) => (
        <li key={r.name} style={v({ '--move': r.from - i })}>
          <b>{i + 1}</b>
          <span>
            <strong>{r.name}</strong>
            {r.note}
          </span>
          {i === 0 && <em>Start here</em>}
        </li>
      ))}
    </ol>
  </Sheet>,
  <Sheet key="flow" title="Adverse event intake" kind="art-flow">
    <ol>
      {flow.map((f, i) => (
        <li key={f.name} className={f.human ? 'human' : undefined} style={v({ '--i': i })}>
          <span>
            <strong>{f.name}</strong>
            {f.note}
          </span>
        </li>
      ))}
    </ol>
  </Sheet>,
  <Sheet key="test" title="Validation tests" kind="art-test">
    <ul>
      {tests.map((t, i) => (
        <li key={t.name} style={v({ '--i': i })}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {t.ok ? <path pathLength={1} d="M5 12.5L10 17.5L19 7" /> : <path pathLength={1} d="M6 12H18" />}
          </svg>
          <strong>{t.name}</strong>
          <span>{t.ok ? 'Passed' : 'In review'}</span>
        </li>
      ))}
    </ul>
  </Sheet>,
  <Sheet key="hand" title="Who does the work" kind="art-hand">
    <ul>
      {handover.map((h, i) => (
        <li key={h.name} style={v({ '--i': i, '--ours': h.ours })}>
          <strong>{h.name}</strong>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
    <p className="art-key">
      <span>Codon Labs</span>
      <span>Your team</span>
    </p>
  </Sheet>,
];

export default function ServiceArt({ index }: { index: number }) {
  return art[index];
}
