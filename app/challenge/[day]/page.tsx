import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { PageShell } from "@/components/home/page-shell"
import { CHALLENGE, getChallengeDay } from "@/content/challenge"

type Params = { day: string }

export function generateStaticParams() {
  return CHALLENGE.map((c) => ({ day: String(c.day) }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getChallengeDay(Number((await params).day))
  if (!c) return {}
  return {
    title: `Day ${c.day}: ${c.area} | 7-day mobility challenge | Lipe Moves`,
    description: `${c.minutes}-minute follow-along class: ${c.moves.join(", ")}.`,
    alternates: { canonical: `https://lipemoves.com/challenge/${c.day}` },
    openGraph: { images: [{ url: "/challenge/hero.jpg", width: 1080, height: 1350 }] },
  }
}

export default async function ChallengeDayPage({ params }: { params: Promise<Params> }) {
  const c = getChallengeDay(Number((await params).day))
  if (!c) notFound()
  const next = getChallengeDay(c.day + 1)

  return (
    <PageShell>
    <main className="lm-dark min-h-screen text-white antialiased">
      <div className="mx-auto max-w-md px-6 pb-24 pt-10">
        <Link href="/challenge" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> 7-day mobility challenge
        </Link>

        <p className="mt-8 text-sm font-semibold text-[#39FF14]">
          Day {c.day} of 7 · {c.minutes} minutes
        </p>
        <h1 className="mt-2 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight">{c.area}</h1>

        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          {c.youtube ? (
            <div className="relative aspect-[9/16] w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${c.youtube}?playsinline=1&rel=0`}
                title={`Day ${c.day}: ${c.area}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          ) : (
            <div className="flex aspect-[9/16] w-full flex-col items-center justify-center p-8 text-center">
              <p className="text-xl font-extrabold uppercase">Coming soon</p>
              <p className="mt-2 text-sm text-white/60">This class goes up soon. It comes to your inbox the morning it&apos;s ready.</p>
            </div>
          )}
        </div>

        <h2 className="mt-10 text-lg font-extrabold uppercase tracking-tight">Today&apos;s moves</h2>
        <ol className="mt-3 space-y-2">
          {c.moves.map((m, i) => (
            <li key={m} className="flex gap-3 text-white/80">
              <span className="w-5 shrink-0 text-[#39FF14]">{i + 1}</span>
              {m}
            </li>
          ))}
        </ol>

        <p className="mt-8 rounded-2xl border border-[#39FF14]/30 bg-[#39FF14]/5 p-5 text-sm leading-relaxed text-white/80">
          <span className="font-semibold text-white">Tip: </span>
          {c.tip}
        </p>

        {next ? (
          <Link
            href={`/challenge/${next.day}`}
            className="mt-8 flex items-center justify-between gap-4 rounded-3xl border border-white/10 p-6 transition-colors hover:border-[#39FF14]/50"
          >
            <span>
              <span className="block text-xs font-semibold text-[#39FF14]">Tomorrow</span>
              <span className="mt-1 block text-lg font-extrabold uppercase tracking-tight">
                Day {next.day}: {next.area}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#39FF14]" />
          </Link>
        ) : (
          <Link
            href="/program"
            className="mt-8 flex items-center justify-between gap-4 rounded-3xl border border-white/10 p-6 transition-colors hover:border-[#39FF14]/50"
          >
            <span>
              <span className="block text-xs font-semibold text-[#39FF14]">You did it</span>
              <span className="mt-1 block text-lg font-extrabold uppercase tracking-tight">Keep going: free programs</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#39FF14]" />
          </Link>
        )}

        <p className="mt-6 text-center text-sm text-white/50">
          Not in yet?{" "}
          <Link href="/challenge" className="text-[#39FF14] underline-offset-4 hover:underline">
            Join free
          </Link>{" "}
          and get each class by email.
        </p>
      </div>
    </main>
    </PageShell>
  )
}
