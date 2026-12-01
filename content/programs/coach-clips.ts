// Felipe's own filmed demo for each exercise, shown next to the mannequin
// "muscle map" clip (hips-clips.ts / program-clips.ts). Keyed by program slug,
// then by exercise slug (exerciseSlug in ./hips-clips).
//
// Files go to public/programs/<program>/coach/<exercise-slug>.mp4. Add a line
// when a video is ready, e.g.
//   hips: { "pigeon-stretch": "/programs/hips/coach/pigeon-stretch.mp4" },
export const COACH_CLIPS: Record<string, Record<string, string>> = {
  hips: {
    "lunge-pulse": "/programs/hips/coach/lunge-pulse.mp4",
    "single-leg-rdl": "/programs/hips/coach/single-leg-rdl.mp4",
    "pigeon-stretch": "/programs/hips/coach/pigeon-stretch.mp4",
    "butterfly-stretch": "/programs/hips/coach/butterfly-stretch.mp4",
    "standing-pancake-good-morning": "/programs/hips/coach/standing-pancake-good-morning.mp4",
    "hip-flexor-lunge": "/programs/hips/coach/hip-flexor-lunge.mp4",
    "90-90-switch": "/programs/hips/coach/90-90-switch.mp4",
    "hamstring-lunge": "/programs/hips/coach/hamstring-lunge.mp4",
    "hamstring-kick": "/programs/hips/coach/hamstring-kick.mp4",
    "frog-rock": "/programs/hips/coach/frog-rock.mp4",
    "90-90-extension": "/programs/hips/coach/90-90-extension.mp4",
    "cossack-switch": "/programs/hips/coach/cossack-switch.mp4",
    "deep-split-squat": "/programs/hips/coach/deep-split-squat.mp4",
    "pigeon-good-morning": "/programs/hips/coach/pigeon-good-morning.mp4",
    "couch-stretch": "/programs/hips/coach/couch-stretch.mp4",
    "crossbody-leg-swings": "/programs/hips/coach/crossbody-leg-swings.mp4",
    "donkey-kicks": "/programs/hips/coach/donkey-kicks.mp4",
    "figure-four-stretch": "/programs/hips/coach/figure-four-stretch.mp4",
    "flat-back-hamstring-stretch": "/programs/hips/coach/flat-back-hamstring-stretch.mp4",
    "lunge-quad-stretch": "/programs/hips/coach/lunge-quad-stretch.mp4",
    "90-90-iso": "/programs/hips/coach/90-90-iso.mp4",
    "elevated-pigeon": "/programs/hips/coach/elevated-pigeon.mp4",
    "seated-pancake-reach": "/programs/hips/coach/seated-pancake-reach.mp4",
    // same filmed demo as Seated Pancake Reach until a separate one is shot
    "pancake-stretch": "/programs/hips/coach/seated-pancake-reach.mp4",
    "standing-pancake": "/programs/hips/coach/standing-pancake.mp4",
    "wall-deep-squat": "/programs/hips/coach/wall-deep-squat.mp4",
  },
  shoulders: {},
  wrists: {},
  core: {},
  back: {},
  legs: {},
  knees: {},
  ankles: {},
}
