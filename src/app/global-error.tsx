'use client';
import './globals.css';
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <html lang="en"><body><main className="bb-release"><section className="bb-release-card" role="alert"><span className="bb-release-kicker">BANTERBOX / RECOVERY</span><h1>Something went wrong.</h1><p>Try again or head back to the game library.</p><div className="bb-release-options"><button className="bb-release-action" onClick={reset}>Try again</button><a href="/play">Game library</a></div></section></main></body></html>;
}
