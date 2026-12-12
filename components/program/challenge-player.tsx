"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react"
import { segmentsFor, totalSeconds, type ChallengeDay, type ChallengeMove, type Segment } from "@/content/programs/challenge-film"

// Felipe's follow-along for filming one challenge class in one take: every move
// in order with a big timer, moving on by itself. Space: start / pause.
// Right arrow: skip. Left arrow: back. Beeps on the last 3 seconds.

const GREEN = "#39FF14"
const COUNTDOWN = 5

const fmt = (s: number) => {
  const t = Math.max(0, Math.ceil(s))
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`
}

type Mode = "ready" | "count" | "run" | "pause" | "done"

function Reference({ move }: { move?: ChallengeMove }) {
  if (move?.clip) {
    return (
      <div className="relative aspect-[9/16] h-[42dvh] shrink-0 overflow-hidden rounded-3xl bg-black md:h-[calc(100dvh-15rem)]">
        <video key={move.clip} src={move.clip} autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover" />
      </div>
    )
  }
  if (move?.youtube) {
    const id = move.youtube
    return (
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-3xl bg-black md:w-[46%]">
        <iframe
          key={id}
          src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&controls=0`}
          title={`${move.name} example`}
          allow="autoplay; encrypted-media; picture-in-picture"
          className="absolute inset-0 h-full w-full"
        />
        <p className="absolute bottom-2 left-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white/70">Example, not yours</p>
      </div>
    )
  }
  return (
    <div className="flex aspect-[9/16] h-[42dvh] shrink-0 items-center justify-center rounded-3xl border border-white/10 px-6 text-center text-3xl font-extrabold uppercase md:h-[calc(100dvh-15rem)]">
      {move?.name ?? "LipeMoves"}
    </div>
  )
}

