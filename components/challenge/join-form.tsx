"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { joinChallenge, type JoinResult } from "@/lib/actions/challenge-join"

const pillInput =
  "h-12 rounded-full border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-white/40 focus-visible:border-[#39FF14] focus-visible:ring-[#39FF14]/30 dark:bg-white/5"

export function ChallengeJoinForm() {
  const [pending, startTransition] = React.useTransition()
  const [result, setResult] = React.useState<JoinResult | null>(null)

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await joinChallenge(formData)
      setResult(res)
      if (!res.ok) toast.error(res.error ?? "Something went wrong")
    })
  }

  if (result?.ok) {
    return (
      <div className="rounded-2xl border border-[#39FF14]/40 bg-[#39FF14]/5 p-6 text-center">
        <p className="text-lg font-semibold text-white">You&apos;re in. Day 1 is in your inbox.</p>
        <p className="mt-2 text-sm text-white/60">
          Can&apos;t find it? Check spam or promotions. You can also start right now.
        </p>
        <Button asChild variant="lime" size="pill" className="mt-5 w-full">
          <Link href="/challenge/1">
            Start day 1 <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <form action={onSubmit} className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input name="name" type="text" placeholder="Your name (optional)" autoComplete="given-name" className={`${pillInput} flex-1`} />
        <Input name="email" type="email" required placeholder="you@email.com" autoComplete="email" className={`${pillInput} flex-1`} />
      </div>
      <Button type="submit" variant="lime" size="pill" disabled={pending}>
        {pending ? "Joining…" : "Join the free challenge"}
      </Button>
      <p className="text-xs text-white/35">One email a day for 7 days, then a short note once a week. Unsubscribe anytime.</p>
    </form>
  )
}
