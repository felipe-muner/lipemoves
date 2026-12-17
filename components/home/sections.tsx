import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { CHALLENGE } from "@/content/challenge"
import { LATEST_VIDEOS } from "@/content/latest-videos"
import { squatDate, SQUATS_CHECKPOINTS, SQUATS_GOAL_DAYS, SQUATS_PER_DAY } from "@/content/squats"
import { GUIDES } from "@/lib/carousels"
import { cssVars } from "./css-vars"
import { JoinPanelForm } from "./join-panel-form"
import scorpion from "@/public/home/scorpion.jpg"
import halfMoon from "@/public/home/half-moon.jpg"
import portrait from "@/public/home/portrait.jpg"
import couchStretch from "@/public/home/couch-stretch.jpg"
import halfSplit from "@/public/home/half-split.jpg"
import kettlebell from "@/public/home/kettlebell.jpg"
import shouldersImg from "@/public/home/shoulders.jpg"
import anatomy from "@/public/home/anatomy.jpg"
import squatSunrise from "@/public/home/squat-sunrise.jpg"
import bridge from "@/public/home/bridge.jpg"
import dancer from "@/public/home/dancer.jpg"
import pigeon from "@/public/home/pigeon.jpg"

const WHATSAPP = "https://wa.me/5521984852802"
const WHATSAPP_COACHING = `${WHATSAPP}?text=Hi%20Felipe%2C%20I%27m%20interested%20in%201%3A1%20coaching`
const INSTAGRAM = "https://instagram.com/felipeenjoylife"
const YOUTUBE = "https://www.youtube.com/channel/UC168qW63f7wYpcnFywASFfg"
const YOUTUBE_SQUATS = "https://www.youtube.com/channel/UCMU4hAAL21Ce0vkOUeF8u4Q"

const external = { target: "_blank", rel: "noopener noreferrer" }

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4.5v15l12.5-7.5z" />
    </svg>
  )
}

function Notch({ children }: { children: React.ReactNode }) {
  return (
    <div className="m-notch">
      <h2 className="m-text-2" data-8b-motion="stretch">
        {children}
      </h2>
    </div>
  )
}

/* ---------- 1. Hero: the 7-day challenge as a week of bars ---------- */

const CUES = [
  { label: "Follow along", text: "Press play and move with me. The timer tells you when to switch sides." },
  { label: "No equipment", text: "A mat or a towel, a wall, and a chair for one move." },
  { label: "By email", text: "Day 1 arrives right away, then one class each morning." },
]

