import { NextResponse } from "next/server"
import { and, eq, inArray, lt } from "drizzle-orm"
import { db } from "@/lib/db"
import { challengeParticipants, emailSubscribers } from "@/lib/db/schema"
import { getChallengeDay } from "@/content/challenge"
import { getResend } from "@/lib/email/resend"
import { challengeEmail } from "@/lib/challenge/send"

// Daily at 23:00 UTC = 06:00 in Vietnam/Thailand (vercel.json). Sends each
// participant the next day of the challenge once that day is due: day N on the
// (N-1)th calendar day after joining, counted in UTC+7. At most one day per run,
// and only days that already have a video. Safe to run twice: lastDaySent only
// moves forward after Resend accepts the batch.
export const dynamic = "force-dynamic"
export const maxDuration = 60

const TZ_OFFSET_MS = 7 * 3600 * 1000
const dayIndex = (t: number) => Math.floor((t + TZ_OFFSET_MS) / 86400000)

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  const rows = await db
    .select({
      id: challengeParticipants.id,
      joinedAt: challengeParticipants.joinedAt,
      lastDaySent: challengeParticipants.lastDaySent,
      email: emailSubscribers.email,
      name: emailSubscribers.name,
      unsubscribeToken: emailSubscribers.unsubscribeToken,
    })
    .from(challengeParticipants)
    .innerJoin(emailSubscribers, eq(challengeParticipants.subscriberId, emailSubscribers.id))
    .where(and(eq(emailSubscribers.status, "active"), lt(challengeParticipants.lastDaySent, 7)))

  const today = dayIndex(Date.now())
  const byDay = new Map<number, typeof rows>()
  for (const r of rows) {
    const due = Math.min(7, today - dayIndex(Date.parse(r.joinedAt)) + 1)
    const next = r.lastDaySent + 1
    if (due < next || !getChallengeDay(next)?.youtube) continue
    byDay.set(next, [...(byDay.get(next) ?? []), r])
  }

  const sent: Record<number, number> = {}
  for (const [day, people] of byDay) {
    const c = getChallengeDay(day)!
    for (let i = 0; i < people.length; i += 100) {
      const chunk = people.slice(i, i + 100)
      const { error } = await getResend().batch.send(await Promise.all(chunk.map((p) => challengeEmail(p, c))))
      if (error) {
        console.error(`[challenge cron] day ${day} batch rejected:`, error)
        continue
      }
      await db
        .update(challengeParticipants)
        .set({ lastDaySent: day })
        .where(inArray(challengeParticipants.id, chunk.map((p) => p.id)))
      sent[day] = (sent[day] ?? 0) + chunk.length
    }
  }
  console.log("[challenge cron] sent", sent)
  return NextResponse.json({ ok: true, sent })
}
