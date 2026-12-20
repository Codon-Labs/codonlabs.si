import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/content';
import { ContactModalProvider } from '@/components/ContactModal';

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Codon Labs | GxP-ready AI consulting for pharma', template: '%s · Codon Labs' },
  description: site.description,
  openGraph: {
    title: 'Codon Labs: AI your quality team can sign off.',
    description: 'GxP-ready AI consulting and automation for the pharmaceutical industry.',
    url: '/',
    siteName: 'Codon Labs',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      description: site.description,
      email: site.email,
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email },
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': `${site.url}/#org` } },
  ],
};

export const viewport: Viewport = { themeColor: '#FFFFFF' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <ContactModalProvider>
          {children}
        </ContactModalProvider>
      </body>
    </html>
  );
}
