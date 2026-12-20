import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Codon Labs: AI your quality team can sign off.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The preview card shown when the site is shared on LinkedIn, WhatsApp, Slack etc.
export default async function OpengraphImage() {
  const font = await readFile(join(process.cwd(), 'assets/InstrumentSans-SemiBold.ttf'));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#fff', color: '#10151F', fontFamily: 'Instrument Sans' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 52, letterSpacing: -1.6 }}>
          <svg width="44" height="56" viewBox="0 0 88 112">
            <path fill="#10151F" d="M32 0H88V32H0A32 32 0 0 1 32 0Z" />
            <path fill="#1F3FD6" d="M0 40H32V72H0Z" />
            <path fill="#10151F" d="M0 80H88V112H32A32 32 0 0 1 0 80Z" />
          </svg>
          Codon Labs
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 108, letterSpacing: -4.6, lineHeight: 1.02 }}>
          <div>AI your quality team</div>
          <div style={{ color: '#1F3FD6' }}>can sign off.</div>
        </div>
        <div style={{ fontSize: 32, color: '#4A5464' }}>AI for regulated pharma</div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Instrument Sans', data: font, weight: 600, style: 'normal' }] },
  );
}
