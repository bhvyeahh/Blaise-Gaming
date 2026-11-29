'use client';
import { useEffect } from 'react';
import { analyticsScriptPath, isPublicAnalyticsUrl, SITE_URL } from '@/lib/beta';
type Event = { url: string; [key: string]: unknown };
type AnalyticsWindow = Window & { va?: (...args: unknown[]) => void; vaq?: unknown[][] };
// Optional HTML integration. Never load on preview or send events from private rooms.
export default function BetaAnalytics() {
  useEffect(() => {
    const path = analyticsScriptPath(process.env.NEXT_PUBLIC_BANTERBOX_ANALYTICS_SCRIPT);
    if (!path || window.location.origin !== SITE_URL || document.getElementById('bb-analytics')) return;
    // If a visitor arrives directly on an invitation, leave analytics off for that document.
    if (!isPublicAnalyticsUrl(window.location.href)) return;
    const w = window as AnalyticsWindow;
    w.va = w.va || ((...args: unknown[]) => { (w.vaq ||= []).push(args); });
    w.va('beforeSend', (event: Event) => isPublicAnalyticsUrl(event?.url) && isPublicAnalyticsUrl(window.location.href) ? event : null);
    const script = document.createElement('script');
    script.id = 'bb-analytics'; script.defer = true; script.src = path; script.referrerPolicy = 'no-referrer';
    document.head.appendChild(script);
  }, []);
  return null;
}
