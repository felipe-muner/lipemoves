import type { Metadata } from "next"
import { hips } from "@/content/programs/hips"
import { HIPS_CLIPS } from "@/content/programs/hips-clips"
import { HIPS_DETAILS } from "@/content/programs/hips-details"
import { FreeProgramPage } from "@/components/program/free-program"

// Open Hips is free for everyone (2026-11-30). Paid extras will come as a
// separate premium list on top of the free programs.
export const metadata: Metadata = {
  title: "Open Hips — free 4-week hip mobility program | Lipe Moves",
  description:
    "Free 4-week hip mobility program by Felipe: three short sessions a week, every exercise with a video demo.",
}

const WA_FEEDBACK =
  "https://wa.me/5521984852802?text=Hi%20Felipe%2C%20here%20is%20my%20Open%20Hips%20video%20for%20this%20week"

const WEEKS: Record<number, { name: string; cue: string }> = {
  1: { name: "Groove", cue: "Learn the positions. 30-second holds, easy range." },
  2: { name: "Open", cue: "More range and one-leg work. 40-second holds." },
  3: { name: "End range", cue: "Strength where you are tightest. 45-second holds." },
  4: { name: "Own it", cue: "Deepest positions, held for 60 seconds." },
}

export default function HipsProgramPage() {
  return (
    <FreeProgramPage
      program={hips}
      details={HIPS_DETAILS}
      muscleClips={HIPS_CLIPS}
      weeks={WEEKS}
      everyWeek="Film one or two exercises from the side and send them to me. I reply with what to fix. Film your hip test on day 1 and again on day 28."
      whatsapp={WA_FEEDBACK}
    />
  )
}
