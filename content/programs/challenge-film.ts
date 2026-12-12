// Felipe's private follow-along for filming the 7-day challenge, one class a
// day in one take: /program/shot-list/challenge/<day>. The page plays the
// segments below in order with a timer, so he can follow it without stopping.
// Reference: Felipe's own clip (live on lipemoves.com) or, for moves he hasn't
// filmed yet, a YouTube demo from another creator (private page only).

const own = (program: "hips" | "shoulders", slug: string) =>
  `https://lipemoves.com/programs/${program}/coach/${slug}.mp4`

export type ChallengeMove = {
  name: string
  clip?: string // Felipe's own video
  youtube?: string // YouTube id, only when he has no video yet
  sides?: boolean // true: first side, switch, second side
  seconds: number // per side when sides is true
  setup: string
  say: string[]
}

export type ChallengeDay = {
  day: number
  area: string
  intro: string
  outro: string
  moves: ChallengeMove[]
}

export const INTRO_SECONDS = 20
export const OUTRO_SECONDS = 20
export const SWITCH_SECONDS = 10
export const NEXT_SECONDS = 10

const M = {
  couch: {
    name: "Couch Stretch",
    clip: own("hips", "couch-stretch"),
    sides: true,
    seconds: 60,
    setup: "Back knee at the wall or sofa, shin up it. Front foot flat.",
    say: ["Squeeze the glute of the back leg.", "Ribs down, stay tall.", "Too much? Hands on the front knee and lean forward."],
  },
  hipFlexorLunge: {
    name: "Hip Flexor Lunge",
    clip: own("hips", "hip-flexor-lunge"),
    sides: true,
    seconds: 60,
    setup: "Low lunge, back knee down.",
    say: ["Tuck your pelvis under first.", "Then shift forward slowly.", "Reach the arm of the back leg up."],
  },
  ninetyNinety: {
    name: "90/90 Switches",
    clip: own("hips", "90-90-switch"),
    seconds: 120,
    setup: "Sit, knees bent, feet wider than your hips.",
    say: ["Drop both knees to one side, then the other.", "Chest tall. Hands behind you if you need them.", "Slow. Feel the hip turn."],
  },
  lungePulse: {
    name: "Lunge Pulses",
    clip: own("hips", "lunge-pulse"),
    sides: true,
    seconds: 60,
    setup: "Deep lunge, hands on the floor or the front knee.",
    say: ["Small pulses forward and back.", "Breathe out on every pulse.", "Back leg long."],
  },
  flatBack: {
    name: "Flat-Back Hamstring Stretch",
    clip: own("hips", "flat-back-hamstring-stretch"),
    seconds: 120,
    setup: "Stand, feet hip-width, soft knees.",
    say: ["Long back. Hinge from the hips.", "Tilt the hips forward, don't round the back.", "Hands slide down the legs only as far as the back stays flat."],
  },
  hamstringLunge: {
    name: "Hamstring Lunge",
    clip: own("hips", "hamstring-lunge"),
    sides: true,
    seconds: 60,
    setup: "From a low lunge, sit back. Front leg straight, toes up.",
    say: ["Long back, fold over the front leg.", "Hips stay square.", "Breathe, and go a little deeper each breath out."],
  },
  rdl: {
    name: "Single-Leg RDL",
    clip: own("hips", "single-leg-rdl"),
    sides: true,
    seconds: 60,
    setup: "Stand on one leg, knee soft.",
    say: ["Hinge, back leg long behind you.", "Hips square to the floor.", "Slow down, slow up."],
  },
  hamstringKick: {
    name: "Hamstring Kicks",
    clip: own("hips", "hamstring-kick"),
    sides: true,
    seconds: 60,
    setup: "Stand tall, one arm straight out in front.",
    say: ["Kick a straight leg up to your hand.", "Control it on the way down.", "Stay tall, no rounding."],
  },
  thread: {
    name: "Thread the Needle",
    clip: own("shoulders", "thread-the-needle"),
    sides: true,
    seconds: 60,
    setup: "On hands and knees.",
    say: ["Slide one arm under the other, shoulder down to the floor.", "Breathe into the upper back.", "Then open that arm up to the ceiling and back."],
  },
  puppy: {
    name: "Puppy Pose",
    clip: own("shoulders", "puppy-pose"),
    seconds: 120,
    setup: "Hands and knees, then walk your hands forward.",
    say: ["Hips stay over the knees.", "Chest melts down to the floor.", "Arms long, breathe into the chest."],
  },
  sideBend: {
    name: "Standing Side Bend",
    youtube: "gTEBlnqcJ2c",
    sides: true,
    seconds: 60,
    setup: "Stand, feet hip-width, arms overhead.",
    say: ["Grow tall first, then bend to the side.", "Hips stay still, no leaning forward.", "Feel the whole side open, breathe into the ribs."],
  },
  backbend: {
    name: "Gentle Standing Backbend",
    youtube: "MBXoi1-W-U8",
    seconds: 120,
    setup: "Stand, feet hip-width, hands on your lower back.",
    say: ["Lift the chest up first, then back.", "Squeeze the glutes, keep the neck long.", "Small and slow. Come up, breathe, go again."],
  },
  kneeToWall: {
    name: "Knee to Wall Rocks",
    youtube: "CRgmHELYh3A",
    sides: true,
    seconds: 60,
    setup: "Half kneel facing a wall, hands on it. Front foot a hand away from the wall.",
    say: ["Push the front knee to the wall, pause, rock back.", "The heel stays down.", "Knee goes over the middle toes."],
  },
  calf: {
    name: "Wall Calf Stretch",
    youtube: "y01ri_43G50",
    sides: true,
    seconds: 60,
    setup: "Hands on the wall, one leg straight back, heel down.",
    say: ["Lean your hips to the wall.", "Back heel stays down.", "Then bend the back knee a little to feel the lower calf."],
  },
  tibialis: {
    name: "Tibialis Raises",
    youtube: "nQKgHwi8W9E",
    seconds: 120,
    setup: "Back on the wall, feet one step out, legs straight.",
    say: ["Lift your toes as high as you can.", "Pause at the top, lower slowly.", "Heels stay down. It should burn a little."],
  },
  ankleRocks: {
    name: "Deep Squat Ankle Rocks",
    youtube: "SyMoiFBPiGY",
    seconds: 120,
    setup: "Sit in your deepest squat. Hold something if you need to.",
    say: ["Rock your weight to one knee, then the other.", "Heels down as much as you can.", "Chest up, breathe."],
  },
  armCircles: {
    name: "Arm Circles",
    clip: own("shoulders", "arm-circles"),
    seconds: 90,
    setup: "Stand tall, arms out to the sides.",
    say: ["Small circles first, then bigger.", "Change direction halfway.", "Shoulders down, away from the ears."],
  },
  wallChest: {
    name: "Wall Chest Stretch",
    clip: own("shoulders", "wall-chest-stretch"),
    sides: true,
    seconds: 60,
    setup: "Forearm on the wall, elbow at shoulder height.",
    say: ["Turn your chest away from the wall.", "Shoulder stays down.", "Breathe into the front of the shoulder."],
  },
  scapPushUps: {
    name: "Scapular Push-ups",
    clip: own("shoulders", "scapular-push-ups"),
    seconds: 90,
    setup: "Plank on your hands, or on your knees. Arms straight.",
    say: ["Let the chest sink between the shoulder blades.", "Then push the floor away.", "Arms stay straight the whole time."],
  },
  proneY: {
    name: "Prone Y Raise",
    clip: own("shoulders", "prone-y-raise"),
    seconds: 90,
    setup: "Lie on your belly, arms in a Y, thumbs up.",
    say: ["Lift the arms, pause, lower slowly.", "Squeeze between the shoulder blades.", "Forehead down, neck long."],
  },
  elevatedPuppy: {
    name: "Elevated Puppy Pose",
    clip: own("shoulders", "elevated-puppy-pose"),
    seconds: 120,
    setup: "Kneel in front of a chair or sofa, elbows on it, hands together.",
    say: ["Sink the chest down.", "Hips over the knees.", "Breathe into the armpits."],
  },
  liftOffs: {
    name: "Hip Flexor Lift-offs",
    youtube: "iP0ajky5XX4",
    sides: true,
    seconds: 60,
    setup: "Sit tall, legs straight. Hands on the floor beside your hips.",
    say: ["Lift one straight leg off the floor, pause, lower.", "Stay tall, don't lean back.", "Small lift is fine. It's strength, not height."],
  },
  ninetyNinetyExt: {
    name: "90/90 Extension",
    clip: own("hips", "90-90-extension"),
    sides: true,
    seconds: 60,
    setup: "Sit in 90/90.",
    say: ["Lift the back knee and foot off the floor.", "Turn the leg back as far as you control it.", "Slow, then switch."],
  },
  cossack: {
    name: "Cossack Switches",
    clip: own("hips", "cossack-switch"),
    seconds: 120,
    setup: "Wide stance, toes slightly out.",
    say: ["Sit into one leg, the other leg straight, toes up.", "Move side to side slowly.", "Heel of the bent leg stays down."],
  },
  activeSplit: {
    name: "Active Split Holds",
    youtube: "VL2r0YBsJ3A",
    sides: true,
    seconds: 60,
    setup: "Half split or front split, hands on blocks or books.",
    say: ["Press the legs into the floor, lift a little off the hands.", "Hold 10 seconds, rest, again.", "Own the range you have."],
  },
} satisfies Record<string, ChallengeMove>