export function Hero() {
  const totalMinutes = CHALLENGE.reduce((sum, c) => sum + c.minutes, 0)
  const bars = CHALLENGE.map((c, i) => {
    const soFar = CHALLENGE.slice(0, i + 1).reduce((sum, d) => sum + d.minutes, 0)
    return { ...c, height: soFar / totalMinutes }
  })
  const line = bars.map((b, i) => `${50 + i * 100},${Math.round(400 * (1 - b.height))}`).join(" ")
  const ready = bars.filter((b) => b.youtube).length

  return (
    <section id="week" className="l-panel m-surface-2">
      <div className="cv-head">
        <div className="cv-intro">
          <h1 className="m-text-2 cv-title" data-8b-motion="stretch">
            A body built
            <br />
            for life
          </h1>
          <p className="m-text-5 cv-lead">
            Free mobility classes you can do anywhere. Start with 7 days: one class a day, about 10 minutes.
          </p>
          <div className="cv-actions">
            <a className="m-btn m-cta" href="#join">
              <span className="m-btn__label">Join the free challenge</span>
            </a>
            <a className="m-link" href="#programs">
              <span className="m-link__label">See the programs</span>
            </a>
          </div>
        </div>
        <figure className="cv-hero">
          <Image
            src={scorpion}
            alt="Felipe in a forearm stand by a turquoise sea, legs bent over the head"
            priority
            sizes="(max-width: 900px) 94vw, 32vw"
          />
        </figure>
      </div>
      <div className="cv-grid l-panel__body">
        <div className="cv-copy">
          <ul className="cv-cues" data-8b-items="">
            {CUES.map((cue) => (
              <li key={cue.label}>
                <span className="m-badge">{cue.label}</span>
                <p className="m-text">{cue.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="cv-chart">
          <ol className="cv-days" data-8b-items="">
            {bars.map((bar) => (
              <li key={bar.day} className={bar.youtube ? "is-open" : undefined} style={cssVars({ "--cv-h": bar.height.toFixed(3) })}>
                <span className="cv-track">
                  <span className="cv-bar" />
                  {bar.youtube ? (
                    <span className="cv-play" aria-hidden="true">
                      <PlayIcon />
                    </span>
                  ) : null}
                </span>
                <span className="cv-day m-text-4">Day {bar.day}</span>
                <span className="cv-name">
                  <b>{bar.youtube ? <Link href={`/challenge/${bar.day}`}>{bar.area}</Link> : bar.area}</b>
                  {bar.minutes} min
                </span>
              </li>
            ))}
          </ol>
          <svg className="cv-line" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            <polyline pathLength="100" points={line} />
          </svg>
          <figcaption className="cv-caption m-text-4">
            Your minutes adding up: {totalMinutes} in one week.
            {ready < bars.length ? ` Green days are online now.` : null}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- 2. Programs ---------- */

type ProgramRow = {
  name: string
  href: string
  badge: string
  text: string
  image: StaticImageData
  alt: string
  focus: string
  surface: string
  from: { rotate: number; x: number; y: number; rotateM: number; xM: number; yM: number }
}

const PROGRAMS: ProgramRow[] = [
  {
    name: "Open Hips",
    href: "/hips#pdf",
    badge: "Free PDF, 4 weeks",
    text: "12 workouts, three a week. Every move on video, one tap from the page.",
    image: pigeon,
    alt: "Felipe in a pigeon stretch on a mat",
    focus: "30%",
    surface: "m-surface-4",
    from: { rotate: -9, x: 22, y: 50, rotateM: -5, xM: 5, yM: 24 },
  },
  {
    name: "Open Shoulders",
    href: "/shoulders",
    badge: "Free PDF, 4 weeks",
    text: "For a stiff neck and tight shoulders. About 10 minutes, three times a week.",
    image: shouldersImg,
    alt: "Felipe from behind, shoulders and upper back, facing the sea",
    focus: "20%",
    surface: "m-surface-2",
    from: { rotate: 7, x: -8, y: 100, rotateM: 4, xM: -3, yM: 48 },
  },
  {
    name: "7-day challenge",
    href: "/challenge",
    badge: "Free, by email",
    text: "Hips, hamstrings, spine, ankles, shoulders, strength, then the full flow.",
    image: halfSplit,
    alt: "Felipe folding forward over a straight leg in a half split",
    focus: "66%",
    surface: "m-surface",
    from: { rotate: -5, x: 34, y: 150, rotateM: -3, xM: 7, yM: 72 },
  },
  {
    name: "Body map",
    href: "/program",
    badge: "Not sure where to start?",
    text: "Tap the area that feels tight and go straight to its program.",
    image: anatomy,
    alt: "Drawing of the neck, shoulder and back muscles",
    focus: "38%",
    surface: "m-surface-4",
    from: { rotate: 10, x: 6, y: 200, rotateM: 5, xM: 2, yM: 96 },
  },
]

export function Programs() {
  return (
    <section id="programs" className="l-panel m-surface-3">
      <Notch>
        Free
        <br />
        programs
      </Notch>
      <div className="l-panel__body">
        <p className="ds-lead m-text-5">
          Pick the part of you that feels tight. Each program builds a little every week, so your body has time to open.
        </p>
        <ul className="ds-rows" data-8b-items="">
          {PROGRAMS.map((p) => (
            <li
              key={p.href}
              className={`ds-row ${p.surface}`}
              style={cssVars({
                "--disciplines-li-ds-row-rotate-from": `${p.from.rotate}deg`,
                "--disciplines-li-ds-row-translate-from": `${p.from.x}%`,
                "--disciplines-li-ds-row-translate-from-2": `${p.from.y}px`,
                "--disciplines-li-ds-row-rotate-from-m": `${p.from.rotateM}deg`,
                "--disciplines-li-ds-row-translate-from-m": `${p.from.xM}%`,
                "--disciplines-li-ds-row-translate-from-2-m": `${p.from.yM}px`,
              })}
            >
              <h3 className="ds-name m-text-2" style={cssVars({ "--len": p.name.length })}>
                <Link href={p.href}>{p.name}</Link>
              </h3>
              <div className="ds-info">
                <span className="m-badge-3">{p.badge}</span>
                <p className="m-text">{p.text}</p>
              </div>
              <figure className="ds-photo" style={cssVars({ "--ds-y": p.focus })}>
                <Image src={p.image} alt={p.alt} sizes="(max-width: 767px) 90px, 320px" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- 3. How it works: three real screens on a phone ---------- */

export function HowItWorks() {
  const day1 = CHALLENGE[0]
  return (
    <section id="how" className="l-panel m-surface">
      <Notch>
        Press play,
        <br />
        follow me
      </Notch>
      <div className="ap-grid l-panel__body">
        <div className="ap-stage">
          <div className="ap-phone">
            <div className="ap-screen">
              <div className="ap-strip">
                <div className="ap-view">
                  <header>
                    <span className="m-text-4">Day {day1.day}</span>
                    <span className="m-badge-3">{day1.minutes} min</span>
                  </header>
                  <div className="ap-shot">
                    <Image src={couchStretch} alt="" sizes="260px" style={{ objectPosition: "50% 48%" }} />
                  </div>
                  <strong className="m-text-3">{day1.title}</strong>
                  <ol className="ap-steps">
                    {day1.moves.map((move, i) => (
                      <li key={move}>
                        <span>{move}</span>
                        <span>{i + 1}</span>
                      </li>
                    ))}
                  </ol>
                  <Link className="m-btn m-cta ap-start" href={`/challenge/${day1.day}`}>
                    <span className="m-btn__label">Start day {day1.day}</span>
                  </Link>
                </div>
                <div className="ap-view">
                  <header>
                    <span className="m-text-4">Open Hips</span>
                    <span className="m-badge-3">Week 4</span>
                  </header>
                  <div className="ap-shot">
                    <Image src={pigeon} alt="" sizes="260px" style={{ objectPosition: "50% 30%" }} />
                  </div>
                  <div className="ap-ring">
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                      <circle className="ap-ring__track" cx="60" cy="60" r="50" />
                      <circle className="ap-ring__value" cx="60" cy="60" r="50" pathLength="100" strokeDasharray="100 100" />
                    </svg>
                    <strong>
                      60 s<small>longest hold</small>
                    </strong>
                  </div>
                  <ul className="ap-facts">
                    <li>
                      <span>Week 1</span>
                      <span>30 s</span>
                    </li>
                    <li>
                      <span>Week 2</span>
                      <span>40 s</span>
                    </li>
                    <li>
                      <span>Week 3</span>
                      <span>45 s</span>
                    </li>
                  </ul>
                </div>
                <div className="ap-view">
                  <header>
                    <span className="ap-who">
                      <Image className="m-avatar" src={portrait} alt="" sizes="40px" />
                      <span className="m-text-4">Felipe</span>
                    </span>
                  </header>
                  <p className="ap-mail">You&apos;re in: day 1 of the 7-day mobility challenge</p>
                  <p className="ap-bubble">
                    For the next 7 days you get one class a day, about 10 minutes, no equipment. Press play and follow me.
                  </p>
                  <Link className="m-btn m-cta ap-mailbtn" href={`/challenge/${day1.day}`}>
                    <span className="m-btn__label">Start day {day1.day}</span>
                  </Link>
                  <p className="ap-bubble ap-bubble--tip">Tip: {day1.tip}</p>
                  <p className="ap-bubble">Hit reply and tell me how today felt, I read every email.</p>
                </div>
              </div>
            </div>
          </div>
          <span className="mark app-mark-1" data-8b-motion="mark" data-8b-enter="16% toggle" aria-hidden="true" />
          <span className="mark app-mark-2" data-8b-motion="mark" data-8b-enter="16% toggle" aria-hidden="true" />
        </div>
        <div className="ap-notes">
          <p className="ap-lead m-text-5">
            No app to install and nothing to set up. You need your phone, some floor and a few minutes.
          </p>
          <div className="ap-note is-on">
            <h3 className="m-text-3">One class, one area</h3>
            <p className="m-text">
              Four to six moves for one part of the body. I do the whole class with you, and the timer on screen tells you when
              to switch sides.
            </p>
            <span className="mark app-mark-1" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" />
            <span className="mark app-mark-2" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" />
          </div>
          <div className="ap-note">
            <h3 className="m-text-3">Holds that grow</h3>
            <p className="m-text">
              The 4-week programs start with easy 30-second holds and finish at 60. You go a little deeper each week, and the
              range stays.
            </p>
          </div>
          <div className="ap-note">
            <h3 className="m-text-3">A person on the other side</h3>
            <p className="m-text">The classes come from me, not from a company. Reply to any email and it lands in my inbox.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. 100 squats in 100 days ---------- */

/** Where the checkpoints sit: in % of the map, and how far along the route (0 to 1). */
const ROUTE = [
  { x: "22.86%", y: "36.11%", at: 0.215 },
  { x: "42.86%", y: "69.44%", at: 0.405 },
  { x: "62.86%", y: "27.78%", at: 0.615 },
  { x: "81.43%", y: "63.89%", at: 0.805 },
  { x: "97.14%", y: "19.44%", at: 1 },
]

/** Share of the route covered after `day` days (the stretches are not equally long). */
function routeShare(day: number) {
  const step = SQUATS_GOAL_DAYS / ROUTE.length
  const i = Math.min(Math.floor(day / step), ROUTE.length - 1)
  const from = i === 0 ? 0 : ROUTE[i - 1].at
  return from + (ROUTE[i].at - from) * Math.min((day - i * step) / step, 1)
}

const WIDE =
  "M30,300 C51.7,271.7 115,138.3 160,130 C205,121.7 253.3,255 300,250 C346.7,245 395,103.3 440,100 C485,96.7 530,235 570,230 C610,225 661.7,96.7 680,70"
const TALL =
  "M32,10 C35.3,30 55.3,90 52,130 C48.7,170 12,210 12,250 C12,290 52,330 52,370 C52,410 15.3,453.3 12,490 C8.7,526.7 28.7,573.3 32,590"

export function Squats() {
  const day = SQUATS_PER_DAY.length
  const total = SQUATS_PER_DAY.reduce((sum, n) => sum + n, 0)
  return (
    <section id="squats" className="l-panel m-surface-4">
      <Notch>
        100 squats,
        <br />
        100 days
      </Notch>
      <div className="ch-grid l-panel__body">
        <div className="ch-main">
          <p className="ch-lead m-text-5">
            I do at least 100 squats every day for 100 days, filmed and counted. Do them with me: 10 sets of 10 counts.
          </p>
          <div className="ch-stats">
            <span className="m-badge-3">
              Day {day} of {SQUATS_GOAL_DAYS}
            </span>
            <span className="m-badge-3">{total.toLocaleString("en-US")} squats so far</span>
          </div>
          <div
            className="ch-map"
            style={cssVars({ "--sq-done": routeShare(day).toFixed(4), "--sq-done-m": (day / SQUATS_GOAL_DAYS).toFixed(4) })}
          >
            <svg className="ch-svg--wide" viewBox="0 0 700 360" aria-hidden="true">
              <path className="ch-ghost" d={WIDE} />
              <path className="ch-route" pathLength="100" d={WIDE} />
            </svg>
            <svg className="ch-svg--tall" viewBox="0 0 64 600" preserveAspectRatio="none" aria-hidden="true">
              <path className="ch-ghost" d={TALL} />
              <path className="ch-route" pathLength="100" d={TALL} />
            </svg>
            <ol className="ch-points" data-8b-items="">
              {SQUATS_CHECKPOINTS.map((checkpoint, i) => {
                const classes = [
                  i % 2 === 0 && i < ROUTE.length - 1 ? "is-up" : "",
                  i === ROUTE.length - 1 ? "is-end" : "",
                  day < checkpoint ? "is-dim" : "",
                ]
                return (
                  <li
                    key={checkpoint}
                    className={classes.filter(Boolean).join(" ") || undefined}
                    style={cssVars({ "--ch-x": ROUTE[i].x, "--ch-y": ROUTE[i].y, "--ch-at": ROUTE[i].at })}
                  >
                    <b>Day {checkpoint}</b>
                    <span>{squatDate(checkpoint)}</span>
                  </li>
                )
              })}
            </ol>
            <span className="ch-dot" data-day={`Day ${day}`} aria-hidden="true" />
          </div>
        </div>
        <div className="ch-side">
          <figure className="ch-photo">
            <Image src={squatSunrise} alt="Felipe in a wide, deep squat on the beach at sunrise" sizes="(max-width: 767px) 90vw, 32vw" />
          </figure>
          <a className="m-btn m-btn--light" href={YOUTUBE_SQUATS} {...external}>
            <span className="m-btn__label">Watch every day</span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------- 5. Latest videos ---------- */

export function LatestVideos() {
  return (
    <section id="videos" className="l-panel m-surface-2">
      <Notch>
        Latest
        <br />
        videos
      </Notch>
      <div className="l-panel__body">
        <ul className="st-list" data-8b-items="">
          {LATEST_VIDEOS.map((video, i) => (
            <li key={video.youtube} className="st-card">
              <figure className="vd-cover">
                <Image src={video.cover} alt={video.alt} sizes="(max-width: 900px) 45vw, 15vw" />
              </figure>
              <div className="vd-text">
                <span className="m-badge-3" data-8b-motion="drop" style={cssVars({ "--drop-rotate-from": i % 2 ? "-28deg" : "28deg" })}>
                  {video.date}
                </span>
                <h3 className="m-text-3">
                  <a href={`https://www.youtube.com/shorts/${video.youtube}`} {...external}>
                    {video.title}
                  </a>
                </h3>
                <p>{video.text}</p>
                <span className="vd-play" aria-hidden="true">
                  <PlayIcon />
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div className="vd-more">
          <a className="m-link" href={YOUTUBE} {...external}>
            <span className="m-link__label">More on YouTube</span>
          </a>
          <a className="m-link" href={INSTAGRAM} {...external}>
            <span className="m-link__label">Every day on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------- 6. The coach ---------- */

const PILLARS = [
  {
    title: "Yoga",
    badge: "Range",
    text: "Vinyasa, hatha and yin to calm you down and win back the range you were born with.",
    image: halfMoon,
    alt: "Felipe in half moon pose on a beach, one hand on the sand",
    y: "66%",
    zoom: 1.15,
  },
  {
    title: "Mobility",
    badge: "Joints",
    text: "Open hips, a long spine and ankles that bend. A body that works with you.",
    image: couchStretch,
    alt: "Felipe in a couch stretch against a wooden post",
    y: "46%",
    zoom: 1,
  },
  {
    title: "Kettlebell",
    badge: "Strength",
    text: "One weight, the whole body. Strong enough to catch a slip and bounce back.",
    image: kettlebell,
    alt: "Felipe swinging a kettlebell on grass under palm trees",
    y: "32%",
    zoom: 1,
  },
  {
    title: "Breath",
    badge: "Calm",
    text: "Breath first, then movement. You finish better than you came in.",
    image: portrait,
    alt: "Felipe standing by a palm tree, looking out to the sea",
    y: "0%",
    zoom: 1,
  },
]

export function Coach() {
  return (
    <section id="coach" className="l-panel m-surface-4">
      <Notch>
        One coach,
        <br />
        four ways
      </Notch>
      <div className="l-panel__body">
        <p className="co-lead m-text-5">
          I&apos;m Felipe. Until I was 28 I lived the typical loop: desk, gym, mirror. My body looked fine but couldn&apos;t do
          much. Everything changed after 30: mobility, then flexibility, then strength. I&apos;m going to hit 40 feeling better
          than I did in my 20s, and I&apos;m here to help you get there too.
        </p>
        <ul className="co-list" data-8b-items="">
          {PILLARS.map((pillar, i) => (
            <li key={pillar.title} className="co-item">
              <figure className="co-photo" style={cssVars({ "--co-y": pillar.y, "--co-z": pillar.zoom })}>
                <Image src={pillar.image} alt={pillar.alt} sizes="(max-width: 900px) 50vw, 25vw" />
              </figure>
              <h3 className="m-text-3">{pillar.title}</h3>
              <span className="m-badge" data-8b-motion="drop" style={cssVars({ "--drop-rotate-from": i % 2 ? "-28deg" : "28deg" })}>
                {pillar.badge}
              </span>
              <p className="m-text">{pillar.text}</p>
            </li>
          ))}
        </ul>
        <div className="co-foot">
          <a className="m-btn m-btn--light" href={WHATSAPP_COACHING} {...external}>
            <span className="m-btn__label">Work with me 1:1</span>
          </a>
          <a className="m-link" href="#programs">
            <span className="m-link__label">Or start with a free program</span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------- 7. Guides and the timer ---------- */

const READS = [
  ...GUIDES.map((guide) => ({
    title: guide.title,
    text: guide.subtitle,
    href: guide.href ?? `/guides/${guide.slug}`,
    action: "Read",
  })),
  { title: "Interval timer", text: "A beep every minute, for any workout", href: "/timer", action: "Open" },
]

export function Guides() {
  return (
    <section id="guides" className="l-panel m-surface">
      <Notch>
        Free
        <br />
        guides
      </Notch>
      <div className="cl-grid l-panel__body">
        <figure className="cl-photo">
          <Image src={bridge} alt="Felipe in a full backbend by the sea, in black and white" sizes="(max-width: 900px) 92vw, 40vw" />
        </figure>
        <div>
          <p className="cl-lead m-text-5">Short, visual guides on moving well for life. Read them right here, no sign-up.</p>
          <ul className="cl-list" data-8b-items="">
            {READS.map((read, i) => (
              <li key={read.href}>
                <h3 className="m-text-3">
                  <Link href={read.href}>{read.title}</Link>
                </h3>
                <p className="m-text">{read.text}</p>
                <span
                  className="m-badge"
                  aria-hidden="true"
                  data-8b-motion="drop"
                  style={cssVars({ "--drop-rotate-from": i % 2 ? "-28deg" : "28deg" })}
                >
                  {read.action}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- 8. Ways to start ---------- */

export function WaysToStart() {
  return (
    <section id="start" className="l-panel m-surface-2">
      {/* Old links to the coaching section point here. */}
      <span id="inner-circle" aria-hidden="true" />
      <Notch>
        Three ways
        <br />
        to start
      </Notch>
      <div className="l-panel__body">
        <p className="pr-lead m-text-5">Two of them are free. Start small and come back when you want more.</p>
        <ul className="pr-plans" id="ways" data-8b-items="" data-card="m2">
          <li className="pr-plan" data-card="m1">
            <div className="pr-head">
              <h3 className="m-text-3">A program</h3>
            </div>
            <p className="pr-price">
              <strong>Free</strong>
              <span className="m-text">4 weeks</span>
            </p>
            <ul className="pr-feats m-text">
              <li>Open Hips or Open Shoulders</li>
              <li>Three workouts a week</li>
              <li>A PDF you keep</li>
              <li>Every move on video</li>
            </ul>
            <Link className="m-btn" href="/program">
              <span className="m-btn__label">Pick a program</span>
            </Link>
          </li>
          <li className="pr-plan pr-plan--pick">
            <div className="pr-head">
              <h3 className="m-text-3">The challenge</h3>
              <span className="m-badge-2">Start here</span>
            </div>
            <p className="pr-price">
              <strong>Free</strong>
              <span className="m-text">7 days</span>
            </p>
            <ul className="pr-feats m-text">
              <li>One follow-along class a day</li>
              <li>About 10 minutes</li>
              <li>No equipment</li>
              <li>Comes to your inbox</li>
            </ul>
            <a className="m-btn m-cta" href="#join">
              <span className="m-btn__label">Join free</span>
            </a>
          </li>
          <li className="pr-plan pr-plan--dark" data-card="m3">
            <div className="pr-head">
              <h3 className="m-text-3">Coaching</h3>
            </div>
            <p className="pr-price">
              <strong>1:1</strong>
              <span className="m-text">by application</span>
            </p>
            <ul className="pr-feats m-text">
              <li>A plan built around your body</li>
              <li>Movement, food, rest and breath</li>
              <li>Tracked with you every day</li>
              <li>A few clients each month</li>
            </ul>
            <a className="m-btn" href={WHATSAPP_COACHING} {...external}>
              <span className="m-btn__label">Apply on WhatsApp</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

/* ---------- 9. Questions ---------- */

const FAQ = [
  {
    q: "I'm a total beginner. Is this for me?",
    a: "Yes, especially for you. Every move has an easier way in, and you only go as far as feels good today.",
  },
  {
    q: "Do I need any equipment?",
    a: "No. A mat or a towel, a wall, and a chair for one move on day 6. A kettlebell is optional and comes later.",
  },
  {
    q: "How much time does it take?",
    a: "About 10 minutes. The challenge is one class a day for 7 days, and the programs are three workouts a week. Showing up matters more than going hard.",
  },
  {
    q: "What if I miss a day?",
    a: "No problem. Every class stays online, so do it when you can and carry on.",
  },
  {
    q: "I have pain or an injury. Can I join?",
    a: "This is training, not treatment. If you have pain, numbness or a diagnosed injury, check with your doctor or physio first.",
  },
  {
    q: "How does 1:1 coaching work?",
    a: "By application. We build your movement, nutrition, rest and breath into one plan that fits your body and goals, and I follow it with you every day. I take a few clients each month.",
  },
]

export function Questions() {
  return (
    <section id="faq" className="l-panel m-surface-4">
      <Notch>
        Questions,
        <br />
        answered
      </Notch>
      <div className="fq-grid l-panel__body">
        <div className="fq-side">
          <p className="m-text-5">Something else on your mind? Send me a message and I&apos;ll answer you myself.</p>
          <a className="m-link" href={WHATSAPP} {...external}>
            <span className="m-link__label">Ask me on WhatsApp</span>
          </a>
        </div>
        <div className="fq-list" data-8b-items="">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary className="m-text-3">{item.q}</summary>
              <p className="m-text">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 10. Join ---------- */

export function Join() {
  return (
    <section id="join" className="l-panel m-surface-5">
      <div className="ct-shade" aria-hidden="true" />
      <Notch>
        Let&apos;s
        <br />
        move
      </Notch>
      <div className="ct-body l-panel__body">
        <div className="jn-card">
          <p className="ct-lead m-text-5">
            Seven days, one class a day, about 10 minutes each. Leave your email and day 1 comes right away.
          </p>
          <JoinPanelForm />
        </div>
        <div className="jn-side">
          <figure className="jn-photo">
            <Image src={dancer} alt="Felipe in dancer pose by the sea, in black and white" sizes="(max-width: 767px) 60vw, 300px" />
          </figure>
          <div className="ct-lines">
            <a href="mailto:felipe.muner@gmail.com">Email</a>
            <a href={INSTAGRAM} {...external}>
              Instagram
            </a>
            <a href={YOUTUBE} {...external}>
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="ct-tab m-notch-2">
        <a className="m-btn-3" href={WHATSAPP} {...external}>
          <span className="m-btn__label">WhatsApp me</span>
          <svg className="m-btn-3__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  )
}
