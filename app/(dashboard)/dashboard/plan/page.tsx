import type { Metadata } from "next"
import { count, desc, eq } from "drizzle-orm"
import { requireDashboardSession } from "@/lib/auth/dashboard"
import { db } from "@/lib/db"
import {
  emailSubscribers,
  planCheckins,
  planChecks,
  plans,
} from "@/lib/db/schema"
import { planSchema } from "@/lib/plan/schema"
import { PageHeader } from "@/components/crm/page-header"
import { PlanUpload } from "@/components/plan/plan-upload"
import { PlanView } from "@/components/plan/plan-view"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Plan — Lipe Moves",
  robots: { index: false, follow: false },
}

// First paint only: the browser's own date takes over once the page loads.
const HOME_TIME_ZONE = "Asia/Ho_Chi_Minh"

export default async function PlanPage() {
  const { userId } = await requireDashboardSession()

  const [[row], checks, checkins, [subscribers]] = await Promise.all([
    db.select().from(plans).where(eq(plans.userId, userId)).limit(1),
    db
      .select({ itemId: planChecks.itemId })
      .from(planChecks)
      .where(eq(planChecks.userId, userId)),
    db
      .select({
        weekOf: planCheckins.weekOf,
        followers: planCheckins.followers,
        emailList: planCheckins.emailList,
        revenueUsd: planCheckins.revenueUsd,
        note: planCheckins.note,
      })
      .from(planCheckins)
      .where(eq(planCheckins.userId, userId))
      .orderBy(desc(planCheckins.weekOf)),
    db
      .select({ n: count() })
      .from(emailSubscribers)
      .where(eq(emailSubscribers.status, "active")),
  ])

  // A stored plan can predate a change in the file format.
  const plan = row ? planSchema.safeParse(row.content) : null

  if (!plan?.success) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader
          title="Plan"
          subtitle={
            row
              ? "The saved plan uses an older file format. Upload the new version; your ticked tasks and numbers are kept."
              : "Upload your plan file to see your tasks for each day. Only you can see it."
          }
        />
        <PlanUpload />
      </div>
    )
  }

  return (
    <PlanView
      plan={plan.data}
      checks={checks.map((c) => c.itemId)}
      checkins={checkins}
      subscribers={subscribers.n}
      serverToday={new Intl.DateTimeFormat("en-CA", {
        timeZone: HOME_TIME_ZONE,
      }).format(new Date())}
    />
  )
}
