import { z } from "zod"

// Shape of the plan file uploaded at /dashboard/plan. Only the shape lives in
// the repo; the content is private and stored in the `plans` table.

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")
const itemId = z.string().min(1).max(120)

const videoSchema = z.object({
  name: z.string(),
  hook: z.string(),
  show: z.string().optional(),
  say: z.string().optional(),
  caption: z.string().optional(),
})

const dayItemSchema = z.object({
  id: itemId,
  time: z.string().optional(),
  label: z.string(),
  text: z.string().optional(),
  steps: z.array(z.string()).optional(),
  videos: z.array(videoSchema).optional(),
  /** Breaks and rest: shown in the timeline, nothing to tick. */
  rest: z.boolean().optional(),
})

const daySchema = z.object({
  date: isoDate,
  title: z.string(),
  /** What "done" looks like at the end of the day. */
  outcome: z.string().optional(),
  off: z.boolean().optional(),
  items: z.array(dayItemSchema),
})

const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("text"), text: z.string() }),
  z.object({ type: z.literal("heading"), text: z.string() }),
  z.object({
    type: z.literal("list"),
    ordered: z.boolean().optional(),
    items: z.array(z.string()),
  }),
  z.object({
    type: z.literal("checks"),
    items: z.array(z.object({ id: itemId, text: z.string() })),
  }),
  z.object({
    type: z.literal("table"),
    head: z.array(z.string()),
    rows: z.array(z.array(z.string())),
    /** Bold the last row (totals). */
    total: z.boolean().optional(),
  }),
])

export const planSchema = z.object({
  title: z.string(),
  goal: z.object({
    amountUsd: z.number().positive(),
    label: z.string(),
  }),
  targets: z.array(
    z.object({
      label: z.string(),
      theme: z.string(),
      end: isoDate,
      followers: z.number(),
      emailList: z.number(),
      monthlyUsd: z.number(),
    }),
  ),
  gates: z.array(z.object({ date: isoDate, text: z.string() })),
  days: z.array(daySchema).min(1),
  sections: z.array(
    z.object({ id: z.string(), title: z.string(), blocks: z.array(blockSchema) }),
  ),
})

export type PlanContent = z.infer<typeof planSchema>
export type PlanDay = z.infer<typeof daySchema>
export type PlanDayItem = z.infer<typeof dayItemSchema>
export type PlanBlock = z.infer<typeof blockSchema>
