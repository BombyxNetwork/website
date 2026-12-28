import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href },
    { url: new URL('/download', siteUrl).href },
    { url: new URL('/whitepaper', siteUrl).href },
    { url: new URL('/privacy', siteUrl).href },
  ];
}
