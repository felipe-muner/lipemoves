import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import heroImg from "@/public/challenge/hero.jpg"
import { Reveal, RevealGroup, RevealItem } from "@/components/landing/Reveal"
import { ChallengeJoinForm } from "@/components/challenge/join-form"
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
    <main className="min-h-screen bg-[#0a0a0a] text-white antialiased">
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-16 sm:pt-24">
        <RevealGroup className="flex flex-col items-center text-center">
          <RevealItem>
            <p className="text-sm font-semibold text-[#39FF14]">Free · 7 days · 10 minutes a day</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 text-balance text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
              7-day mobility <span className="text-[#39FF14]">challenge.</span>
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/70">
              One follow-along class a day. Hips, hamstrings, spine, ankles, shoulders, strength at the end of your range,
              then the full flow. No equipment.
            </p>
          </RevealItem>
        </RevealGroup>

        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-[#39FF14]/30">
            <Image
              src={heroImg}
              alt="Felipe in a couch stretch against a wooden post, one knee down, arm reaching overhead"
              placeholder="blur"
              priority
              sizes="(max-width: 672px) 100vw, 624px"
              className="h-auto w-full"
            />
            <div className="bg-[#39FF14]/[0.04] p-7">
              <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight">Join free</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Day 1 comes to your inbox right away, then one class every morning.
              </p>
              <div className="mt-6">
                <ChallengeJoinForm />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">How it works</h2>
          <ol className="mt-6 space-y-4">
            {HOW.map((h, i) => (
              <li key={h} className="flex items-start gap-4 text-white/80">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#39FF14] text-sm font-bold text-black">
                  {i + 1}
                </span>
                {h}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">The 7 days</h2>
          <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {CHALLENGE.map((c) => (
              <li key={c.day} className="flex gap-5 py-5">
                <span className="w-14 shrink-0 text-sm font-semibold text-[#39FF14]">Day {c.day}</span>
                <div>
                  <h3 className="font-extrabold uppercase tracking-tight">{c.area}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{c.moves.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">Questions</h2>
          <dl className="mt-6 space-y-7">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-white">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-white/65">{item.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-20">
          <Link
            href="/program"
            className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 p-7 transition-colors hover:border-[#39FF14]/50"
          >
            <span>
              <span className="block text-xl font-extrabold uppercase tracking-tight">Want more after day 7?</span>
              <span className="mt-1 block text-sm text-white/65">My free programs for hips and shoulders.</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#39FF14]" />
          </Link>
        </Reveal>

        <p className="mt-12 text-center text-xs text-white/40">© {new Date().getFullYear()} Lipe Moves</p>
      </div>
    </main>
  )
}
