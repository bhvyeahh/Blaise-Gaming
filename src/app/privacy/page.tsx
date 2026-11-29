import type { Metadata } from 'next';
import BetaPage from '@/components/BetaPage';
import { SUPPORT_EMAIL } from '@/lib/beta';
export const metadata: Metadata = { title: 'Privacy | BanterBox' };
export default function PrivacyPage() {
  return <BetaPage title="Your privacy matters." kicker="BANTERBOX / PRIVACY">
    <p>BanterBox is a browser-based game for two people. You can play without creating a permanent account or supplying an email address.</p>
    <h2>Information used to run games</h2><p>Your nickname and mascot are saved in your browser. Online rooms use temporary session credentials stored in the browser session, and the game service stores room state, player choices, scores and hashed credentials. The room is designed to expire after two hours; operational logs and provider backups may have different retention periods. Your partner can see your nickname, mascot and game results. Do not use sensitive personal information as your nickname or share invitation links publicly.</p>
    <h2>Hosting and security</h2><p>Vercel hosts the website and Cloudflare operates the online game service. These services may process IP addresses, request information and technical logs to deliver, secure and troubleshoot the service. If enabled, Vercel Web Analytics measures visits to public pages; our integration excludes private room URLs and URLs containing query strings or fragments. It does not send custom events with answers or nicknames. Vercel's analytics service is designed to operate without tracking cookies.</p>
    <h2>Optional email updates and feedback</h2><p>If email updates are open and you subscribe, we use Resend to store your email and send updates. You can ask to unsubscribe or remove your contact. If you send us feedback by email, we receive your address and whatever you choose to include. Please never include room credentials, private invitations or secrets. Email is not required to play.</p>
    <h2>Your choices</h2><p>You can clear local game preferences using your browser's site-data settings. To ask about access, correction, deletion or unsubscribing, contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Some records may need to be retained for security or legal reasons. We may update this notice as the beta changes.</p>
  </BetaPage>;
}
