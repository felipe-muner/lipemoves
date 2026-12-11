"use server"

import { and, count, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { requireDashboardSession } from "@/lib/auth/dashboard"
import { db } from "@/lib/db"
import {
  emailSubscribers,
  planCheckins,
  planChecks,
  plans,
} from "@/lib/db/schema"
import { planSchema } from "@/lib/plan/schema"

export interface PlanActionResult {
  ok: boolean
  error?: string
}

const PATH = "/dashboard/plan"

/** Saves an uploaded plan file. Ticked items and weekly numbers are kept. */
export async function savePlan(json: string): Promise<PlanActionResult> {
  const { userId } = await requireDashboardSession()

  let raw: unknown
  try {
    raw = JSON.parse(json)
  } catch {
    return { ok: false, error: "This file isn't valid JSON." }
  }

  const parsed = planSchema.safeParse(raw)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return {
      ok: false,
      error: `Plan file problem at ${issue.path.join(".")}: ${issue.message}`,
    }
  }

  const updatedAt = new Date().toISOString()
  await db
    .insert(plans)
    .values({ userId, content: parsed.data, updatedAt })
    .onConflictDoUpdate({
      target: plans.userId,
      set: { content: parsed.data, updatedAt },
    })

  revalidatePath(PATH)
  return { ok: true }
}

export async function setPlanItemDone(
  itemId: string,
  done: boolean,
): Promise<PlanActionResult> {
  const { userId } = await requireDashboardSession()
  const id = z.string().min(1).max(120).safeParse(itemId)
  if (!id.success) return { ok: false, error: "Unknown task." }

  if (done) {
    await db
      .insert(planChecks)
      .values({ userId, itemId: id.data })
      .onConflictDoNothing()
  } else {
    await db
      .delete(planChecks)
      .where(and(eq(planChecks.userId, userId), eq(planChecks.itemId, id.data)))
  }

  revalidatePath(PATH)
  return { ok: true }
}

const wholeNumber = z.coerce.number().int().min(0).max(1_000_000_000)

const checkinSchema = z.object({
  weekOf: z.iso.date(),
  followers: wholeNumber,
  revenueUsd: wholeNumber,
  note: z.string().trim().max(1000),
})

/** Saves this week's numbers; saving again the same week replaces them. */
export async function savePlanCheckin(
  formData: FormData,
): Promise<PlanActionResult> {
  const { userId } = await requireDashboardSession()
  const parsed = checkinSchema.safeParse({
    weekOf: formData.get("weekOf"),
    followers: formData.get("followers"),
    revenueUsd: formData.get("revenueUsd"),
    note: formData.get("note") ?? "",
  })
  if (!parsed.success) {
    return { ok: false, error: "Use whole numbers for followers and sales." }
  }

  const { weekOf, followers, revenueUsd, note } = parsed.data
  const [{ n }] = await db
    .select({ n: count() })
    .from(emailSubscribers)
    .where(eq(emailSubscribers.status, "active"))

  const values = {
    followers,
    emailList: n,
    revenueUsd,
    note: note || null,
    updatedAt: new Date().toISOString(),
  }
  await db
    .insert(planCheckins)
    .values({ userId, weekOf, ...values })
    .onConflictDoUpdate({
      target: [planCheckins.userId, planCheckins.weekOf],
      set: values,
    })

  revalidatePath(PATH)
  return { ok: true }
}
