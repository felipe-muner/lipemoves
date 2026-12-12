import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { CHALLENGE_DAYS, totalSeconds } from "@/content/programs/challenge-film"

// Felipe's private overview of the 7-day challenge: one class a day, each
// filmed in one take with the follow-along page.

export const metadata: Metadata = {
  title: "7-day challenge: filming | Lipe Moves",
  robots: { index: false, follow: false },
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

export default function ChallengeOverviewPage() {
  return (
    <main className="min-h-dvh text-white antialiased" style={{ backgroundColor: "#0a0a0a" }}>
      <style>{`nextjs-portal { display: none; }`}</style>
      <div className="mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-12">
        <Link href="/program/shot-list" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All programs
        </Link>
        <h1 className="mt-4 text-5xl font-extrabold uppercase leading-none tracking-tight md:text-7xl">7-day challenge</h1>
        <p className="mt-4 text-lg text-white/70 md:text-xl">
          One class a day, about 10 minutes, filmed in one take. Open a day, start the iPhone, press Start and follow the screen.
        </p>

        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {CHALLENGE_DAYS.map((d) => (
            <li key={d.day}>
              <Link
                href={`/program/shot-list/challenge/${d.day}`}
                className="block h-full rounded-3xl border border-white/10 p-6 transition hover:border-[#39FF14]"
              >
                <p className="text-sm font-bold text-[#39FF14]">
                  Day {d.day} · {fmt(totalSeconds(d))}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold uppercase md:text-3xl">{d.area}</h2>
                <ul className="mt-3 space-y-1 text-white/70">
                  {d.moves.map((m) => (
                    <li key={m.name}>
                      {m.name}
                      <span className="text-white/40">
                        {" "}
                        · {m.sides ? `${m.seconds} s each side` : `${m.seconds} s`}
                        {m.youtube ? " · example video" : ""}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 inline-flex items-center gap-2 font-semibold text-[#39FF14]">
                  Film day {d.day} <ArrowRight className="h-4 w-4" />
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
