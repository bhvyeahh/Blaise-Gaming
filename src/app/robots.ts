import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/beta';
export default function robots(): MetadataRoute.Robots {
  return process.env.VERCEL_ENV === 'production' ? { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/play/lobby', '/play/setup'] }, sitemap: `${SITE_URL}/sitemap.xml` } : { rules: { userAgent: '*', disallow: '/' } };
}