const short = (m: ChallengeMove, seconds: number): ChallengeMove => ({ ...m, seconds })

export const CHALLENGE_DAYS: ChallengeDay[] = [
  {
    day: 1,
    area: "Hips",
    intro: "Day 1 of 7: hips. 10 minutes, no equipment. Follow me.",
    outro: "That's day 1. Tomorrow: hamstrings. See you then.",
    moves: [M.couch, M.hipFlexorLunge, M.ninetyNinety, M.lungePulse],
  },
  {
    day: 2,
    area: "Hamstrings",
    intro: "Day 2 of 7: hamstrings. 10 minutes. Let's go.",
    outro: "Day 2 done. Tomorrow: your spine.",
    moves: [M.flatBack, M.hamstringLunge, M.rdl, M.hamstringKick],
  },
  {
    day: 3,
    area: "Spine",
    intro: "Day 3 of 7: spine. Rotation first, then extension.",
    outro: "Day 3 done. Tomorrow: ankles and calves.",
    moves: [M.thread, M.puppy, M.sideBend, M.backbend],
  },
  {
    day: 4,
    area: "Ankles and calves",
    intro: "Day 4 of 7: ankles and calves. You'll need a wall.",
    outro: "Day 4 done. Tomorrow: shoulders.",
    moves: [M.kneeToWall, M.calf, M.tibialis, M.ankleRocks],
  },
  {
    day: 5,
    area: "Shoulders",
    intro: "Day 5 of 7: shoulders. A wall and a chair or sofa.",
    outro: "Day 5 done. Tomorrow: strength at the end of your range.",
    moves: [M.armCircles, M.wallChest, M.scapPushUps, M.proneY, M.elevatedPuppy],
  },
  {
    day: 6,
    area: "End-range strength",
    intro: "Day 6 of 7: strength at the end of your range. This is how you keep it.",
    outro: "Day 6 done. Tomorrow: the full flow, then the retest.",
    moves: [M.liftOffs, M.ninetyNinetyExt, M.cossack, M.activeSplit],
  },
  {
    day: 7,
    area: "Full flow, then the retest",
    intro: "Day 7 of 7. One flow with the best of the week, then we test again.",
    outro: "Compare with day 1. That's the challenge. Well done.",
    moves: [
      short(M.couch, 30),
      short(M.flatBack, 60),
      short(M.thread, 30),
      short(M.ankleRocks, 60),
      short(M.activeSplit, 30),
      {
        name: "Retest: Front Split",
        sides: true,
        seconds: 30,
        setup: "Same spot and camera angle as day 1.",
        say: ["Go as deep as you can, no forcing.", "Look at where your hips are now."],
      },
      {
        name: "Retest: Toe Touch",
        seconds: 30,
        setup: "Stand, legs straight, fold down.",
        say: ["Where do your hands get to today?", "Compare with day 1."],
      },
      {
        name: "Retest: Deep Squat",
        seconds: 30,
        setup: "Feet hip-width, sit all the way down.",
        say: ["Heels down? Chest up?", "Compare with day 1."],
      },
    ],
  },
]

