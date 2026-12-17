"use client"

import * as React from "react"
import Link from "next/link"
import { joinChallenge, type JoinResult } from "@/lib/actions/challenge-join"

/** The challenge sign-up in the home page's green panel (same action as /challenge). */
export function JoinPanelForm() {
  const [pending, startTransition] = React.useTransition()
  const [result, setResult] = React.useState<JoinResult | null>(null)

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(async () => {
      try {
        setResult(await joinChallenge(formData))
      } catch {
        setResult({ ok: false, error: "That didn't go through. Check your connection and try again." })
      }
    })
  }

  if (result?.ok) {
    return (
      <div className="jn-done" role="status">
        <h3 className="m-text-3">You&apos;re in. Day 1 is in your inbox.</h3>
        <p>Can&apos;t find it? Check spam or promotions. You can also start right now.</p>
        <Link className="m-btn m-cta" href="/challenge/1">
          <span className="m-btn__label">Start day 1</span>
        </Link>
      </div>
    )
  }

  return (
    <form className="jn-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="jn-name">
        Your name (optional)
      </label>
      <input id="jn-name" name="name" type="text" placeholder="Your name (optional)" autoComplete="given-name" />
      <label className="sr-only" htmlFor="jn-email">
        Email address
      </label>
      <input id="jn-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
      <button className="m-btn m-cta" type="submit" disabled={pending}>
        <span className="m-btn__label">{pending ? "Joining…" : "Join the free challenge"}</span>
      </button>
      {result?.error ? (
        <p className="jn-error" role="alert">
          {result.error}
        </p>
      ) : null}
      <p className="jn-note">One email a day for 7 days, then a short note once a week. Unsubscribe anytime.</p>
    </form>
  )
}
