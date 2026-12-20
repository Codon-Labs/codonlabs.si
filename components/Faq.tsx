import { faqs } from '@/lib/content';

// Native <details> accordion: works without JavaScript and is keyboard accessible
export default function Faq() {
  return (
    <div className="faq-list">
      {faqs.map((f) => (
        <details className="faq" key={f.q}>
          <summary>
            {f.q}
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
