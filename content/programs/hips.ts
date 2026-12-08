// Workout-program content for the "WEEK X DAY Y" PDF format.
// Each exercise's play button links to a YouTube Short. Fill in `youtube`
// with the Short URL once each clip is filmed & uploaded, e.g.
//   youtube: "https://youtube.com/shorts/31-Q548bMFM"
// Leave it as "" (or omit) and the play button renders but stays unlinked.
//
// Photos live in /public/programs/<slug>/<photo>. Leave `photo` empty until
// the file exists — the card then renders a clean grey "Photo" placeholder
// instead of a broken image. Kebab-case the exercise name for the filename,
// e.g. "Deep Split Squat" -> deep-split-squat.jpg
//
// Progression (better than a flat 4 weeks of the same dose):
//   Week 1  GROOVE   2 sets · 30s holds · learn the positions
//   Week 2  OPEN     2 sets · 40s holds · add range + unilateral work
//   Week 3  END RANGE 2 sets · 45s holds · isometrics, deeper positions
//   Week 4  OWN IT   2 sets · 60s holds · peak end-range + split negatives

export type Exercise = {
  n: number
  name: string
  sets: number
  // Provide EITHER reps OR time (a display label like "30 Seconds").
  // reps accepts a string for unilateral work, e.g. "10 Each Side".
  reps?: number | string
  time?: string
  photo?: string
  // Muscle picture shown in the corner of the photo.
  anatomy?: string
  anatomyTop?: boolean // top corner instead of bottom, when he is in the way
  youtube?: string
}

export type WorkoutDay = {
  week: number
  day: number
  warmupYoutube?: string
  exercises: Exercise[]
}

export type Program = {
  slug: string
  title: string
  brand: string
  // Optional first page of the PDF: photo, how the program works, links.
  cover?: {
    photo: string
    subtitle: string
    how: [string, string][]
    youtubeChannel: string
    site: string
    credit?: string
  }
  days: WorkoutDay[]
}

