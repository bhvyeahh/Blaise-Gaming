import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/beta';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/play', '/play/solo', '/play/brain-sync', '/play/poison-picks', '/privacy', '/terms', '/feedback'].map(path => ({ url: `${SITE_URL}${path}` }));
}
