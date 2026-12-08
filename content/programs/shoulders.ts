// Open Shoulders: free 4-week neck & shoulder program, same format as hips.ts.
// 11 moves, all filmed by Felipe (2026-12-08). Side-Lying External Rotation
// needed a weight, so its slots became Scapular Push-ups.
import type { Program, WorkoutDay } from "./hips"
import { exerciseSlug } from "./hips-clips"
import type { ExerciseDetail } from "./hips-details"

// YouTube Short per move: the PDF photo and the online card link to it.
const YOUTUBE: Record<string, string> = {
  "arm-circles": "https://youtube.com/shorts/BvZ1NDJzxOU",
  "wall-chest-stretch": "https://youtube.com/shorts/IIFu2Cq8yyI",
  "cross-body-shoulder-stretch": "https://youtube.com/shorts/ugcqwRlOCyI",
  "clasped-hands-chest-opener": "https://youtube.com/shorts/KOoUlC7Lh-A",
  "neck-side-stretch": "https://youtube.com/shorts/JSC23ri-mi0",
  "chin-tucks": "https://youtube.com/shorts/8fCjIexXHo0",
  "scapular-push-ups": "https://youtube.com/shorts/sdprK0JGl4M",
  "thread-the-needle": "https://youtube.com/shorts/M6xSCLaEr1g",
  "puppy-pose": "https://youtube.com/shorts/Las2RX_-46c",
  "prone-y-raise": "https://youtube.com/shorts/sWg84tmIxuk",
  "elevated-puppy-pose": "https://youtube.com/shorts/tlqKCp-eOIE",
}

// Moves where the bottom-left corner of the photo is his head or hand.
export const ANATOMY_TOP = new Set(["scapular-push-ups", "prone-y-raise"])

const DAYS: WorkoutDay[] = [
  // ───────────── WEEK 1 · GROOVE (2 sets · 30s holds) ─────────────
  {
    week: 1,
    day: 1,
    exercises: [
      { n: 1, name: "Arm Circles", sets: 2, reps: 10 },
      { n: 2, name: "Scapular Push-ups", sets: 2, reps: 10 },
      { n: 3, name: "Neck Side Stretch", sets: 2, time: "30s Each Side" },
      { n: 4, name: "Puppy Pose", sets: 2, time: "30 Seconds" },
    ],
  },
  {
    week: 1,
    day: 2,
    exercises: [
      { n: 1, name: "Chin Tucks", sets: 2, reps: 10 },
      { n: 2, name: "Thread the Needle", sets: 2, reps: "10 Each Side" },
      { n: 3, name: "Wall Chest Stretch", sets: 2, time: "30s Each Side" },
      { n: 4, name: "Cross Body Shoulder Stretch", sets: 2, time: "30s Each Side" },
    ],
  },
  {
    week: 1,
    day: 3,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 10 },
      { n: 2, name: "Arm Circles", sets: 2, reps: 10 },
      { n: 3, name: "Neck Side Stretch", sets: 2, time: "30s Each Side" },
      { n: 4, name: "Puppy Pose", sets: 2, time: "35 Seconds" },
    ],
  },

  // ───────────── WEEK 2 · OPEN (2 sets · 40s holds) ─────────────
  {
    week: 2,
    day: 1,
    exercises: [
      { n: 1, name: "Prone Y Raise", sets: 2, reps: 10 },
      { n: 2, name: "Thread the Needle", sets: 2, reps: "10 Each Side" },
      { n: 3, name: "Wall Chest Stretch", sets: 2, time: "40s Each Side" },
      { n: 4, name: "Puppy Pose", sets: 2, time: "40 Seconds" },
    ],
  },
  {
    week: 2,
    day: 2,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 10 },
      { n: 2, name: "Clasped Hands Chest Opener", sets: 2, reps: 10 },
      { n: 3, name: "Neck Side Stretch", sets: 2, time: "40s Each Side" },
      { n: 4, name: "Cross Body Shoulder Stretch", sets: 2, time: "40s Each Side" },
    ],
  },
  {
    week: 2,
    day: 3,
    exercises: [
      { n: 1, name: "Prone Y Raise", sets: 2, reps: 10 },
      { n: 2, name: "Chin Tucks", sets: 2, reps: 10 },
      { n: 3, name: "Thread the Needle", sets: 2, reps: "10 Each Side" },
      { n: 4, name: "Puppy Pose", sets: 2, time: "40 Seconds" },
    ],
  },

  // ───────────── WEEK 3 · END RANGE (2 sets · 45s holds) ─────────────
  {
    week: 3,
    day: 1,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 12 },
      { n: 2, name: "Prone Y Raise", sets: 2, reps: 12 },
      { n: 3, name: "Wall Chest Stretch", sets: 2, time: "45s Each Side" },
      { n: 4, name: "Puppy Pose", sets: 2, time: "45 Seconds" },
    ],
  },
  {
    week: 3,
    day: 2,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 12 },
      { n: 2, name: "Clasped Hands Chest Opener", sets: 2, reps: 12 },
      { n: 3, name: "Neck Side Stretch", sets: 2, time: "45s Each Side" },
      { n: 4, name: "Cross Body Shoulder Stretch", sets: 2, time: "45s Each Side" },
    ],
  },
  {
    week: 3,
    day: 3,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 12 },
      { n: 2, name: "Thread the Needle", sets: 2, reps: "12 Each Side" },
      { n: 3, name: "Chin Tucks", sets: 2, reps: 12 },
      { n: 4, name: "Puppy Pose", sets: 2, time: "45 Seconds" },
    ],
  },

  // ───────────── WEEK 4 · OWN IT (2 sets · 60s holds) ─────────────
  {
    week: 4,
    day: 1,
    exercises: [
      { n: 1, name: "Prone Y Raise", sets: 2, reps: 12 },
      { n: 2, name: "Scapular Push-ups", sets: 2, reps: 12 },
      { n: 3, name: "Wall Chest Stretch", sets: 2, time: "45s Each Side" },
      { n: 4, name: "Elevated Puppy Pose", sets: 2, time: "60 Seconds" },
    ],
  },
  {
    week: 4,
    day: 2,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 12 },
      { n: 2, name: "Clasped Hands Chest Opener", sets: 2, reps: 12 },
      { n: 3, name: "Neck Side Stretch", sets: 2, time: "45s Each Side" },
      { n: 4, name: "Cross Body Shoulder Stretch", sets: 2, time: "45s Each Side" },
    ],
  },
  {
    week: 4,
    day: 3,
    exercises: [
      { n: 1, name: "Scapular Push-ups", sets: 2, reps: 12 },
      { n: 2, name: "Prone Y Raise", sets: 2, reps: 12 },
      { n: 3, name: "Thread the Needle", sets: 2, reps: "12 Each Side" },
      { n: 4, name: "Elevated Puppy Pose", sets: 2, time: "60 Seconds" },
    ],
  },
]