export const hips: Program = {
  slug: "hips",
  title: "Open Hips",
  brand: "FELIPE MUNER",
  cover: {
    photo: "/ebooks/photos/1SN02109.jpg",
    subtitle: "4-week hip mobility program",
    how: [
      ["3x", "workouts a week, about 10 minutes each"],
      ["4", "moves per workout, 2 sets each"],
      ["4 weeks", "holds get longer as your hips open up"],
    ],
    youtubeChannel: "https://www.youtube.com/channel/UCMU4hAAL21Ce0vkOUeF8u4Q?sub_confirmation=1",
    site: "https://lipemoves.com/hips",
  },
  days: [
    // ───────────── WEEK 1 · GROOVE (2 sets · 30s holds) ─────────────
    {
      week: 1,
      day: 1,
      exercises: [
        { n: 1, name: "Single Leg RDL", sets: 2, reps: 10, photo: "photos/single-leg-rdl.jpg", youtube: "https://youtube.com/shorts/xR_HP94GhsM" },
        { n: 2, name: "Lunge Pulse", sets: 2, reps: 10, photo: "photos/lunge-pulse.jpg", youtube: "https://youtube.com/shorts/SdnssFZtVdk" },
        { n: 3, name: "Pigeon Stretch", sets: 2, time: "30 Seconds", photo: "photos/pigeon-stretch.jpg", youtube: "https://youtube.com/shorts/5yBcLfPiFw4" },
        { n: 4, name: "Butterfly Stretch", sets: 2, time: "30 Seconds", photo: "photos/butterfly-stretch.jpg", youtube: "https://youtube.com/shorts/7enRACVctFQ" },
      ],
    },
    {
      week: 1,
      day: 2,
      exercises: [
        { n: 1, name: "Standing Pancake Good Morning", sets: 2, reps: 10, photo: "photos/standing-pancake-good-morning.jpg", youtube: "https://youtube.com/shorts/Sa99EEYCM90" },
        { n: 2, name: "90/90 Extension", sets: 2, reps: "10 Each Side", photo: "photos/90-90-extension.jpg", youtube: "https://youtube.com/shorts/BIAH3FSTc4U" },
        { n: 3, name: "Hip Flexor Lunge", sets: 2, time: "30 Seconds", photo: "photos/hip-flexor-lunge.jpg", youtube: "https://youtube.com/shorts/VejK4687CSE" },
        { n: 4, name: "Hamstring Lunge", sets: 2, time: "30 Seconds", photo: "photos/hamstring-lunge.jpg", youtube: "https://youtube.com/shorts/jjKAZIkZKQQ" },
      ],
    },
    {
      week: 1,
      day: 3,
      exercises: [
        { n: 1, name: "Hamstring Kick", sets: 2, reps: "10 Each Side", photo: "photos/hamstring-kick.jpg", youtube: "https://youtube.com/shorts/ibtBHoNthUA" },
        { n: 2, name: "Deep Split Squat", sets: 2, reps: "10 Each Side", photo: "photos/deep-split-squat.jpg", youtube: "https://youtube.com/shorts/J-6iw1qUrpc" },
        { n: 3, name: "Frog Rock", sets: 2, reps: 10, photo: "photos/frog-rock.jpg", youtube: "https://youtube.com/shorts/yUNwYaSsOds" },
        { n: 4, name: "Butterfly Stretch", sets: 2, time: "35 Seconds", photo: "photos/butterfly-stretch.jpg", youtube: "https://youtube.com/shorts/7enRACVctFQ" },
      ],
    },

    // ───────────── WEEK 2 · OPEN (2 sets · 40s holds) ─────────────
    {
      week: 2,
      day: 1,
      exercises: [
        { n: 1, name: "90/90 Switch", sets: 2, reps: 10, photo: "photos/90-90-switch.jpg", youtube: "https://youtube.com/shorts/AE5TUlGYQmw" },
        { n: 2, name: "Cossack Switch", sets: 2, reps: 10, photo: "photos/cossack-switch.jpg", youtube: "https://youtube.com/shorts/agCcDAcuGS8" },
        { n: 3, name: "Pigeon Stretch", sets: 2, time: "40 Seconds", photo: "photos/pigeon-stretch.jpg", youtube: "https://youtube.com/shorts/5yBcLfPiFw4" },
        { n: 4, name: "Pancake Stretch", sets: 2, time: "40 Seconds", photo: "photos/seated-pancake-reach.jpg", youtube: "https://youtube.com/shorts/d0kxqjtjiQU" },
      ],
    },
    {
      week: 2,
      day: 2,
      exercises: [
        { n: 1, name: "Hamstring Kick", sets: 2, reps: "10 Each Side", photo: "photos/hamstring-kick.jpg", youtube: "https://youtube.com/shorts/ibtBHoNthUA" },
        { n: 2, name: "Deep Split Squat", sets: 2, reps: "10 Each Side", photo: "photos/deep-split-squat.jpg", youtube: "https://youtube.com/shorts/J-6iw1qUrpc" },
        { n: 3, name: "Pigeon Good Morning", sets: 2, reps: "10 Each Side", photo: "photos/pigeon-good-morning.jpg", youtube: "https://youtube.com/shorts/uzDDCkYvO7E" },
        { n: 4, name: "Couch Stretch", sets: 2, time: "40 Seconds", photo: "photos/couch-stretch.jpg", youtube: "https://youtube.com/shorts/8dmdLSi6SmE" },
      ],
    },
    {
      week: 2,
      day: 3,
      exercises: [
        { n: 1, name: "Crossbody Leg Swings", sets: 2, reps: "10 Each Side", photo: "photos/crossbody-leg-swings.jpg", youtube: "https://youtube.com/shorts/rLMPtDbknDQ" },
        { n: 2, name: "Donkey Kicks", sets: 2, reps: "10 Each Side", photo: "photos/donkey-kicks.jpg", youtube: "https://youtube.com/shorts/fuM5eyvb5r8" },
        { n: 3, name: "Figure Four Stretch", sets: 2, time: "40 Seconds", photo: "photos/figure-four-stretch.jpg", youtube: "https://youtube.com/shorts/kmu2XsgjnTg" },
        { n: 4, name: "Flat Back Hamstring Stretch", sets: 2, time: "40 Seconds", photo: "photos/flat-back-hamstring-stretch.jpg", youtube: "https://youtube.com/shorts/3Uex9nEK21I" },
      ],
    },

    // ───────────── WEEK 3 · END RANGE (2 sets · 45s holds) ─────────────
    {
      week: 3,
      day: 1,
      exercises: [
        { n: 1, name: "90/90 Switch", sets: 2, reps: 12, photo: "photos/90-90-switch.jpg", youtube: "https://youtube.com/shorts/AE5TUlGYQmw" },
        { n: 2, name: "Cossack Switch", sets: 2, reps: 12, photo: "photos/cossack-switch.jpg", youtube: "https://youtube.com/shorts/agCcDAcuGS8" },
        { n: 3, name: "Lunge Quad Stretch", sets: 2, time: "45 Seconds", photo: "photos/lunge-quad-stretch.jpg", youtube: "https://youtube.com/shorts/6Mzvx8LmbVs" },
        { n: 4, name: "Flat Back Hamstring Stretch", sets: 2, time: "45 Seconds", photo: "photos/flat-back-hamstring-stretch.jpg", youtube: "https://youtube.com/shorts/3Uex9nEK21I" },
      ],
    },
    {
      week: 3,
      day: 2,
      exercises: [
        { n: 1, name: "Wall Deep Squat", sets: 2, time: "45 Seconds", photo: "photos/wall-deep-squat.jpg", youtube: "https://youtube.com/shorts/cBujKa0pOrw" },
        { n: 2, name: "90/90 Iso", sets: 2, time: "30s Each Side", photo: "photos/90-90-iso.jpg", youtube: "https://youtube.com/shorts/XxNtDr1TTxQ" },
        { n: 3, name: "Standing Pancake", sets: 2, time: "45 Seconds", photo: "photos/standing-pancake.jpg", youtube: "https://youtube.com/shorts/DI_81q6HH0Y" },
        { n: 4, name: "Couch Stretch", sets: 2, time: "45 Seconds", photo: "photos/couch-stretch.jpg", youtube: "https://youtube.com/shorts/8dmdLSi6SmE" },
      ],
    },
    {
      week: 3,
      day: 3,
      exercises: [
        { n: 1, name: "Hamstring Kick", sets: 2, reps: "12 Each Side", photo: "photos/hamstring-kick.jpg", youtube: "https://youtube.com/shorts/ibtBHoNthUA" },
        { n: 2, name: "Deep Split Squat", sets: 2, reps: "12 Each Side", photo: "photos/deep-split-squat.jpg", youtube: "https://youtube.com/shorts/J-6iw1qUrpc" },
        { n: 3, name: "Pigeon Good Morning", sets: 2, reps: "12 Each Side", photo: "photos/pigeon-good-morning.jpg", youtube: "https://youtube.com/shorts/uzDDCkYvO7E" },
        { n: 4, name: "Frog Rock", sets: 2, reps: 12, photo: "photos/frog-rock.jpg", youtube: "https://youtube.com/shorts/yUNwYaSsOds" },
      ],
    },

    // ───────────── WEEK 4 · OWN IT (2 sets · 60s holds) ─────────────
    {
      week: 4,
      day: 1,
      exercises: [
        { n: 1, name: "Wall Deep Squat", sets: 2, time: "60 Seconds", photo: "photos/wall-deep-squat.jpg", youtube: "https://youtube.com/shorts/cBujKa0pOrw" },
        { n: 2, name: "90/90 Iso", sets: 2, time: "30s Each Side", photo: "photos/90-90-iso.jpg", youtube: "https://youtube.com/shorts/XxNtDr1TTxQ" },
        { n: 3, name: "Standing Pancake", sets: 2, time: "60 Seconds", photo: "photos/standing-pancake.jpg", youtube: "https://youtube.com/shorts/DI_81q6HH0Y" },
        { n: 4, name: "Couch Stretch", sets: 2, time: "45 Seconds", photo: "photos/couch-stretch.jpg", youtube: "https://youtube.com/shorts/8dmdLSi6SmE" },
      ],
    },
    {
      week: 4,
      day: 2,
      exercises: [
        { n: 1, name: "Cossack Switch", sets: 2, reps: 12, photo: "photos/cossack-switch.jpg", youtube: "https://youtube.com/shorts/agCcDAcuGS8" },
        { n: 2, name: "90/90 Switch", sets: 2, reps: 12, photo: "photos/90-90-switch.jpg", youtube: "https://youtube.com/shorts/AE5TUlGYQmw" },
        { n: 3, name: "Pancake Stretch", sets: 2, time: "60 Seconds", photo: "photos/seated-pancake-reach.jpg", youtube: "https://youtube.com/shorts/d0kxqjtjiQU" },
        { n: 4, name: "Pigeon Stretch", sets: 2, time: "60 Seconds", photo: "photos/pigeon-stretch.jpg", youtube: "https://youtube.com/shorts/5yBcLfPiFw4" },
      ],
    },
    {
      week: 4,
      day: 3,
      exercises: [
        { n: 1, name: "Deep Split Squat", sets: 2, reps: "12 Each Side", photo: "photos/deep-split-squat.jpg", youtube: "https://youtube.com/shorts/J-6iw1qUrpc" },
        { n: 2, name: "Elevated Pigeon", sets: 2, time: "45s Each Side", photo: "photos/elevated-pigeon.jpg", youtube: "https://youtube.com/shorts/Ke9QV1X0pCg" },
        { n: 3, name: "Seated Pancake Reach", sets: 2, time: "60 Seconds", photo: "photos/seated-pancake-reach.jpg", youtube: "https://youtube.com/shorts/d0kxqjtjiQU" },
        { n: 4, name: "Butterfly Stretch", sets: 2, time: "60 Seconds", photo: "photos/butterfly-stretch.jpg", youtube: "https://youtube.com/shorts/7enRACVctFQ" },
      ],
    },
  ],
}
