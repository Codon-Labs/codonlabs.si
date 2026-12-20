import type { Metadata } from 'next';
import { approach, engagements, faqs, functions, services, site, updated } from './content';
import { longDate, newestFirst } from './posts';

const org = { '@id': `${site.url}/#org` };
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Codon Labs: AI your experts can sign off.' };

// Title, description, canonical link and share card for a page other than the home page
export const pageMeta = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
});

// Who we are, in the format search engines and AI assistants read. Only facts that are also on the page.
export const orgGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      ...org,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      description: site.description,
      disambiguatingDescription: 'AI consultancy for the pharmaceutical industry, at codonlabs.si.',
      email: site.email,
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, availableLanguage: 'en' },
      knowsAbout: ['AI in the pharmaceutical industry', 'GxP', 'Computerised system validation', 'GAMP 5', 'EU GMP Annex 11', 'EU GMP Annex 22 (draft)', 'EU AI Act', 'FDA 21 CFR Part 11', ...functions.slice(0, 5).map((f) => f.name)],
      makesOffer: services.map((_, i) => ({ '@type': 'Offer', itemOffered: { '@id': `${site.url}/#service-${i + 1}` } })),
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, inLanguage: 'en', publisher: org },
  ],
};

export const homeGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${site.url}/#page`,
      url: site.url,
      name: site.title,
      description: site.description,
      dateModified: updated.home,
      inLanguage: 'en',
      isPartOf: { '@id': `${site.url}/#website` },
      about: org,
    },
    ...services.map((s, i) => ({
      '@type': 'Service',
      '@id': `${site.url}/#service-${i + 1}`,
      name: s.title,
      description: `${s.text} Includes: ${s.items.join(', ')}.`,
      url: `${site.url}/#services`,
      provider: org,
      audience: { '@type': 'BusinessAudience', audienceType: 'Pharmaceutical companies' },
    })),
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faqpage`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

// /llms.txt: a short map of the site for AI assistants (llmstxt.org)
export const llmsTxt = () => {
  const posts = newestFirst();
  return `# ${site.name}

> ${site.description}

${site.name} works only with the pharmaceutical industry. AI prepares the work, every statement links to its source, and a qualified person approves the result. To start, book a 30-minute call at ${site.url}/#book or write to ${site.email}.

## Services

${list(services.map((s) => `[${s.title}](${site.url}/#services): ${s.text}`))}

## Pages

${list([
  `[Home](${site.url}): what we do, how we work, services and questions`,
  `[Full text](${site.url}/llms-full.txt): everything on the home page as plain Markdown`,
  ...(posts.length ? [`[Research and Blogs](${site.url}/research): biopharma science, the pharma market and AI at work`] : []),
])}
${posts.length ? `\n## Research and Blogs\n\n${list(posts.map((p) => `[${p.title}](${site.url}/research/${p.slug}): ${p.description}`))}\n` : ''}
## Optional

${list([`[Privacy](${site.url}/privacy)`, `[Terms & Conditions](${site.url}/terms)`])}
`;
};

// /llms-full.txt: the home page as Markdown, built from the same text as the page itself
export const llmsFullTxt = () => `# ${site.name}

> ${site.description}

Website: ${site.url}
Email: ${site.email}
Book a 30-minute call: ${site.url}/#book
Last updated: ${longDate(updated.home)}

## What the AI does and what your expert does

| Team | What the AI does | What your expert does |
| --- | --- | --- |
${functions.map((f) => `| ${f.name} | ${f.ai} | ${f.human} |`).join('\n')}

## How we work

${approach.map((a, i) => `### Step ${i + 1}: ${a.name}\n\n${a.text}\n\nYou get:\n\n${list(a.outputs)}`).join('\n\n')}

## Services

${services.map((s) => `### ${s.title}\n\n${s.text}\n\n${list(s.items)}`).join('\n\n')}

## Ways to start

${engagements.map((e) => `### ${e.name}\n\n${e.text}`).join('\n\n')}

## Questions and answers

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;

export const textResponse = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
