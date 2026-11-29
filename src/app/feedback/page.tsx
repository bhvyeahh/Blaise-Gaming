import type { Metadata } from 'next';
import BetaPage from '@/components/BetaPage';
import { SUPPORT_EMAIL } from '@/lib/beta';
export const metadata: Metadata = { title: 'Feedback | BanterBox' };
export default function FeedbackPage() {
  const body = 'Game or page:\nDevice and browser:\nWhat happened:\nWhat I expected:\nSteps to reproduce:\n';
  return <BetaPage title="Make it better with us." kicker="BANTERBOX / OPEN BETA">
    <p>Found a glitch, have an idea for a game, or want to tell us what you enjoyed? We'd love to hear it.</p>
    <div className="bb-release-options"><a className="bb-release-action" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('BanterBox beta bug')}&body=${encodeURIComponent(body)}`}>Report a bug ↗</a><a className="bb-release-action secondary" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('BanterBox game idea')}`}>Suggest a game ↗</a><a className="bb-release-action secondary" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('BanterBox support / abuse report')}`}>Get help ↗</a></div>
    <p>These buttons open your email app. You can also email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> directly. No report is sent until you send the email. Please don't include private invite links, tokens or sensitive information.</p>
  </BetaPage>;
}
