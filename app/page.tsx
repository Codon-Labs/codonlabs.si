import type { Metadata } from 'next';
import { annex22, faqs, functions, hero, services, site, standards } from '@/lib/content';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import SignOff from '@/components/SignOff';
import Adoption from '@/components/Adoption';
import Approach from '@/components/Approach';
import Faq from '@/components/Faq';
import HeroArt from '@/components/HeroArt';
import Reveal from '@/components/Reveal';
import ServiceArt from '@/components/ServiceArt';
import Start from '@/components/Start';
import { ModalButton } from '@/components/ContactModal';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Nav />
      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <h1>
                {hero.title.map((line) => (
                  <span key={line}>{line} </span>
                ))}
              </h1>
              <p>{hero.lede}</p>
              <ModalButton tab="book" className="btn btn-hero">
                Book a call
              </ModalButton>
            </div>
            <HeroArt />
          </div>
        </section>

        <section className="demo">
          <div className="wrap">
            <div className="demo-head">
              <h2>Check the draft, then sign it.</h2>
              <p>AI has written up a deviation, but one sentence has no source. Select each sentence to see where it came from, remove the bad one, and sign.</p>
            </div>
            <Reveal>
              <SignOff />
            </Reveal>
          </div>
        </section>

        <Adoption />

        <section className="block wrap" id="work">
          <h2>AI prepares the work. Your experts decide.</h2>
          <table className="fn">
            <thead>
              <tr>
                <th scope="col">Team</th>
                <th scope="col">What the AI does</th>
                <th scope="col">What your expert does</th>
              </tr>
            </thead>
            <tbody>
              {functions.map((f) => (
                <tr key={f.name}>
                  <th scope="row">{f.name}</th>
                  <td data-label="AI">{f.ai}</td>
                  <td data-label="Your expert">{f.human}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="block mist" id="approach">
          <div className="wrap">
            <h2>Three steps from process to working system</h2>
            <Approach />
          </div>
        </section>

        <section className="block wrap svc" id="services">
          <h2>What you can hire us for</h2>
          <div className="stack">
            {services.map((s, i) => (
              <article key={s.title} style={{ '--i': i } as React.CSSProperties}>
                <div className="svc-copy">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
                <ServiceArt index={i} />
              </article>
            ))}
          </div>
          <div className="svc-help">
            <p>Not sure which one you need? Tell us about the process and we’ll tell you where to start.</p>
            <ModalButton tab="message" className="btn btn-line">
              Send a message
            </ModalButton>
          </div>
        </section>

        <section className="rules" id="standards">
          <div className="wrap">
            <h2>Some decisions should not go to generative AI.</h2>
            <div className="rules-grid">
              <h3>The rules we design to</h3>
              <p>
                The <a href={annex22}>draft of EU GMP Annex 22</a> keeps generative AI out of critical manufacturing decisions, and we design to that line. We use it to draft, summarise and prepare. When a process needs a simpler
                tool, we say so.
              </p>
            </div>
            <dl>
              {standards.map((s) => (
                <div key={s.name}>
                  <dt>{s.name}</dt>
                  <dd>{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Start />

        <section className="block wrap faq-sec" id="faq">
          <h2>Questions</h2>
          <Faq />
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Show us the process that slows you down.</h2>
            <div className="contact-row">
              <p>
                In 30 minutes we will tell you where AI can help first, and where it can’t. Or write to <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
              <div className="actions">
                <ModalButton tab="book" className="btn btn-white">
                  Book a call
                </ModalButton>
                <ModalButton tab="message" className="btn btn-outline">
                  Send a message
                </ModalButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
