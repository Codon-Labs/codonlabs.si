import { llmsFullTxt, textResponse } from '@/lib/seo';

export const dynamic = 'force-static';
export const GET = () => textResponse(llmsFullTxt());