export function ChallengePlayer({ day, nextDay }: { day: ChallengeDay; nextDay?: number }) {
  const segs = useMemo(() => segmentsFor(day), [day])
  const total = useMemo(() => totalSeconds(day), [day])
  const starts = useMemo(() => segs.map((_, i) => segs.slice(0, i).reduce((t, s) => t + s.seconds, 0)), [segs])

  const [mode, setMode] = useState<Mode>("ready")
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(segs[0].seconds)
  const [count, setCount] = useState(COUNTDOWN)
  const [sound, setSound] = useState(true)

  const idxRef = useRef(0)
  const endRef = useRef(0)
  const lastBeep = useRef<number | null>(null)
  const soundRef = useRef(true)
  const audio = useRef<AudioContext | null>(null)
  const wake = useRef<{ release: () => Promise<void> } | null>(null)

  useEffect(() => {
    soundRef.current = sound
  }, [sound])

  const beep = useCallback((freq: number, seconds: number) => {
    const ctx = audio.current
    if (!ctx || !soundRef.current) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + seconds)
  }, [])

  const keepAwake = useCallback(async () => {
    try {
      const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } }
      wake.current = (await nav.wakeLock?.request("screen")) ?? null
    } catch {
      wake.current = null
    }
  }, [])

  useEffect(() => () => void wake.current?.release(), [])

  const goTo = useCallback(
    (i: number) => {
      idxRef.current = i
      endRef.current = performance.now() + segs[i].seconds * 1000
      lastBeep.current = null
      setIdx(i)
      setLeft(segs[i].seconds)
    },
    [segs],
  )

  const start = useCallback(() => {
    if (!audio.current) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      audio.current = new Ctx()
    }
    void audio.current.resume()
    void keepAwake()
    setCount(COUNTDOWN)
    setMode("count")
  }, [keepAwake])

  // "Start recording" countdown, then the class.
  useEffect(() => {
    if (mode !== "count") return
    let c = COUNTDOWN
    beep(660, 0.1)
    const t = setInterval(() => {
      c -= 1
      if (c <= 0) {
        clearInterval(t)
        goTo(idxRef.current)
        beep(1320, 0.25)
        setMode("run")
        return
      }
      setCount(c)
      beep(660, 0.1)
    }, 1000)
    return () => clearInterval(t)
  }, [mode, beep, goTo])

  useEffect(() => {
    if (mode !== "run") return
    const t = setInterval(() => {
      const now = performance.now()
      let rem = (endRef.current - now) / 1000
      while (rem <= 0) {
        const next = idxRef.current + 1
        if (next >= segs.length) {
          setLeft(0)
          setMode("done")
          beep(1320, 0.5)
          void wake.current?.release()
          return
        }
        idxRef.current = next
        endRef.current += segs[next].seconds * 1000
        lastBeep.current = null
        rem = (endRef.current - now) / 1000
        setIdx(next)
        beep(1320, 0.25)
      }
      const whole = Math.ceil(rem)
      if (whole >= 1 && whole <= 3 && lastBeep.current !== whole) {
        lastBeep.current = whole
        beep(880, 0.08)
      }
      setLeft(rem)
    }, 100)
    return () => clearInterval(t)
  }, [mode, segs, beep])

  const pause = useCallback(() => {
    setLeft((endRef.current - performance.now()) / 1000)
    setMode("pause")
  }, [])

  const resume = useCallback(() => {
    endRef.current = performance.now() + left * 1000
    setMode("run")
  }, [left])

  const skip = useCallback(() => {
    if (idxRef.current + 1 >= segs.length) return
    goTo(idxRef.current + 1)
  }, [goTo, segs.length])

  const back = useCallback(() => {
    const i = idxRef.current
    const done = segs[i].seconds - (mode === "run" ? (endRef.current - performance.now()) / 1000 : left)
    goTo(done > 2 || i === 0 ? i : i - 1)
  }, [goTo, segs, mode, left])

  // From the start screen: begin at any move, for a retake.
  const pick = (moveIndex: number) => {
    const i = segs.findIndex((s) => s.kind === "move" && s.moveIndex === moveIndex)
    idxRef.current = i
    setIdx(i)
    setLeft(segs[i].seconds)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault()
        if (mode === "ready") start()
        else if (mode === "run") pause()
        else if (mode === "pause") resume()
      } else if (e.key === "ArrowRight" && (mode === "run" || mode === "pause")) {
        e.preventDefault()
        skip()
      } else if (e.key === "ArrowLeft" && (mode === "run" || mode === "pause")) {
        e.preventDefault()
        back()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mode, start, pause, resume, skip, back])

  const seg: Segment = segs[idx]
  const n = day.moves.length
  const elapsed = mode === "done" ? total : starts[idx] + (seg.seconds - left)
  const upcoming = segs.slice(idx + 1).find((s) => s.kind === "move" || s.kind === "outro")
  const last3 = mode === "run" && left <= 3.05

  const label =
    seg.kind === "intro"
      ? "Intro"
      : seg.kind === "outro"
        ? "Outro"
        : `Move ${(seg.moveIndex ?? 0) + 1} of ${n}` +
          (seg.kind === "next" ? " · get in position" : seg.side ? ` · ${seg.side === 1 ? "first side" : "second side"}` : "")
  const title =
    seg.kind === "intro" ? `Day ${day.day}: ${day.area}` : seg.kind === "outro" ? "Well done" : seg.kind === "switch" ? "Switch sides" : seg.title.replace(/^Next: /, "")
  const say =
    seg.kind === "intro"
      ? [day.intro]
      : seg.kind === "outro"
        ? [day.outro]
        : seg.kind === "switch"
          ? ["Same thing, other side."]
          : seg.kind === "next"
            ? [`Next: ${seg.move?.name}. ${seg.move?.setup}`]
            : (seg.move?.say ?? [])

  return (
    <main className="flex min-h-dvh flex-col text-white antialiased" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Next's dev badge (local only) covers the controls */}
      <style>{`nextjs-portal { display: none; }`}</style>

      <header className="flex items-center justify-between gap-4 px-5 pt-5 text-sm md:px-10">
        <Link href="/program/shot-list/challenge" className="inline-flex items-center gap-2 text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All days
        </Link>
        <p className="font-semibold">
          7-day challenge · Day {day.day} · {fmt(elapsed)} / {fmt(total)}
        </p>
      </header>
      <div className="mx-5 mt-4 h-1.5 overflow-hidden rounded-full bg-white/10 md:mx-10">
        <div className="h-full transition-[width] duration-100" style={{ width: `${(elapsed / total) * 100}%`, backgroundColor: GREEN }} />
      </div>

      {mode === "ready" ? (
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-8 md:px-10">
          <p className="text-lg font-bold md:text-2xl" style={{ color: GREEN }}>
            Day {day.day} of 7 · {fmt(total)} in one take
          </p>
          <h1 className="mt-2 text-5xl font-extrabold uppercase leading-none tracking-tight md:text-7xl">{day.area}</h1>
          <p className="mt-4 text-white/60 md:text-xl">Start the iPhone recording, then press Start. Tap a move to start from it (for a retake).</p>
          <ol className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {day.moves.map((m, i) => {
              const on = segs[idx].moveIndex === i && idx > 0
              return (
                <li key={m.name}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    className="flex w-full items-center gap-4 py-4 text-left text-lg md:text-2xl"
                    style={on ? { color: GREEN } : undefined}
                  >
                    <span className="w-8 text-white/40">{i + 1}</span>
                    <span className="flex-1 font-semibold">{m.name}</span>
                    <span className="text-white/50">
                      {m.sides ? `${m.seconds} s each side` : fmt(m.seconds)} · {m.clip ? "your video" : m.youtube ? "example" : "test"}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
          <button
            type="button"
            onClick={start}
            className="mt-8 flex items-center justify-center gap-3 rounded-full px-8 py-5 text-xl font-bold text-black"
            style={{ backgroundColor: GREEN }}
          >
            <Play className="h-6 w-6" /> {idx > 0 ? `Start from ${segs[idx].move?.name}` : "Start"} (space)
          </button>
          <p className="mt-4 text-center text-sm text-white/40">Space: start and pause · Right arrow: skip · Left arrow: back</p>
        </div>
      ) : mode === "count" ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <p className="text-2xl text-white/60 md:text-4xl">Recording? Starting in</p>
          <p className="text-[10rem] font-extrabold leading-none tabular-nums md:text-[16rem]" style={{ color: GREEN }}>
            {count}
          </p>
          <p className="text-xl md:text-3xl">First: {segs[idx].kind === "intro" ? "intro" : segs[idx].move?.name}</p>
        </div>
      ) : mode === "done" ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-5 text-center">
          <p className="text-2xl md:text-4xl" style={{ color: GREEN }}>
            Day {day.day} filmed
          </p>
          <h1 className="text-6xl font-extrabold uppercase md:text-8xl">Stop recording</h1>
          {nextDay && (
            <Link href={`/program/shot-list/challenge/${nextDay}`} className="rounded-full px-8 py-4 text-lg font-bold text-black" style={{ backgroundColor: GREEN }}>
              Day {nextDay}
            </Link>
          )}
        </div>
      ) : (
        <div className="relative flex flex-1 flex-col items-center gap-6 px-5 py-6 md:flex-row md:items-center md:gap-12 md:px-10">
          <Reference move={seg.kind === "outro" ? undefined : seg.move} />
          <div className="w-full min-w-0 flex-1">
            <p className="text-lg font-bold md:text-2xl" style={{ color: GREEN }}>
              {label}
            </p>
            <h1 className="mt-2 text-balance text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl xl:text-7xl">{title}</h1>
            <p
              className="mt-4 text-8xl font-extrabold leading-none tabular-nums md:text-[9rem]"
              style={{ color: last3 || seg.kind !== "move" ? GREEN : "white" }}
            >
              {fmt(left)}
            </p>
            {seg.move?.setup && seg.kind !== "intro" && seg.kind !== "outro" && (
              <p className="mt-4 text-lg text-white/60 md:text-2xl">{seg.move.setup}</p>
            )}
            <div className="mt-5">
              <p className="text-sm font-semibold text-white/50 md:text-lg">Say</p>
              <ul className="mt-1 space-y-2 text-xl leading-snug md:text-3xl">
                {say.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            {upcoming && (
              <p className={`mt-6 text-lg md:text-2xl ${last3 ? "font-bold" : "text-white/50"}`} style={last3 ? { color: GREEN } : undefined}>
                Then:{" "}
                {upcoming.kind === "outro"
                  ? "outro"
                  : `${upcoming.move?.name}${upcoming.side === 2 ? " (second side)" : ""}`}
              </p>
            )}
          </div>
          {mode === "pause" && (
            <button
              type="button"
              onClick={resume}
              className="absolute inset-0 flex items-center justify-center bg-black/70 text-5xl font-extrabold uppercase"
            >
              Paused · space to go on
            </button>
          )}
        </div>
      )}

      {(mode === "run" || mode === "pause") && (
        <nav className="sticky bottom-0 flex gap-3 border-t border-white/10 px-5 py-4 md:px-10" style={{ backgroundColor: "#0a0a0a" }} aria-label="Controls">
          <button type="button" onClick={back} aria-label="Back" className="flex items-center justify-center rounded-full border border-white/20 px-6 py-4">
            <SkipBack className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={mode === "run" ? pause : resume}
            className="flex flex-1 items-center justify-center gap-3 rounded-full px-6 py-4 text-lg font-bold text-black"
            style={{ backgroundColor: GREEN }}
          >
            {mode === "run" ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />} {mode === "run" ? "Pause" : "Go on"}
          </button>
          <button type="button" onClick={skip} aria-label="Skip" className="flex items-center justify-center rounded-full border border-white/20 px-6 py-4">
            <SkipForward className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setSound((s) => !s)}
            aria-label={sound ? "Sound off" : "Sound on"}
            className="flex items-center justify-center rounded-full border border-white/20 px-6 py-4"
          >
            {sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
        </nav>
      )}
    </main>
  )
}
