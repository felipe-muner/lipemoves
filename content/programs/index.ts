// Program catalog. One Program = one titled multi-week workout, rendered by
// components/program/program-renderer.tsx and viewable at /program/<slug>.
import type { Program } from "./hips"
import { hips } from "./hips"
import { shoulders } from "./shoulders"

export type { Program, WorkoutDay, Exercise } from "./hips"

export const PROGRAMS: Program[] = [hips, shoulders]

export function getProgram(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug)
}
