"use server"

import { eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { challengeParticipants, emailSubscribers } from "@/lib/db/schema"
import { getChallengeDay } from "@/content/challenge"
import { sendChallengeDay } from "@/lib/challenge/send"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface JoinResult {
  ok: boolean
  error?: string
}

/** Join the 7-day challenge: save the email (it stays on the weekly list) and send day 1. */
export async function joinChallenge(formData: FormData): Promise<JoinResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const name = String(formData.get("name") ?? "").trim() || null
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email address." }

  const [existing] = await db.select().from(emailSubscribers).where(eq(emailSubscribers.email, email)).limit(1)
  let subscriber
  if (existing) {
    ;[subscriber] = await db
      .update(emailSubscribers)
      .set({
        source: "challenge",
        name: existing.name ?? name,
        status: existing.status === "unsubscribed" ? "active" : existing.status,
        unsubscribedAt: existing.status === "unsubscribed" ? null : existing.unsubscribedAt,
      })
      .where(eq(emailSubscribers.id, existing.id))
      .returning()
  } else {
    ;[subscriber] = await db.insert(emailSubscribers).values({ email, name, source: "challenge", status: "active" }).returning()
  }

  // Joining twice doesn't restart the challenge; it just sends day 1 again.
  await db.insert(challengeParticipants).values({ subscriberId: subscriber.id }).onConflictDoNothing()

  await sendChallengeDay(subscriber, getChallengeDay(1)!)
  return { ok: true }
}
