// The 100-day squat challenge, shown on the home page. One number per day, in
// order: add today's count to the end of the list and the page updates itself
// (day, total, position on the route).

/** Day 1 of the challenge. */
export const SQUATS_START = "2026-11-30"

export const SQUATS_PER_DAY: number[] = [
  162, 167, 126, 156, 116, 116, 132, 102, 118, 127, // days 1-10
  163, 125, 130, 135, 118, 112, 120, 119, // days 11-18
]

export const SQUATS_GOAL_DAYS = 100
export const SQUATS_CHECKPOINTS = [20, 40, 60, 80, 100]

/** Short date for a day of the challenge, e.g. day 20 = "19 Dec". */
export function squatDate(day: number) {
  const date = new Date(`${SQUATS_START}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + day - 1)
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })
}
