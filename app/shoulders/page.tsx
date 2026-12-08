import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import heroImg from "@/public/programs/shoulders/landing.jpg"
import { Reveal, RevealGroup, RevealItem } from "@/components/landing/Reveal"
import { FreeGuideForm } from "@/components/start/free-guide-form"
import { Button } from "@/components/ui/button"
import { ANATOMY_TOP, shoulders, SHOULDERS_DETAILS } from "@/content/programs/shoulders"
import { exerciseSlug } from "@/content/programs/hips-clips"

export const metadata: Metadata = {
  title: "Open Shoulders — free 4-week neck & shoulder program | Lipe Moves",
  description:
    "Free up a stiff neck and tight shoulders in 4 weeks. Three sessions a week of about 10 minutes, every move on video. Free PDF.",
  alternates: { canonical: "https://lipemoves.com/shoulders" },
  openGraph: {
    title: "Open Shoulders: free 4-week neck & shoulder program",
    description: "Three sessions a week of about 10 minutes, every move on video. Free PDF.",
    images: [{ url: "/programs/shoulders/landing.jpg", width: 1080, height: 1200 }],
  },
}

const PROBLEMS = [
  "You sit at a screen all day and your neck feels stiff by the evening.",
  "Your shoulders round forward when you stop thinking about them.",
  "Your back arches or your elbows bend when you reach straight overhead.",
]

const WEEKS = [
  { n: "01", name: "Groove", desc: "Learn the positions. 30-second holds, easy range." },
  { n: "02", name: "Open", desc: "More range. Holds go up to 40 seconds." },
  { n: "03", name: "End range", desc: "Strength where you are tightest. 45-second holds." },
  { n: "04", name: "Own it", desc: "Your deepest positions, held for up to 60 seconds." },
]

const FAQ = [
  {
    q: "Do I need equipment?",
    a: "No weights. You need some floor, a wall, and a bench, sofa or low table for one move in week 4.",
  },
  {
    q: "How much time does it take?",
    a: "Three sessions a week of about 10 minutes, with a rest day between them.",
  },
  {
    q: "I have neck or shoulder pain. Can I do it?",
    a: "This is training, not treatment. If you have pain, numbness or a diagnosed injury, check with your doctor or physio first.",
  },
]

const MOVES = Array.from(new Set(shoulders.days.flatMap((d) => d.exercises.map((e) => e.name))))

export default function ShouldersPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white antialiased">
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-16 sm:pt-24">
        <RevealGroup className="flex flex-col items-center text-center">
          <RevealItem>
            <p className="text-sm font-semibold text-[#39FF14]">Free 4-week program</p>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-4 text-balance text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
              Open your shoulders <span className="text-[#39FF14]">in 4 weeks.</span>
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/70">
              Three sessions a week, about 10 minutes each. {MOVES.length} moves for your neck, chest and shoulders, all
              shown on video. No weights.
            </p>
          </RevealItem>
        </RevealGroup>

        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-[#39FF14]/30">
            <Image
              src={heroImg}
              alt="Felipe reaching both arms overhead between two anatomy models with the neck, back and shoulder muscles in red"
              placeholder="blur"
              priority
              sizes="(max-width: 672px) 100vw, 624px"
              className="h-auto w-full"
            />
            <div className="bg-[#39FF14]/[0.04] p-7">
              <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight">Get the PDF free</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                All 12 workouts. Every move shows the muscles it works, and you can tap its photo to watch me do it.
              </p>
              <div className="mt-6">
                <FreeGuideForm slug="open-shoulders" cta="Send me the PDF" downloadLabel="Download Open Shoulders" />
              </div>
            </div>
          </div>
          <Button asChild variant="glass" size="pill" className="mt-4 w-full">
            <Link href="/shoulders/program">
              Or do it online, no email <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">Is this you?</h2>
          <ul className="mt-6 space-y-4">
            {PROBLEMS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39FF14]" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
            The {MOVES.length} moves
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {MOVES.map((name) => {
              const slug = exerciseSlug(name)
              return (
                <li key={name}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl">
                    <Image
                      src={`/programs/shoulders/photos/${slug}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, 200px"
                      className="object-cover"
                    />
                    <Image
                      src={`/programs/shoulders/anatomy/${slug}.webp`}
                      alt=""
                      width={96}
                      height={120}
                      className={`absolute left-2 w-[30%] rounded-lg bg-[#0a0a0a] ${ANATOMY_TOP.has(slug) ? "top-2" : "bottom-2"}`}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-snug">{name}</p>
                  <p className="text-xs leading-snug text-white/55">{SHOULDERS_DETAILS[slug].targets.join(", ")}</p>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
            A little deeper each week
          </h2>
          <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {WEEKS.map((w) => (
              <li key={w.n} className="flex gap-5 py-5">
                <span className="w-16 shrink-0 text-sm font-semibold text-[#39FF14]">Week {Number(w.n)}</span>
                <div>
                  <h3 className="font-extrabold uppercase tracking-tight">{w.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{w.desc}</p>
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
            href="/hips"
            className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 p-7 transition-colors hover:border-[#39FF14]/50"
          >
            <span>
              <span className="block text-xl font-extrabold uppercase tracking-tight">Tight hips too?</span>
              <span className="mt-1 block text-sm text-white/65">Open Hips is the same format, also free.</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#39FF14]" />
          </Link>
        </Reveal>

        <p className="mt-12 text-center text-xs text-white/40">© {new Date().getFullYear()} Lipe Moves</p>
        <p className="mt-2 text-center text-[11px] text-white/40">{shoulders.cover?.credit}</p>
      </div>
    </main>
  )
}
