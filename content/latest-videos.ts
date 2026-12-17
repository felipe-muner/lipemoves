import type { StaticImageData } from "next/image"
import stopSitting from "@/public/home/video-stop-sitting.jpg"
import hipMoves from "@/public/home/video-hip-moves.jpg"
import squatsDay17 from "@/public/home/video-squats-day-17.jpg"

// The three videos on the home page. To swap one: save its cover in
// public/home (9:16) and change the entry here.

export type LatestVideo = {
  youtube: string // YouTube video id
  title: string
  text: string
  date: string
  cover: StaticImageData
  alt: string
}

export const LATEST_VIDEOS: LatestVideo[] = [
  {
    youtube: "Cqll_bzlcwg",
    title: "4 moves your hips need every day",
    text: "Seven seconds, four moves, no equipment. Save it and do it next to the pool, the bed or your desk.",
    date: "16 Dec",
    cover: hipMoves,
    alt: "Felipe balancing on one leg by a pool, the other leg out to the side",
  },
  {
    youtube: "9eoFuXqV-dM",
    title: "Stop sitting on chairs",
    text: "I had a flight to wait for and a laptop to work on, so I worked in a deep squat at the gate.",
    date: "16 Dec",
    cover: stopSitting,
    alt: "Felipe working on a laptop in a deep squat at an airport gate",
  },
  {
    youtube: "kMCyXeycsb4",
    title: "100 squats, day 17",
    text: "120 squats in 4:58, all done before the sun came up.",
    date: "16 Dec",
    cover: squatsDay17,
    alt: "Felipe in a wide squat on a deck at dawn",
  },
]
