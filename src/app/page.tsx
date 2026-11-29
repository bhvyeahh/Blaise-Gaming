"use client";

import Link from "next/link";
import {GameArtwork} from "@/components/games/GameArtwork";
import {Mascot} from "@/components/characters/Mascot";
import { EMAIL_UPDATES_ENABLED } from "@/lib/beta";
import { FormEvent, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronRight,
  CircleHelp, Gamepad2, Heart, LockKeyhole,
  Mail, Minus, Play, RotateCcw, Send, Trophy
} from "lucide-react";

type Feedback = "higher" | "lower" | "correct" | "out" | null;
type HistoryItem = { number: number; hint: "Higher" | "Lower" | "Correct" };
const MAX_TRIES = 7;
const makeSecret = () => Math.floor(Math.random() * 100) + 1;

const games = [
  { id: "01", title: "Number Rush", kind: "Logic / Race", label: "PLAYCLUB BETA", text: "A secret number. Seven guesses. How well can you read the clues?", color: "lime", art: "number-rush" as const, available: true },
  { id: "02", title: "Brain Sync", kind: "Think Alike", label: "PLAYCLUB BETA", text: "Different minds, same answer. Can you sync your thoughts?", color: "purple", art: "brain-sync" as const, available: true },
  { id: "03", title: "Poison Picks", kind: "Bluff / Strategy", label: "PLAYCLUB BETA", text: "Pick a cupcake. Don't pick the cursed one. Trust nobody.", color: "peach", art: "poison-picks" as const, available: true },
  { id: "04", title: "Word Jinx", kind: "Word Battle", label: "COMING SOON", text: "Think of an answer your opponent would never think of.", color: "blue", art: "word-jinx" as const, available: false },
];

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [secret, setSecret] = useState<number | null>(null);
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusText, setStatusText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setSecret(makeSecret());
  }, []);

  const resetGame = () => {
    setSecret(makeSecret());
    setGuess("");
    setHistory([]);
    setFeedback(null);
    setError("");
  };

  const submitGuess = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (secret === null || feedback === "correct" || feedback === "out") return;
    const number = Number(guess);
    if (!/^\d+$/.test(guess.trim()) || !Number.isInteger(number) || number < 1 || number > 100) {
      setError("Enter a whole number from 1 to 100.");
      return;
    }
    if (history.some((item) => item.number === number)) {
      setError("Already tried that number. Pick another!");
      return;
    }
    setError("");
    const hint = number === secret ? "Correct" : number < secret ? "Higher" : "Lower";
    const next = [...history, { number, hint } as HistoryItem];
    setHistory(next);
    setGuess("");
    setFeedback(number === secret ? "correct" : next.length >= MAX_TRIES ? "out" : hint.toLowerCase() as Feedback);
  };

  const signup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_UPDATES_ENABLED || !email.trim() || status === "loading") return;
    setStatus("loading");
    setStatusText("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const body = await response.json().catch(() => ({}));
      if (response.status === 429) throw new Error("Too many requests. Please wait a few minutes before trying again.");
      if (!response.ok) throw new Error(body.error || "Couldn't sign you up right now.");
      setStatus("success");
      setStatusText("You're on the list for beta updates. You can play now!");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setStatusText(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    setMenuOpen(false);
  };

  return (
    <main className="bb-site" id="top">
      <div className="announcement">
        <span className="announcement-dot" />
        Public beta is open · Free to play
      </div>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="BanterBox home" onClick={() => setMenuOpen(false)}>
            Banter<span>Box</span>
          </a>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
            <a href="#games" onClick={() => setMenuOpen(false)}>The games</a>
            <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          </nav>
          <Link className="nav-cta" href="/play">Play now <ArrowUpRight size={17} /></Link>
          <button className="menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <Minus /> : <span>☰</span>}</button>
        </div>
      </header>

      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A little time for two</div>
          <h1 id="hero-title">Two players.<br /><span className="hero-line"><span className="hero-accent">Zero chill.</span></span></h1>
          <p className="hero-description">Ridiculously fun mini-games for you and your favorite person. Same couch or different time zones. <strong>Just send a link and let the chaos begin.</strong></p>
          <div className="hero-actions">
            <Link href="/play" className="btn btn-playclub">Play with a friend <ArrowUpRight size={18}/></Link>
            <button className="btn btn-dark" onClick={() => scrollTo("demo")}>Try solo <Play size={16} fill="currentColor" /></button>
            <Link className="btn btn-outline" href="/play/lobby?join=1">Join a room <ArrowUpRight size={17} /></Link>
          </div>
          <div className="hero-footnote"><span className="mini-avatars"><span><Mascot id="pip"/></span><span><Mascot id="mochi"/></span></span><span>Made for two, wherever you are.</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of two people playing a numbers game">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-card card-back"><span className="card-corner">Player 02</span><div className="art-symbol">?</div><span className="card-bottom">Take a guess</span></div>
          <div className="art-card card-front"><div className="card-topline"><span>Player 01</span><span>01 / 07</span></div><div className="card-number">42<span>?</span></div><div className="card-card-footer"><span>Is this your number?</span><span>↑</span></div></div>
          <div className="floating-label label-two">Go higher!</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDownRight size={15} /></span><span>01 / THE FUN STARTS HERE</span></div>
      </section>

      <section className="marquee-strip" aria-label="Game features"><div className="marquee-track"><span>Private rooms</span><span>Quick rounds</span><span>No account needed</span></div></section>

      <section className="section demo-section" id="demo" aria-labelledby="demo-title">
        <div className="shell">
          <div className="section-heading centered"><span className="section-kicker">01 / PLAY BEFORE YOU BELIEVE</span><h2 id="demo-title">Don't just read about it.<br /><em>Play a round.</em></h2><p>Here's a little taste of BanterBox. Take on the computer and see if you can crack its secret number.</p></div>
          <div className="demo-layout">
            <div className="demo-intro"><div className="demo-side-icon"><GameArtwork game="number-rush"/></div><span className="pill-label">SOLO PREVIEW</span><h3>Guess the<br /><i>number.</i></h3><p>The computer has picked a secret number from 1–100. You've got seven guesses to figure it out. We'll tell you whether to go higher or lower.</p><div className="demo-mini-note"><CircleHelp size={18} /><span>This is a single-player demo. Want a real opponent? Open Playclub and invite a friend.</span></div></div>
            <div className="game-shell">
              <div className="game-top"><div className="game-brand"><span className="live-dot" /> BANTERBOX ARCADE</div><span>Solo mode</span></div>
              <div className="game-core"><div className="game-meta"><span>GAME 001 / GUESS THE NUMBER</span><span>VS. COMPUTER <span className="game-status-dot" /></span></div>
                <div className="computer-number"><span className="tiny-label">COMPUTER'S SECRET NUMBER</span><AnimatePresence mode="wait"><motion.div key={feedback === "correct" || feedback === "out" ? "reveal" : "hidden"} initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }} transition={{duration:reduceMotion?0:0.18}} className="secret-display">{feedback === "correct" || feedback === "out" ? secret : "??"}</motion.div></AnimatePresence><span className="number-caption">{feedback === "correct" ? "YOU CRACKED IT!" : feedback === "out" ? "THE SECRET IS OUT!" : "SOMEWHERE BETWEEN 1 AND 100"}</span></div>
                <div className="guess-label-row"><span>YOUR GUESSES</span><span>{history.length} / {MAX_TRIES} USED</span></div>
                <div className="attempts" aria-label={`${MAX_TRIES - history.length} guesses remaining`}>{Array.from({length: MAX_TRIES}).map((_, i) => <div key={i} className={`attempt ${i < history.length ? history[i].hint === "Correct" ? "won" : "used" : ""}`}>{i < history.length ? history[i].number : "·"}</div>)}</div>
                <div className="game-feedback" role="status" aria-live="polite">{feedback === "higher" ? <><ArrowUpRight size={21} /> TOO LOW! GO HIGHER.</> : feedback === "lower" ? <><ArrowDownRight size={21} /> TOO HIGH! GO LOWER.</> : feedback === "correct" ? <><Trophy size={21} /> YOU WIN! IN {history.length} {history.length === 1 ? "TRY" : "TRIES"}.</> : feedback === "out" ? <>GAME OVER! THE NUMBER WAS {secret}.</> : <>THE COMPUTER IS WAITING FOR YOUR FIRST GUESS…</>}</div>
                {feedback === "correct" || feedback === "out" ? <button className="btn game-submit" onClick={resetGame}><RotateCcw size={18} /> PLAY ANOTHER ROUND</button> : <form className="guess-form" onSubmit={submitGuess}><label className="sr-only" htmlFor="guess-input">Your guess from 1 to 100</label><input id="guess-input" name="guess" type="number" inputMode="numeric" min={1} max={100} step={1} placeholder="YOUR GUESS (1–100)" value={guess} onChange={e => {setGuess(e.target.value); setError("");}} aria-invalid={!!error} /><button className="btn game-submit" type="submit">LOCK IT IN <ArrowRight size={19} /></button></form>}
                {error && <p className="game-error" role="alert">{error}</p>}
                <div className="guess-history"><span>PREVIOUS MOVES</span><div>{history.length ? history.slice().reverse().map((item, i) => <span key={`${item.number}-${i}`}>{item.number} <small>{item.hint === "Correct" ? "✓" : item.hint === "Higher" ? "↑" : "↓"}</small></span>) : <em>YOUR MOVES WILL APPEAR HERE</em>}</div></div>
              </div>
              <div className="game-bottom"><span><LockKeyhole size={14} /> NO SIGNUP NEEDED</span><span>Just for fun</span></div>
            </div>
          </div>
          <div className="demo-cta">Imagine playing this with your favorite person, live. <Link className="bb-inline-play" href="/play/lobby?game=number-rush">PLAY TOGETHER <ArrowUpRight size={17}/></Link></div>
        </div>
      </section>

      <section className="section library-section" id="games" aria-labelledby="games-title"><div className="shell"><div className="library-heading"><div><span className="section-kicker">02 / THE GAME COLLECTION</span><h2 id="games-title">Pick your <span>chaos.</span></h2></div><p>Quick rounds. Questionable decisions. Great stories afterward. We're starting small and building the best ones first.</p></div><div className="games-grid">{games.map((game) => <div className={`library-card tone-${game.color}`} key={game.id}><div className="library-card-top"><span>{game.id} / {game.kind}</span></div><div className="library-icon"><GameArtwork game={game.art}/></div><div className="library-bottom"><span className="library-status">{game.label}</span><h3>{game.title}</h3><p>{game.text}</p>{game.available ? <Link className="library-play-link" href={game.id==="01"?"/play/lobby?game=number-rush":game.id==="02"?"/play/lobby?game=brain-sync":"/play/lobby?game=poison-picks"}>PLAY BETA <ArrowRight size={17}/></Link> : <span className="coming-label">IN THE WORKS <span>↗</span></span>}</div></div>)}</div><div className="library-foot">More games are on the way.</div></div></section>

      <section className="section how-section" id="how"><div className="shell"><div className="section-heading centered"><span className="section-kicker">03 / EASY AS 1, 2, PLAY</span><h2>Less setup.<br /><em>More laughing.</em></h2><p>Three games, one private room. Getting together is as simple as sharing a link.</p></div><div className="steps-grid"><div className="step-card"><div className="step-visual"><span className="step-orb orb-lime"><Gamepad2 size={37}/></span></div><span className="step-no">01 / PICK</span><h3>Pick a game.</h3><p>Something clever, silly or just a little competitive. You choose.</p></div><div className="step-card"><div className="step-visual"><span className="step-orb orb-purple"><Send size={34}/></span></div><span className="step-no">02 / INVITE</span><h3>Send a link.</h3><p>Your person joins from their own device, wherever they happen to be.</p></div><div className="step-card"><div className="step-visual"><span className="step-orb orb-peach"><Heart size={36}/></span></div><span className="step-no">03 / PLAY</span><h3>Let chaos begin.</h3><p>Race, guess, bluff and laugh. Rematch strongly encouraged.</p></div></div><p className="planned-note">Multiplayer is in beta. Playclub is still growing.</p></div></section>

      <section className="vibe-section" id="about"><div className="shell vibe-inner"><div className="vibe-symbol"><Mascot id="mochi" mood="happy"/><Mascot id="pip" mood="happy"/></div><div className="vibe-text"><span className="section-kicker">04 / WHY WE'RE MAKING THIS</span><h2>Because “wyd?”<br />is getting <em>old.</em></h2><p>Long-distance date? Same couch, different screens? Just bored together? BanterBox is for turning ordinary moments into ridiculously memorable ones.</p><span className="vibe-stamp"><Heart size={16} fill="currentColor" /> MADE FOR YOUR FAVORITE HUMAN</span></div></div></section>

      <section className="section access-section" id="early-access"><div className="shell"><div className="access-panel"><div className="eyebrow access-eyebrow"><span className="eyebrow-dot" /> BANTERBOX / OPEN BETA</div><h2>Ready for<br /><em>game night?</em></h2><p>Three games. No account required. Invite your favorite person, and tell us what we should build next.</p><div className="bb-beta-cta"><Link className="bb-release-action" href="/play">Play now ↗</Link><Link className="bb-beta-feedback" href="/feedback">Send feedback ↗</Link></div>{EMAIL_UPDATES_ENABLED && <><p className="bb-email-intro">Optional: subscribe to beta news by email. You can unsubscribe at any time.</p><form className="access-form" onSubmit={signup}><label className="sr-only" htmlFor="waitlist-email">Email address</label><Mail size={20} aria-hidden="true" /><input id="waitlist-email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={event => {setEmail(event.target.value); if(status === "error") setStatus("idle");}} disabled={status === "loading"} /><button type="submit" disabled={status === "loading"}>{status === "loading" ? "JOINING…" : status === "success" ? "JOINED!" : "COUNT ME IN"} <ArrowRight size={19}/></button></form><div aria-live="polite" className={`form-message ${status}`}>{statusText || "By subscribing, you agree to receive beta updates."}</div><Link className="bb-beta-feedback" href="/privacy">How we use your email</Link></>}<div className="access-pills"><span><Check size={14}/> FREE TO PLAY</span><span><Check size={14}/> PRIVATE ROOMS</span><span><Check size={14}/> NO ACCOUNT REQUIRED</span></div></div></div></section>

      <footer className="footer"><div className="shell"><div className="footer-main"><div><a className="wordmark footer-logo" href="#top">Banter<span>Box</span></a><p>Good games. Better company.<br/>Made for two, wherever you are.</p></div><div className="footer-links"><a href="#demo">PLAY DEMO <ChevronRight size={14}/></a><a href="#games">THE GAMES <ChevronRight size={14}/></a><Link href="/feedback">FEEDBACK <ChevronRight size={14}/></Link><Link href="/privacy">PRIVACY <ChevronRight size={14}/></Link><Link href="/terms">TERMS <ChevronRight size={14}/></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BANTERBOX. MADE WITH ♥ AND A LITTLE CHAOS.</span><a href="#top">BACK TO TOP ↑</a></div></div></footer>
    </main>
  );
}
