export const SITE_URL = 'https://banterbox.vercel.app';
export const SUPPORT_EMAIL = 'hello@layoutory.in';
export const EMAIL_UPDATES_ENABLED = process.env.NEXT_PUBLIC_BANTERBOX_EMAIL_UPDATES === 'true';
export const PUBLIC_ANALYTICS_PATHS = ['/', '/play', '/play/setup', '/play/solo', '/play/brain-sync', '/play/poison-picks', '/privacy', '/terms', '/feedback'] as const;
export function isPublicAnalyticsUrl(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.origin === SITE_URL && !url.search && !url.hash && PUBLIC_ANALYTICS_PATHS.some(path => path === url.pathname);
  } catch { return false; }
}
export function analyticsScriptPath(value: string | undefined): string | null {
  return value && /^\/(?:[a-zA-Z0-9_.-]+\/)+script\.js$/.test(value) && !value.split('/').some(part => part === '..' || part === '.') ? value : null;
}
