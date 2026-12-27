/**
 * ───────────────────────────────────────────────────────────────────────────
 *  TANDOORI NIGHTS — PHOTOGRAPHY STYLE GUIDE
 * ───────────────────────────────────────────────────────────────────────────
 *
 * The premise every prompt has to sell: one photographer, one food stylist,
 * one creative director, one styled set, one afternoon. Somebody seeing the
 * whole collection should read it as a commissioned restaurant shoot, not as
 * fifty images that happen to be of Indian food.
 *
 * So the set is defined ONCE here and never varied per dish. Only the food and
 * the camera position change. The constants below are the call sheet.
 *
 * Two rules do most of the heavy lifting:
 *
 *  1. CAMERA LANGUAGE, NOT ADJECTIVES. "100mm macro at f/4, single window
 *     left" steers toward photography. "beautiful, stunning, delicious" steers
 *     toward the over-polished 3D-render look that reads as AI instantly.
 *
 *  2. NAME THE IMPERFECTIONS. Real food photography has a smear on the rim, an
 *     uneven char, a crumb on the wood. Asking for them explicitly is the
 *     single most effective lever against the plastic look.
 *
 * An earlier version of this file specified cold "weathered steel", which read
 * industrial rather than hospitable and drifted between slate, marble and wood
 * across the set. The environment below is deliberately warmer, more specific,
 * and tied to one material so it holds across fifty generations.
 */

/** THE SET — identical in every frame. */
const ENVIRONMENT = [
  "shot on an aged dark walnut table with visible open wood grain and a soft satin finish, warm brown-black, faintly scuffed from use",
  "a corner of rumpled oatmeal linen enters from one edge of the frame and occupies no more than a quarter of it, never dominating the composition",
  "food served in matte black-glazed ceramic bowls with a thick uneven hand-thrown rim, alongside small hammered brass katori bowls",
  "a few whole spices rest on the wood nearby — green cardamom pods, a cinnamon stick, two dried red chillies — placed sparingly, never scattered as decoration",
  "deep warm brown-black background falling into shadow, no visible wall, no background objects",
].join(", ");

/** THE LIGHT — identical in every frame. */
const LIGHT = [
  "lit by a single large softbox from camera left at roughly 45 degrees, standing in for a north-facing window",
  "warm daylight around 4200K, soft-edged shadows falling to camera right, shadows deep but still holding detail",
  "no fill card, no flash, no rim light, no backlight",
].join(", ");

/** THE CAMERA — identical in every frame. */
const CAMERA = [
  "shot on a medium format camera with a 100mm macro lens at f/4",
  "shallow depth of field, focus landing on the near edge of the food, the far side falling soft",
].join(", ");

/** THE GRADE — identical in every frame. */
const GRADE = [
  "warm highlights against slightly cooler shadows, restrained natural saturation, gentle film contrast",
  "fine 35mm grain, no HDR, no clarity slider, no digital sharpening halos",
].join(", ");

/** Appended to every prompt. Keeps the set honest and free of tells. */
export const CONSTRAINTS = [
  "absolutely no text, no lettering, no logos, no watermarks anywhere in frame",
  "no brand names, no engraved or embossed lettering stamped into any pan, bowl, handle or utensil",
  "one dish is the clear subject of the frame — no second portion of the same dish competing with it",
  "no knives, forks, spoons left lying about, no chopping boards, no kitchen tools, no spilled flour or scattered powder",
  "no people, no hands, no faces",
  "no artificial steam, no glycerin sheen, no styling gloss, no wet-look varnish",
  "slightly imperfect and genuinely edible: a smear of sauce near the rim, an uneven edge, a crumb or a stray coriander leaf on the wood",
  "photographed as it is actually served over a counter, not sculpted for a magazine cover",
  "a single standalone photograph, never a collage, grid or diptych",
].join(", ");

/** The full fixed direction, in shooting order. */
export const STYLE = [ENVIRONMENT, LIGHT, CAMERA, GRADE].join(". ");

/**
 * Builds the final prompt. `subject` describes only the food and its vessel;
 * everything else is already fixed above.
 */
export function prompt(subject, framing) {
  return `${subject}. ${framing}. ${STYLE}. ${CONSTRAINTS}.`;
}

/**
 * Camera positions, rotated across the collection. Consistency is not the same
 * as uniformity — this is the photographer moving around one styled set over
 * the course of the day, not fifty copies of one setup.
 */
export const FRAMING = {
  threeQuarter:
    "shot from a 45 degree angle at table height, the dish filling roughly two thirds of the frame, wood grain receding out of focus behind",
  overhead:
    "shot straight down from directly overhead, the dish centred, generous dark wood negative space around it",
  low: "shot from a low angle just above the tabletop, close in, the background dropping away into shadow",
  macro:
    "a tight close-up on the texture of the food, filling most of the frame, edges falling soft",
  wide: "a wider editorial still life, the dish placed off-centre with dark empty table around it",
};
