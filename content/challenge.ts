// The free 7-day mobility challenge: one follow-along class a day, about 9 minutes.
// People join at /challenge with their email: day 1 comes in the welcome email,
// then one day each morning (app/api/cron/challenge). Each day has its own page
// at /challenge/<day>. Set `youtube` when the class is uploaded: a day without
// a video shows "coming soon" and its email waits until the video is there.

export type ChallengeClass = {
  day: number
  area: string
  title: string
  minutes: number
  moves: string[]
  tip: string
  youtube?: string // YouTube video id
}

export const CHALLENGE: ChallengeClass[] = [
  {
    day: 1,
    area: "Hips",
    title: "Open your hips",
    minutes: 9,
    youtube: "zw-KYEgwSNE",
    moves: ["Couch Stretch", "Hip Flexor Lunge", "90/90 Switches", "Lunge Pulses"],
    tip: "In the couch stretch, squeeze the glute of the back leg. You'll feel the stretch twice as much without going deeper.",
  },
  {
    day: 2,
    area: "Hamstrings",
    title: "Long hamstrings",
    minutes: 9,
    youtube: "2Z4BhOEwKDU",
    moves: ["Lying Hamstring Stretch", "Hamstring Lunge", "Single-Leg RDL", "Hamstring Kicks"],
    tip: "Keep your back long and fold from the hips. A rounded back stretches your spine, not your hamstrings.",
  },
  {
    day: 3,
    area: "Spine",
    title: "A spine that turns and bends",
    minutes: 9,
    youtube: "_94mnbMiBAU",
    moves: ["Thread the Needle", "Puppy Pose", "Standing Side Bend", "Standing Backbend"],
    tip: "Breathe out as you turn or bend. Your ribs move more when your breath goes out.",
  },
  {
    day: 4,
    area: "Ankles and calves",
    title: "Ankles for a deep squat",
    minutes: 9,
    moves: ["Knee to Wall Rocks", "Wall Calf Stretch", "Tibialis Stretch", "Deep Squat Ankle Rocks"],
    tip: "Keep your heel down in the knee-to-wall rocks. The moment it lifts, you've found today's edge.",
  },
  {
    day: 5,
    area: "Shoulders",
    title: "Free your shoulders",
    minutes: 9,
    moves: ["Shoulder Rotations", "Wall Chest Stretch", "Scapular Push-ups", "Prone Y Raise", "Elevated Puppy Pose"],
    tip: "Keep your ribs down when you reach overhead. If your back arches, your shoulders aren't doing the work.",
  },
  {
    day: 6,
    area: "End-range strength",
    title: "Keep the range you gained",
    minutes: 9,
    moves: ["Hip Flexor Lift-offs", "90/90 Extension", "Cossack Switches", "Active Half Split"],
    tip: "Flexibility you can't control fades. Today you make the new range yours with strength.",
  },
  {
    day: 7,
    area: "Full flow",
    title: "The best of the week",
    minutes: 7,
    moves: ["Couch Stretch", "Lying Hamstring Stretch", "Thread the Needle", "Deep Squat Ankle Rocks", "Elevated Puppy Pose", "Active Half Split"],
    tip: "Do this flow whenever you have 7 minutes. Two or three times a week keeps everything you opened this week.",
  },
]

export function getChallengeDay(day: number) {
  return CHALLENGE.find((c) => c.day === day)
}
