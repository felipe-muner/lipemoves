import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import heroImg from "@/public/challenge/hero.jpg"
import { JoinPanelForm } from "@/components/home/join-panel-form"
import { PageShell } from "@/components/home/page-shell"
import { CHALLENGE } from "@/content/challenge"

export const metadata: Metadata = {
  title: "Free 7-day mobility challenge | Lipe Moves",
  description:
    "10 minutes a day for 7 days: hips, hamstrings, spine, ankles, shoulders, strength, then the full flow. Follow-along classes, no equipment. Free.",
  alternates: { canonical: "https://lipemoves.com/challenge" },
  openGraph: {
    title: "Free 7-day mobility challenge",
    description: "One 10-minute follow-along class a day for 7 days. No equipment. Free.",
    images: [{ url: "/challenge/hero.jpg", width: 1080, height: 1350 }],
  },
}

const HOW = [
  "Join with your email. Day 1 arrives right away.",
  "Every morning the next class lands in your inbox.",
  "Press play and follow me. The timer tells you when to switch sides.",
]

const FAQ = [
  { q: "Do I need equipment?", a: "No. A mat or towel, a wall, and a chair for one move on day 6." },
  {
    q: "I'm not flexible at all. Is this for me?",
    a: "Yes. Every move has an easier way in, and you only go as far as feels good today.",
  },
  {
    q: "I missed a day.",
    a: "No problem. Every class stays online, so do it when you can and carry on.",
  },
  {
    q: "I have pain or an injury.",
    a: "This is training, not treatment. If you have pain, numbness or a diagnosed injury, check with your doctor or physio first.",
  },
]

export default function ChallengePage() {
  return (
    <PageShell>
      <main id="main">
        <section className="l-panel m-surface-2 pg-head">
          <div className="pg-grid">
            <div className="pg-copy">
              <h1 className="m-text-2 pg-title" data-8b-motion="stretch">
                7-day mobility
                <br />
                challenge
              </h1>
              <p className="m-text-5 pg-lead">
                Free. One follow-along class a day, about 10 minutes: hips, hamstrings, spine, ankles, shoulders, strength, then
                the full flow.
              </p>
              <JoinPanelForm />
            </div>
            <figure className="pg-photo">
              <Image
                src={heroImg}
                alt="Felipe in a couch stretch against a wooden post, one knee down, arm reaching overhead"
                placeholder="blur"
                priority
                sizes="(max-width: 900px) 92vw, 44vw"
              />
            </figure>
          </div>
        </section>

        <section className="l-panel m-surface-3">
          <div className="m-notch">
            <h2 className="m-text-2" data-8b-motion="stretch">
              The 7 days
            </h2>
          </div>
          <ol className="pg-days l-panel__body">
            {CHALLENGE.map((c) => (
              <li key={c.day}>
                <span className="m-text-4">Day {c.day}</span>
                <h3 className="m-text-3">{c.youtube ? <Link href={`/challenge/${c.day}`}>{c.area}</Link> : c.area}</h3>
                <p className="m-text">{c.moves.join(", ")}</p>
                <span className={c.youtube ? "m-badge is-live" : "m-badge"}>{c.youtube ? "Play" : `${c.minutes} min`}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="l-panel m-surface-4">
          <div className="m-notch">
            <h2 className="m-text-2" data-8b-motion="stretch">
              How it works
            </h2>
          </div>
          <ol className="pg-steps l-panel__body">
            {HOW.map((step) => (
              <li key={step}>
                <p className="m-text-5">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="l-panel m-surface-4 pg-faq">
          <div className="m-notch">
            <h2 className="m-text-2" data-8b-motion="stretch">
              Questions
            </h2>
          </div>
          <div className="fq-grid l-panel__body">
            <div className="fq-list">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary className="m-text-3">{item.q}</summary>
                  <p className="m-text">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="l-panel m-surface pg-head">
          <div className="pg-more">
            <div className="pg-copy">
              <h2 className="m-text-3">Want more after day 7?</h2>
              <p className="m-text">My free 4-week programs for hips and shoulders.</p>
            </div>
            <Link className="m-btn" href="/program">
              <span className="m-btn__label">See the programs</span>
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