export const shoulders: Program = {
  slug: "shoulders",
  title: "Open Shoulders",
  brand: "FELIPE MUNER",
  cover: {
    photo: "/programs/shoulders/cover-photo.jpg",
    subtitle: "4-week neck & shoulder program",
    how: [
      ["3x", "workouts a week, about 10 minutes each"],
      ["4", "moves per workout, 2 sets each"],
      ["4 weeks", "holds get longer as your shoulders open up"],
    ],
    youtubeChannel: "https://www.youtube.com/channel/UCMU4hAAL21Ce0vkOUeF8u4Q?sub_confirmation=1",
    site: "https://lipemoves.com/shoulders",
    credit: "Anatomy images: BodyParts3D, © The Database Center for Life Science, CC BY 4.0",
  },
  days: DAYS.map((day) => ({
    ...day,
    exercises: day.exercises.map((ex) => {
      const slug = exerciseSlug(ex.name)
      return {
        ...ex,
        photo: `photos/${slug}.jpg`,
        anatomy: `anatomy/${slug}.webp`,
        anatomyTop: ANATOMY_TOP.has(slug),
        youtube: YOUTUBE[slug],
      }
    }),
  })),
}

// Coaching detail per exercise slug (exerciseSlug in ./hips-clips).
export const SHOULDERS_DETAILS: Record<string, ExerciseDetail> = {
  "arm-circles": {
    targets: ["Shoulders", "Upper back"],
    cues: ["Arms long, shoulders down away from the ears.", "Draw big, slow circles and keep the ribs still."],
  },
  "scapular-push-ups": {
    targets: ["Serratus", "Shoulder blades"],
    cues: ["High plank, arms straight.", "Let the chest sink between the shoulders, then push the floor away."],
  },
  "neck-side-stretch": {
    targets: ["Side of the neck", "Upper traps"],
    cues: ["Let the weight of your hand tilt the head; never pull.", "Reach the other arm long and move it slowly up and down."],
  },
  "puppy-pose": {
    targets: ["Lats", "Shoulders", "Upper back"],
    cues: ["Hips over the knees, arms long in front.", "Let the chest melt toward the floor."],
  },
  "chin-tucks": {
    targets: ["Deep neck flexors", "Back of the neck"],
    cues: ["Eyes level, glide the head straight back.", "Make a double chin, hold a beat, then release."],
  },
  "thread-the-needle": {
    targets: ["Upper back", "Rear shoulder"],
    cues: ["Slide one arm under your chest until the shoulder rests on the floor.", "Reach the top arm to the ceiling, then come back."],
  },
  "wall-chest-stretch": {
    targets: ["Chest", "Front shoulder"],
    cues: ["Palm on the wall at shoulder height, arm straight.", "Turn the chest away slowly until the front of the shoulder opens."],
  },
  "cross-body-shoulder-stretch": {
    targets: ["Rear shoulder", "Upper back"],
    cues: ["Keep the shoulder down, away from the ear.", "Use the other arm to pull the straight arm across your chest."],
  },
  "prone-y-raise": {
    targets: ["Lower traps", "Rear shoulders"],
    cues: ["Face down on a bench or the floor, arms in a wide Y, thumbs up.", "Lift from the shoulder blades, not the lower back."],
  },
  "clasped-hands-chest-opener": {
    targets: ["Chest", "Front shoulders", "Biceps"],
    cues: ["Interlace the fingers behind you, arms straight.", "Lift the hands away from your back and stay tall."],
  },
  "elevated-puppy-pose": {
    targets: ["Lats", "Triceps", "Shoulders"],
    cues: ["Elbows on a bench or low table, hands behind your head.", "Sink the chest down with the hips over the knees."],
  },
}
