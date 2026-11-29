import Link from 'next/link';
import type { ReactNode } from 'react';
export default function BetaPage({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return <main className="bb-release"><header className="bb-release-header"><Link href="/" className="wordmark">banter<span>box</span><span className="wordmark-mark">✳</span></Link><Link className="bb-release-action" href="/play">Play now ↗</Link></header><article className="bb-release-card"><span className="bb-release-kicker">{kicker}</span><h1>{title}</h1>{children}</article><footer className="bb-release-links"><Link href="/">Home</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/feedback">Feedback</Link></footer></main>;
}