// The class as a list of timed segments, played in order by the page.
export type Segment = {
  kind: "intro" | "move" | "switch" | "next" | "outro"
  seconds: number
  title: string
  side?: 1 | 2
  move?: ChallengeMove
  moveIndex?: number // 0-based, for "2 of 4"
}

export function segmentsFor(d: ChallengeDay): Segment[] {
  const out: Segment[] = [{ kind: "intro", seconds: INTRO_SECONDS, title: "Intro", move: d.moves[0], moveIndex: 0 }]
  d.moves.forEach((m, i) => {
    if (i > 0) out.push({ kind: "next", seconds: NEXT_SECONDS, title: `Next: ${m.name}`, move: m, moveIndex: i })
    if (m.sides) {
      out.push({ kind: "move", seconds: m.seconds, title: m.name, side: 1, move: m, moveIndex: i })
      out.push({ kind: "switch", seconds: SWITCH_SECONDS, title: "Switch sides", move: m, moveIndex: i })
      out.push({ kind: "move", seconds: m.seconds, title: m.name, side: 2, move: m, moveIndex: i })
    } else {
      out.push({ kind: "move", seconds: m.seconds, title: m.name, move: m, moveIndex: i })
    }
  })
  out.push({ kind: "outro", seconds: OUTRO_SECONDS, title: "Outro" })
  return out
}

export const totalSeconds = (d: ChallengeDay) => segmentsFor(d).reduce((t, s) => t + s.seconds, 0)
