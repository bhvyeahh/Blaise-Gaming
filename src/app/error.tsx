'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="bb-release"><section className="bb-release-card" role="alert"><span className="bb-release-kicker">A LITTLE TECHNICAL CHAOS</span><h1>That round went sideways.</h1><p>Try again. If you were in a room, your browser may still have your session.</p><div className="bb-release-options"><button className="bb-release-action" onClick={reset}>Try again</button><Link className="bb-release-action secondary" href="/play">Game library</Link><Link href="/feedback">Report a problem</Link></div></section></main>;
}
