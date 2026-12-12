import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ChallengePlayer } from "@/components/program/challenge-player"
import { CHALLENGE_DAYS } from "@/content/programs/challenge-film"

// Felipe's private follow-along for filming one day of the 7-day challenge in
// one take. Content: content/programs/challenge-film.ts.

export const dynamic = "force-static"
export const dynamicParams = false

export const metadata: Metadata = {
  title: "Film the challenge | Lipe Moves",
  robots: { index: false, follow: false },
}

type Params = { day: string }

export function generateStaticParams(): Params[] {
  return CHALLENGE_DAYS.map((d) => ({ day: String(d.day) }))
}

export default async function ChallengeDayPage({ params }: { params: Promise<Params> }) {
  const { day } = await params
  const d = CHALLENGE_DAYS.find((x) => String(x.day) === day)
  if (!d) notFound()
  const next = CHALLENGE_DAYS.find((x) => x.day === d.day + 1)?.day
  return <ChallengePlayer day={d} nextDay={next} />
}
