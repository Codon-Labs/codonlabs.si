import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';

// Named on purpose: AI search, assistants that open a page for a user, and model training are all welcome.
const ai = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'MistralAI-User', 'Amazonbot', 'meta-externalagent', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: ai, allow: '/' },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
