import type { Metadata } from 'next';
import BetaPage from '@/components/BetaPage';
import { SUPPORT_EMAIL } from '@/lib/beta';
export const metadata: Metadata = { title: 'Terms | BanterBox' };
export default function TermsPage() {
  return <BetaPage title="Play nice." kicker="BANTERBOX / BETA TERMS">
    <p>BanterBox is an experimental, free-to-play browser game service. By using it, you agree to use it lawfully and respectfully. If you are not old enough to agree to these terms where you live, only use the service with permission and supervision from a parent or guardian, where permitted by law.</p>
    <h2>Private rooms</h2><p>Only invite people who want to play. Keep your invitation link private and do not impersonate, harass or threaten other players. Do not attempt to access other people's rooms, bypass game controls, automate abusive requests or interfere with the service.</p>
    <h2>Just for fun</h2><p>Scores and Brain Sync results are entertainment, not assessments of personality or relationship compatibility. There are no cash prizes or paid wagers in the beta.</p>
    <h2>Beta availability</h2><p>Games, scores and rooms may change or reset during updates. We may pause the service for maintenance or restrict abusive use. The beta is offered as available, without promises of uninterrupted operation. Nothing here limits rights or remedies that cannot be excluded by law.</p>
    <h2>Questions or reports</h2><p>For help, feedback or a report of abuse, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Read our privacy notice for information about how the service uses data.</p>
  </BetaPage>;
}
