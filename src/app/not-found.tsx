import Link from 'next/link';
import BetaPage from '@/components/BetaPage';
export default function NotFound() {
  return <BetaPage title="Wrong little universe." kicker="404 / LOST IN THE PLAYCLUB"><p>We couldn't find that page. If you received a room link, ask your friend to copy it again.</p><Link className="bb-release-action" href="/play">Find a game ↗</Link></BetaPage>;
}
