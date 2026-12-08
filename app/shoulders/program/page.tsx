import type { Metadata } from "next"
import { shoulders, SHOULDERS_DETAILS } from "@/content/programs/shoulders"
import { FreeProgramPage } from "@/components/program/free-program"

export const metadata: Metadata = {
  title: "Open Shoulders — free 4-week neck & shoulder program | Lipe Moves",
  description:
    "Free 4-week neck and shoulder mobility program by Felipe: three short sessions a week, every exercise with a video demo.",
  alternates: { canonical: "https://lipemoves.com/shoulders/program" },
}

const WA_FEEDBACK =
  "https://wa.me/5521984852802?text=Hi%20Felipe%2C%20here%20is%20my%20Open%20Shoulders%20video%20for%20this%20week"

const WEEKS: Record<number, { name: string; cue: string }> = {
  1: { name: "Groove", cue: "Learn the positions. 30-second holds, easy range." },
  2: { name: "Open", cue: "More range. 40-second holds." },
  3: { name: "End range", cue: "Strength where you are tightest. 45-second holds." },
  4: { name: "Own it", cue: "Your deepest positions, held for up to 60 seconds." },
}

// The turning 3D muscle clips, rendered from open anatomy data (BodyParts3D).
const MUSCLE_CLIPS = Object.fromEntries(
  Object.keys(SHOULDERS_DETAILS).map((slug) => [slug, `/programs/shoulders/clips/${slug}.mp4`]),
)

export default function ShouldersProgramPage() {
  return (
    <FreeProgramPage
      program={shoulders}
      details={SHOULDERS_DETAILS}
      muscleClips={MUSCLE_CLIPS}
      weeks={WEEKS}
      everyWeek="Film one or two exercises and send them to me. I reply with what to fix. Film your arms reaching overhead on day 1 and again on day 28."
      whatsapp={WA_FEEDBACK}
      credit={shoulders.cover?.credit}
    />
  )
}
