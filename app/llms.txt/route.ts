import { llmsTxt, textResponse } from '@/lib/seo';

export const dynamic = 'force-static';
export const GET = () => textResponse(llmsTxt());
