import { render } from "@react-email/components"
import { getResend, EMAIL_FROM, EMAIL_REPLY_TO, unsubscribeUrl } from "@/lib/email/resend"
import { ChallengeDayEmail } from "@/lib/email/templates/ChallengeDayEmail"
import type { ChallengeClass } from "@/content/challenge"

export function siteOrigin(): string {
  return process.env.AUTH_URL ?? "http://localhost:3000"
}

type Recipient = { email: string; name: string | null; unsubscribeToken: string }

/** The Resend payload for one challenge day. */
export async function challengeEmail(to: Recipient, c: ChallengeClass) {
  const html = await render(
    ChallengeDayEmail({
      firstName: to.name?.split(" ")[0] ?? null,
      c,
      url: `${siteOrigin()}/challenge/${c.day}`,
      unsubscribeUrl: unsubscribeUrl(to.unsubscribeToken),
    }),
  )
  return {
    from: EMAIL_FROM,
    replyTo: EMAIL_REPLY_TO,
    to: to.email,
    subject: c.day === 1 ? "You're in: day 1 of the 7-day mobility challenge" : `Day ${c.day} of 7: ${c.area}`,
    html,
  }
}

/** Sends one challenge day. Returns true when Resend accepted it. */
export async function sendChallengeDay(to: Recipient, c: ChallengeClass): Promise<boolean> {
  try {
    // Resend reports failures in the response, not by throwing.
    const { error } = await getResend().emails.send(await challengeEmail(to, c))
    if (error) {
      console.error(`[challenge] day ${c.day} rejected for ${to.email}:`, error)
      return false
    }
    return true
  } catch (err) {
    console.error(`[challenge] day ${c.day} threw for ${to.email}:`, err)
    return false
  }
}
