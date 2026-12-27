import { FRAMING as F } from "./art-direction.mjs";

/**
 * Every image the site needs, with the dish described as it is actually served.
 *
 * Accuracy matters more than appetite here: the descriptions were written
 * against data/tandoori-menu.json so a photograph never shows a dish the
 * kitchen does not make, or shows it wrong. (The site it replaced had chicken
 * tikka skewers filed under "tandoori chicken".)
 *
 * `framing` is rotated deliberately so the set reads as a shoot rather than a
 * batch — see art-direction.mjs.
 *
 * Soft drinks and beer are intentionally absent: they are sold in the plaza
 * store, and inventing a photograph of a specific selection would misrepresent
 * what is actually on the shelf.
 */
export const IMAGES = [
  // ── Heroes ────────────────────────────────────────────────────────────
  {
    file: "hero/hero-desktop",
    aspect: "16:9",
    framing: F.wide,
    subject:
      "an overhead spread of North Indian food laid across a long dark walnut table: a plain unmarked copper karahi of butter chicken with smooth bare handles, a platter of charred tandoori chicken quarters, an open pot of chicken biryani with whole spices visible in the rice, torn garlic naan, small plain bowls of raita and green chutney, a scatter of fresh coriander, every piece of cookware completely smooth and unbranded with no markings cast into the metal",
  },
  {
    file: "hero/hero-mobile",
    aspect: "3:4",
    framing:
      "vertical composition, shot from a 45 degree angle, a copper bowl of butter chicken in the foreground sharp and filling the lower half, torn naan and a plate of tandoori chicken receding out of focus above it, dark table and deep shadow filling the top of the frame",
    subject:
      "North Indian food on a dark steel table: butter chicken in hammered copper, blistered garlic naan torn open, charred tandoori chicken behind",
  },

  // ── Appetizers ────────────────────────────────────────────────────────
  { file: "dishes/samosa", aspect: "1:1", framing: F.threeQuarter,
    subject: "two deep-fried Punjabi samosas with a deep golden-brown blistered crust, visibly crisp and bubbled from the oil, one broken open to show the spiced potato and pea filling steaming inside, a small dish of dark tamarind chutney beside them" },
  { file: "dishes/samosa-chaat", aspect: "1:1", framing: F.overhead,
    subject: "samosa chaat: a crushed samosa under spoonfuls of chickpea curry, whisked yogurt, green coriander chutney and dark tamarind chutney, finished with a tangle of crisp yellow sev and raw onion" },
  { file: "dishes/veg-pakora", aspect: "1:1", framing: F.threeQuarter,
    subject: "a dry pile of deep-fried onion bhaji pakora, irregular craggy clusters of golden-brown fried batter with crisp onion strands sticking out at angles, no sauce or gravy anywhere, served loose on a plate with a small pot of green chutney beside" },
  { file: "dishes/paneer-pakora", aspect: "1:1", framing: F.threeQuarter,
    subject: "five squares of paneer in golden chickpea-flour batter, one bitten through to show the soft white cheese, green chutney alongside" },
  { file: "dishes/fish-pakora", aspect: "1:1", framing: F.threeQuarter,
    subject: "Amritsari fish pakora, dry deep-fried chunks of battered white fish, thick craggy golden-orange crust, crisp and completely dry with no sauce or gravy, piled on a plate with a lemon wedge and raw onion rings" },
  { file: "dishes/tandoori-wings", aspect: "1:1", framing: F.low,
    subject: "six chicken wings deeply stained brick red from a yogurt and tandoori marinade, blackened blistered patches on the skin from the clay oven, sitting on sliced raw onion with a lemon wedge" },
  { file: "dishes/chicken-tikka", aspect: "1:1", framing: F.threeQuarter,
    subject: "boneless cubes of chicken tikka laid out on a plate, each cube clearly separate, bright reddish-orange from the yogurt marinade with blackened char on the corners, raw white onion rings and a lemon wedge beside them, dry with no sauce" },
  { file: "dishes/tandoori-chicken", aspect: "1:1", framing: F.threeQuarter,
    subject: "four pieces of bone-in tandoori chicken, leg and thigh quarters, skin off, flesh stained deep red with blackened charred edges and the bone showing, raw onion rings and lemon" },
  { file: "dishes/tandoori-chicken-8", aspect: "1:1", framing: F.overhead,
    subject: "a large platter of eight pieces of bone-in tandoori chicken, deep red with heavy char, piled generously with sliced onion and lemon wedges, clearly a shareable family-size order" },

  // ── Combos & deals ────────────────────────────────────────────────────
  { file: "dishes/tea-samosa", aspect: "1:1", framing: F.threeQuarter,
    subject: "a glass cup of milky Punjabi masala chai beside a single samosa on a small black plate, filling the frame edge to edge with the dark wood table behind, no white background or border anywhere" },
  { file: "dishes/tea-pakora", aspect: "1:1", framing: F.threeQuarter,
    subject: "a glass cup of milky masala chai beside a small plate of golden onion pakoras with green chutney" },
  { file: "dishes/poori-cholle", aspect: "1:1", framing: F.threeQuarter,
    subject: "two puffed golden deep-fried poori breads beside a bowl of dark spiced chickpea chole curry, with sliced raw onion and a wedge of pickle" },
  { file: "dishes/veg-combo", aspect: "1:1", framing: F.overhead,
    subject: "a vegetarian combo plate from above: steamed basmati rice, two small bowls of curry — yellow-brown chana masala and creamy orange shahi paneer — a samosa, and a folded naan" },
  { file: "dishes/nonveg-combo", aspect: "1:1", framing: F.overhead,
    subject: "a non-vegetarian combo plate from above: steamed basmati rice, two small bowls of curry — orange butter chicken and dark karahi chicken — a samosa, and a folded naan" },

  // ── Veg entrées ───────────────────────────────────────────────────────
  { file: "dishes/chana-masala", aspect: "1:1", framing: F.threeQuarter,
    subject: "chana masala, whole chickpeas in a dark reddish-brown onion and tomato gravy, slivered ginger and coriander on top, in a charcoal stoneware bowl" },
  { file: "dishes/dal-makhani", aspect: "1:1", framing: F.threeQuarter,
    subject: "daal makhni, slow-cooked whole black urad lentils in a thick dark glossy buttery gravy, a swirl of cream half stirred in, in a copper bowl" },
  { file: "dishes/baingan-bharta", aspect: "1:1", framing: F.threeQuarter,
    subject: "baingan bharta, coarsely mashed fire-roasted aubergine cooked down with tomato and onion into a dark smoky olive-brown mash, flecked with green coriander and peas" },
  { file: "dishes/saag", aspect: "1:1", framing: F.threeQuarter,
    subject: "Punjabi sarson ka saag, dark coarse-textured stewed mustard greens and spinach, deep forest green, a pat of butter melting on the surface" },
  { file: "dishes/saag-paneer", aspect: "1:1", framing: F.threeQuarter,
    subject: "saag paneer, cubes of white paneer sitting in coarse dark green stewed mustard greens and spinach, a drizzle of cream across the top" },
  { file: "dishes/shahi-paneer", aspect: "1:1", framing: F.threeQuarter,
    subject: "shahi paneer, soft white paneer cubes in a smooth pale orange cashew and tomato cream gravy, slivered almonds and coriander on top" },
  { file: "dishes/palak-paneer", aspect: "1:1", framing: F.threeQuarter,
    subject: "palak paneer, paneer cubes in a smooth bright-to-dark green pureed spinach sauce, noticeably smoother and greener than saag, cream swirled on top" },
  { file: "dishes/paneer-tikka-masala", aspect: "1:1", framing: F.threeQuarter,
    subject: "paneer tikka masala, char-grilled paneer cubes with blackened edges in a thick reddish-orange onion and tomato gravy with strips of capsicum" },

  // ── Non-veg entrées ───────────────────────────────────────────────────
  { file: "dishes/butter-chicken", aspect: "1:1", framing: F.threeQuarter,
    subject: "butter chicken, boneless chicken pieces in a glossy pale orange tomato and cream gravy with visible butter pooling at the edge, a swirl of cream and a few coriander leaves, in a hammered copper bowl" },
  { file: "dishes/chicken-tikka-masala", aspect: "1:1", framing: F.threeQuarter,
    subject: "chicken tikka masala, charred grilled chicken pieces in a deeper red-brown spiced tomato cream gravy, visibly smokier and darker than butter chicken, coriander on top" },
  { file: "dishes/karahi-chicken", aspect: "1:1", framing: F.low,
    subject: "karahi chicken served in a small black iron karahi, bone-in chicken with chunks of green capsicum, tomato and onion in a thick clinging dark masala with almost no sauce, slivered ginger on top" },
  { file: "dishes/chicken-korma", aspect: "1:1", framing: F.threeQuarter,
    subject: "chicken korma, chicken in a pale ivory-yellow cashew and cream sauce, mild and smooth with no red chilli colour, flaked almonds scattered on top" },
  { file: "dishes/saag-chicken", aspect: "1:1", framing: F.threeQuarter,
    subject: "a close-up of one black ceramic bowl filled to the rim with saag chicken: a thick coarse dark green mash of stewed spinach and mustard greens with three large pieces of dark golden-brown roasted bone-in chicken half sunk into it, finished with a single swirl of cream and a few slivers of fresh ginger, the bowl filling almost the entire frame with only bare dark wood visible at the corners" },
  { file: "dishes/goat-curry", aspect: "1:1", framing: F.threeQuarter,
    subject: "Punjabi goat curry, bone-in mutton pieces with the bone clearly showing in a thin dark reddish-brown oily spiced gravy, coriander scattered over" },
  { file: "dishes/chicken-biryani", aspect: "1:1", framing: F.overhead,
    subject: "chicken biryani, long-grain basmati rice in patches of white saffron-yellow and brown, pieces of bone-in chicken half buried in it, whole cloves cardamom and bay leaf visible, fried onion on top" },
  { file: "dishes/goat-biryani", aspect: "1:1", framing: F.overhead,
    subject: "goat biryani, layered basmati rice mottled white and saffron-orange with chunks of bone-in goat meat, whole spices and crisp fried onion scattered across the top" },

  // ── Bowls & wraps ─────────────────────────────────────────────────────
  { file: "dishes/veg-bowl", aspect: "1:1", framing: F.overhead,
    subject: "a takeaway bowl divided half and half: steamed basmati rice on one side, chana masala curry on the other, coriander across the top" },
  { file: "dishes/chicken-bowl", aspect: "1:1", framing: F.overhead,
    subject: "a takeaway bowl divided half and half: steamed basmati rice on one side, orange butter chicken on the other, coriander across the top" },
  { file: "dishes/wrap-chicken", aspect: "1:1", framing: F.threeQuarter,
    subject: "a chicken wrap rolled in soft tandoor bread, cut on the diagonal and standing cut-face to camera showing spiced chicken, raw onion, shredded lettuce and green mint chutney inside, wrapped half in paper" },
  { file: "dishes/paneer-wrap", aspect: "1:1", framing: F.threeQuarter,
    subject: "a paneer wrap rolled in soft tandoor bread, cut on the diagonal showing grilled paneer cubes, onion, green capsicum and mint chutney inside, wrapped half in paper" },

  // ── Breads & sides ────────────────────────────────────────────────────
  { file: "dishes/tava-roti", aspect: "1:1", framing: F.overhead,
    subject: "two thin round whole wheat tava rotis stacked slightly offset, soft and pliable with light brown scorch spots from a flat griddle, no oil sheen" },
  { file: "dishes/tandoori-roti", aspect: "1:1", framing: F.overhead,
    subject: "two thick whole wheat tandoori rotis, noticeably coarser and darker than griddle roti, with dark blistered bubbles from the clay oven wall" },
  { file: "dishes/naan", aspect: "1:1", framing: F.overhead,
    subject: "a single plain naan, hand-stretched into a long irregular teardrop shape roughly twice as long as it is wide, never a round disc, pale and puffed with large dark blistered bubbles, one end torn open" },
  { file: "dishes/butter-naan", aspect: "1:1", framing: F.overhead,
    subject: "a single naan, hand-stretched into a long irregular teardrop shape roughly twice as long as it is wide, never a round disc, glistening with melted butter brushed across the blistered surface and pooling in the dimples" },
  { file: "dishes/garlic-naan", aspect: "1:1", framing: F.threeQuarter,
    subject: "a garlic naan, hand-stretched into a long irregular teardrop shape roughly twice as long as it is wide, never a round disc, soft and puffed with dark charred blisters, scattered with finely minced golden-brown fried garlic that has caught colour in the butter — clearly garlic, never white crumbled cheese — and chopped coriander, one end torn" },
  { file: "dishes/paratha", aspect: "1:1", framing: F.threeQuarter,
    subject: "a stuffed whole wheat paratha, thick and layered with a crisp griddled surface, torn open to show the spiced potato filling, a knob of butter on top" },
  { file: "dishes/rice", aspect: "1:1", framing: F.overhead,
    subject: "a black ceramic bowl heaped with plain steamed long-grain basmati rice, separate fluffy grains, the bowl filling most of the frame and close to the camera, barely any linen visible" },
  { file: "dishes/mint-chutney", aspect: "1:1", framing: F.overhead,
    subject: "a small steel pot of smooth bright green mint chutney, a thick blended sauce with the texture of pesto, glossy and spoonable, definitely not whole peas or loose leaves, a spoon trailing it" },
  { file: "dishes/tamarind-chutney", aspect: "1:1", framing: F.overhead,
    subject: "a small steel pot of dark glossy brown tamarind chutney, thick and syrupy, a spoon resting in it" },
  { file: "dishes/raita", aspect: "1:1", framing: F.overhead,
    subject: "a bowl of cucumber raita, thick whisked white yogurt with diced cucumber through it, dusted with roasted cumin powder" },

  // ── Desserts & drinks ─────────────────────────────────────────────────
  { file: "dishes/gulab-jamun", aspect: "1:1", framing: F.threeQuarter,
    subject: "two dark brown gulab jamun dumplings sitting in a shallow pool of amber rose-cardamom syrup in a small bowl, syrup glossy on their surface" },
  { file: "dishes/chai", aspect: "1:1", framing: F.low,
    subject: "a glass cup of Punjabi masala chai, opaque milky tan colour, a faint skin on the surface, held in a plain glass tumbler on the dark table" },
  { file: "dishes/lassi", aspect: "1:1", framing: F.low,
    subject: "a tall glass of plain sweet lassi, thick opaque white churned yogurt with a little froth on top, condensation on the glass" },
  { file: "dishes/mango-lassi", aspect: "1:1", framing: F.low,
    subject: "a short wide tumbler of mango lassi, a thick opaque pale yellow yogurt drink with the matte density of a milkshake rather than the translucence of juice, a dusting of ground pistachio on the foam, condensation on the cold glass" },
];

/**
 * Generated masters land here, not in public/. They are full-resolution and
 * far too heavy to serve (around 1.3MB each); scripts/build-images.mjs derives
 * the web copies. Keeping the masters in the repo means they are also a
 * reusable asset library — printed menus, signage, social — rather than
 * something that only exists at web resolution.
 */
export const OUT_DIR = "brand-assets/photography";
