import { Button, Heading, Section, Text } from "@react-email/components"
import * as React from "react"
import { BaseEmail } from "./BaseEmail"
import type { ChallengeClass } from "@/content/challenge"

interface Props {
  firstName?: string | null
  c: ChallengeClass
  url: string
  unsubscribeUrl: string
}

// One email per challenge day. Day 1 doubles as the welcome email.
export function ChallengeDayEmail({ firstName, c, url, unsubscribeUrl }: Props) {
  const greeting = firstName ? `Hey ${firstName},` : "Hey,"
  const last = c.day === 7
  return (
    <BaseEmail preheader={`Day ${c.day} of 7: ${c.area.toLowerCase()}, ${c.minutes} minutes.`} unsubscribeUrl={unsubscribeUrl}>
      <Text style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#16a34a" }}>
        7-day mobility challenge
      </Text>
      <Heading style={{ fontSize: "24px", margin: "0 0 16px" }}>
        Day {c.day}: {c.area}
      </Heading>
      <Text style={{ fontSize: "16px", lineHeight: "24px" }}>{greeting}</Text>
      {c.day === 1 ? (
        <Text style={{ fontSize: "16px", lineHeight: "24px" }}>
          You&apos;re in. For the next 7 days you get one class a day, about 10 minutes, no equipment. Press play and
          follow me: the timer on screen tells you when to switch sides.
        </Text>
      ) : (
        <Text style={{ fontSize: "16px", lineHeight: "24px" }}>
          Today is day {c.day}: {c.title.toLowerCase()}. {c.minutes} minutes, {c.moves.length} moves.
        </Text>
      )}
      <Section style={{ margin: "24px 0" }}>
        <Button
          href={url}
          style={{
            background: "#39FF14",
            color: "#0a0a0a",
            padding: "14px 24px",
            borderRadius: "9999px",
            fontSize: "15px",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Start day {c.day}
        </Button>
      </Section>
      <Text style={{ fontSize: "15px", lineHeight: "23px" }}>
        <strong>Today&apos;s moves:</strong> {c.moves.join(", ")}.
      </Text>
      <Text style={{ fontSize: "15px", lineHeight: "23px" }}>
        <strong>Tip:</strong> {c.tip}
      </Text>
      <Text style={{ fontSize: "14px", lineHeight: "22px", color: "#555" }}>
        {last
          ? "That's the last day. Thank you for doing this with me. I'll keep writing once a week with short notes on moving better."
          : "Tomorrow morning the next class lands in your inbox. Hit reply and tell me how today felt, I read every email."}
      </Text>
      <Text style={{ fontSize: "14px", lineHeight: "22px" }}>
        Move better,
        <br />
        Felipe
      </Text>
    </BaseEmail>
  )
}
