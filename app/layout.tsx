import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/content';
import { orgGraph } from '@/lib/seo';
import { ContactModalProvider } from '@/components/ContactModal';

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s · Codon Labs' },
  description: site.description,
  openGraph: {
    title: 'Codon Labs: AI your experts can sign off.',
    description: 'GxP-ready AI consulting and automation for the pharmaceutical industry.',
    url: '/',
    siteName: 'Codon Labs',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#FFFFFF' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgGraph) }} />
      </head>
      <body>
        <ContactModalProvider>
          {children}
        </ContactModalProvider>
      </body>
    </html>
  );
}
