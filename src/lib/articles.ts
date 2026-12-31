import { ARTICLES_NEW_YEAR } from "./articles-new-year";
import { ARTICLES_REFERENCE } from "./articles-reference";
import type { Article, ArticleCategory, ArticleSection } from "./article-types";
import { ARTICLES_EXTRA } from "./articles-extra.ts";
import { ARTICLES_SEARCH } from "./articles-search.ts";
import { ARTICLES_MORE } from "./articles-more";

export type { Article, ArticleCategory, ArticleSection };

const CORE_ARTICLES: Article[] = [
  {
    slug: "five-elements-cycles",
    title: "The Five Elements and How They Cycle",
    category: "Basics",
    cn: "五行",
    excerpt:
      "Wood feeds Fire, Fire makes Earth, Earth yields Metal, Metal holds Water, Water grows Wood — and each element also controls another.",
    points: [
      "Productive cycle for growth, controlling cycle for remedies",
      "Match element to shape, colour and material",
      "Never fight an element head-on — weaken it with its controller",
    ],
    promise:
      "Learn the productive and controlling cycles of Wu Xing and how to apply them as real placement decisions.",
    intro:
      "Wu Xing — the five phases — is the grammar of every Feng Shui decision you will ever make. Once you can name the element of a room, a star or a day pillar, the correct remedy stops being a guess and becomes arithmetic.",
    sections: [
      {
        heading: "The productive cycle (生)",
        paragraphs: [
          "The productive or generating cycle describes how each phase feeds the next. Wood burns to feed Fire; Fire leaves ash that becomes Earth; Earth condenses into Metal ore; Metal surfaces gather Water; Water nourishes Wood. It is a loop with no start and no end.",
          "Use this cycle whenever you want more of something. If a sector's energy is beneficial but weak, add its mother element rather than more of the element itself — a sluggish Fire sector responds better to Wood (plants, tall columns, green) than to yet another red cushion.",
        ],
        list: [
          "Wood → Fire → Earth → Metal → Water → Wood",
          "Strengthen a weak-but-good sector by adding its producing element",
          "Adding the same element again often tips into excess",
        ],
      },
      {
        heading: "The controlling cycle (剋)",
        paragraphs: [
          "The controlling cycle is the correction mechanism: Wood parts Earth, Earth dams Water, Water quenches Fire, Fire melts Metal, Metal cuts Wood. This is the cycle you reach for when an energy is genuinely harmful.",
          "Control is blunt, though. A strong element that is attacked directly can rebound — classical texts call this the insulting cycle. In practice, prefer the gentler option: drain the offending element by feeding what it produces. The #5 Earth misfortune star, for example, is traditionally handled with Metal because Earth produces Metal and is exhausted doing so, not with Wood, which would attack it head-on.",
        ],
        list: [
          "Wood → Earth → Water → Fire → Metal → Wood",
          "Drain before you attack: exhaustion is safer than confrontation",
          "Reserve direct control for short, decisive corrections",
        ],
      },
      {
        heading: "Giving each element a physical form",
        paragraphs: [
          "An element is not only a colour. It is a shape, a material, a texture and a sound, and the more of those channels you use, the stronger the cure without the room looking like a theme park.",
        ],
        list: [
          "Wood — columnar shapes, green and teal, timber, live plants, tall shelving",
          "Fire — triangles and points, red and deep orange, candles, lamps, animal fibres",
          "Earth — flat squares, ochre and sand tones, ceramics, stone, terracotta",
          "Metal — circles and arcs, white, grey and gold, brass, steel, chimes",
          "Water — irregular waves, black and deep blue, glass, mirrors, actual water",
        ],
      },
      {
        heading: "Reading the day before you act",
        paragraphs: [
          "Every day in the almanac carries a stem-branch pillar with its own element. A Yang Metal day sharpens decisions and favours cutting, finishing and negotiating; a Yin Water day suits research, reflection and quiet conversations.",
          "Pair the day element with the sector you are working in. Placing a Metal cure on a Metal day lands with more force than the same act on a Fire day, when Metal is under pressure.",
        ],
      },
    ],
    takeaway:
      "Name the element, decide whether you want to feed it or exhaust it, then express that choice in shape, colour and material at once.",
  },
  {
    slug: "bagua-map-floor-plan",
    title: "Reading the Bagua Map Over Your Floor Plan",
    category: "Basics",
    cn: "八卦",
    excerpt:
      "Overlay the eight trigrams plus centre onto your home to see which physical rooms hold wealth, career, and relationship chi.",
    points: [
      "Align the map with a compass reading, not the front door alone",
      "Missing corners weaken that life area — extend with mirrors or light",
      "Centre should stay open, calm and clutter-free",
    ],
    promise:
      "A step-by-step method for laying the eight trigrams over a real floor plan and reading what each sector is doing.",
    intro:
      "The Bagua is a nine-cell map of life areas. Laid over a floor plan it turns abstract aspirations — wealth, recognition, partnership — into specific square metres you can actually walk into and change.",
    sections: [
      {
        heading: "Draw the plan before you draw the grid",
        paragraphs: [
          "Sketch or export a plan of the whole home to scale, including balconies that sit under the roofline and excluding detached garages. Mark the front door, the windows and any interior walls.",
          "Then find the smallest rectangle that contains the footprint. That rectangle, not the irregular outline, is what you divide into a three-by-three grid of equal cells.",
        ],
      },
      {
        heading: "Compass school, not door school",
        paragraphs: [
          "Two traditions exist. The Western Three-Door method anchors the map to the entrance; the classical Compass school anchors it to magnetic direction. This site uses the compass method throughout, because Flying Stars, Kua directions and the annual afflictions all depend on real bearings.",
          "Take a reading standing in the centre of the home with a compass or phone app, away from steel and appliances. Take it three times and average. That bearing tells you which wall is North, and the eight trigrams fall into place around it.",
        ],
        list: [
          "North — Kan, career and life path, Water",
          "Northeast — Gen, knowledge and self-cultivation, Earth",
          "East — Zhen, family and health, Wood",
          "Southeast — Xun, wealth and abundance, Wood",
          "South — Li, recognition and reputation, Fire",
          "Southwest — Kun, partnership and receptivity, Earth",
          "West — Dui, creativity and children, Metal",
          "Northwest — Qian, helpful people and mentors, Metal",
          "Centre — Tai Ji, health and the balance of the whole",
        ],
      },
      {
        heading: "Missing corners and extensions",
        paragraphs: [
          "An L-shaped home has a cell that falls outside the walls. That life area is under-supported, and the effect is usually felt rather than seen: the household is fine but partnership feels thin, or mentors never quite appear.",
          "Two remedies work. Externally, complete the rectangle with planting, a paved corner or a light on a post at the missing angle. Internally, place a mirror on the two walls that form the notch so the space reads as continuing beyond them, and reinforce the cell's element in the nearest available room.",
        ],
      },
      {
        heading: "Protect the centre",
        paragraphs: [
          "The Tai Ji cell governs the health of the whole household and everything passes through it. A staircase, a bathroom or a heavy storage unit in the centre is the single most common structural problem in modern flats.",
          "You cannot move a stairwell, but you can lighten it: keep the centre bright, uncluttered and low-furniture, avoid dark floor finishes there, and never make it the dumping ground for laundry and boxes.",
        ],
      },
      {
        heading: "Working sector by sector",
        paragraphs: [
          "Resist the urge to correct all nine cells at once. Choose the life area that is genuinely under strain, spend a fortnight clearing and correcting that sector only, and observe. The Bagua rewards depth over breadth, and a single well-treated sector teaches you more than nine token cures.",
        ],
      },
    ],
    takeaway:
      "Rectangle, compass bearing, nine equal cells — then treat one sector properly instead of all nine superficially.",
  },
  {
    slug: "chi-flow-meander",
    title: "Chi Flow: Letting Energy Meander, Not Rush",
    category: "Basics",
    cn: "氣",
    excerpt:
      "Chi should move like a slow river. Long corridors accelerate it; clutter stagnates it. Both are corrected with placement.",
    points: [
      "Break straight runs with rugs, plants or art",
      "Keep pathways at least 60cm wide",
      "Fix squeaks, leaks and burnt bulbs first — they leak chi",
    ],
    promise:
      "Diagnose rushing and stagnant chi in your home, and fix both with placement rather than purchases.",
    intro:
      "Chi behaves like water and air: it needs a path, it accelerates in straight narrow channels and it goes stale in corners it never reaches. Almost every classical rule about layout is really a rule about keeping that movement at a walking pace.",
    sections: [
      {
        heading: "Symptoms of rushing chi",
        paragraphs: [
          "A long unbroken corridor, a door aligned directly with a window opposite, or three doors in a row all create sha chi — energy moving too fast to nourish anything on the way. Homes with this pattern often feel unrestful, and money and guests both seem to pass straight through.",
          "The fix is friction, not obstruction. You want to slow the flow while keeping the path walkable.",
        ],
        list: [
          "Lay a runner with a horizontal pattern across the corridor's length",
          "Stagger art at alternating heights so the eye zigzags",
          "Hang a light, faceted crystal or a curtain between an aligned door and window",
          "Place a plant with rounded leaves at the corridor's midpoint",
        ],
      },
      {
        heading: "Symptoms of stagnant chi",
        paragraphs: [
          "Stagnation is the opposite failure: dead corners, boxes that have not moved in a year, rooms with a door that no longer opens fully. The feeling is heaviness, procrastination and a house that seems to resist being tidied.",
          "Movement, light and air are the cures. Open every window for ten minutes daily even in winter, put a lamp in the darkest corner of each room, and make sure every door swings through its full arc.",
        ],
      },
      {
        heading: "Poison arrows and sharp corners",
        paragraphs: [
          "A protruding structural column, the corner of a kitchen island or an open shelf edge pointed at where you sit or sleep sends a concentrated cutting current. It is the one aspect of chi flow worth taking seriously even in an otherwise good layout.",
          "Soften the edge with a trailing plant, a rounded cover or fabric, or simply move the chair. Moving the person is always the cheapest cure.",
        ],
      },
      {
        heading: "Maintenance is a Feng Shui practice",
        paragraphs: [
          "Classical texts are unromantic on this point: a dripping tap drains wealth, a squeaking hinge irritates the household, a burnt-out bulb dims a sector. Before you buy a single cure, spend a weekend on repairs.",
          "Keep the main pathways — door to kitchen, bed to bathroom, desk to door — at least sixty centimetres wide and completely clear. If you sidestep something daily, that object is costing you more than it is worth.",
        ],
      },
    ],
    takeaway:
      "Slow the fast paths, wake the dead corners, repair what is broken — then judge whether you still need a cure.",
  },
  {
    slug: "bedroom-layout-deep-rest",
    title: "Bedroom Layout for Deep Rest",
    category: "Room Guides",
    cn: "臥室",
    excerpt:
      "The command position, a solid headboard, and no mirror facing the bed do more for sleep than any cure you can buy.",
    points: [
      "See the door from bed without lying in line with it",
      "Balance both sides with matching nightstands",
      "Remove electronics and water imagery from the room",
    ],
    promise:
      "Position the bed correctly, balance the room and remove the four things that most reliably disturb sleep.",
    intro:
      "You spend a third of your life immobile in one spot, which makes the bedroom the highest-leverage room in the home. Get the bed right and most other bedroom rules become optional.",
    sections: [
      {
        heading: "The command position",
        paragraphs: [
          "Place the bed so that you can see the bedroom door from your pillow without being in the direct line of it. Diagonally opposite the door is the classic answer. The nervous system settles when the entrance is visible and it is not exposed to whatever comes through it.",
          "The worst position is the coffin position — feet pointed straight out through the open doorway. If the room allows no alternative, place a chest, a screen or a footboard between the bed and the door to break the line.",
        ],
      },
      {
        heading: "Support behind and space beside",
        paragraphs: [
          "The headboard should be solid — upholstered or timber, not slatted or open — and pressed against a full wall. Avoid a window behind the head, and avoid placing the head against a wall that carries a toilet, a boiler or a lift shaft on the other side.",
          "Leave walking space on both long sides of the bed, even for a single sleeper. A bed pushed into a corner makes one partner subordinate and, practically, makes half the bedding impossible to change.",
        ],
      },
      {
        heading: "Symmetry for partnership",
        paragraphs: [
          "Matching nightstands, matching lamps and a pair of pillows on each side are not decorative fussiness — they are the Southwest Kun principle of equal footing applied at furniture scale.",
          "Where imagery is concerned, choose pairs and calm subjects. Single-figure portraits above a shared bed and turbulent water scenes both work against the room's purpose.",
        ],
      },
      {
        heading: "The four things to remove",
        paragraphs: [
          "Most bedroom problems are subtractive rather than additive. In order of impact:",
        ],
        list: [
          "Mirrors facing the bed — cover, angle away or move them into a wardrobe door",
          "Electronics and standby lights — charge phones outside the room",
          "Water elements and water imagery — fish tanks and sea photographs belong elsewhere",
          "Storage under the bed — especially paperwork, shoes and anything from a past relationship",
        ],
      },
      {
        heading: "Align with your Kua when you can",
        paragraphs: [
          "Once the practical rules are satisfied, aim the crown of your head toward one of your four auspicious directions — Nian Yan for relationships, Tian Yi for health and recovery, Fu Wei for stability.",
          "Direction is the last refinement, not the first move. A bed facing a perfect direction but exposed to the door will still sleep badly.",
        ],
      },
    ],
    takeaway:
      "Command position, solid headboard, symmetry on both sides, and less in the room than you think you need.",
  },
  {
    slug: "main-entrance-mouth-of-chi",
    title: "The Main Entrance: Your Home's Mouth of Chi",
    category: "Room Guides",
    cn: "大門",
    excerpt:
      "Everything entering your household passes here. A bright, unobstructed, well-maintained entry sets the tone for every sector.",
    points: [
      "Door should open fully inward with no shoe pile behind it",
      "Avoid a direct sightline from door to back window",
      "Add a healthy plant or lamp for a welcoming beacon",
    ],
    promise:
      "Treat the front door as the intake valve of the whole home and correct the five most common entry faults.",
    intro:
      "In classical practice the main door is the qi kou — the mouth through which the home breathes. Its condition modifies every other sector, which is why a practitioner will spend their first ten minutes at your threshold.",
    sections: [
      {
        heading: "Outside the door",
        paragraphs: [
          "The approach matters as much as the door itself. A clear, well-lit path with a visible house number invites opportunity; an overgrown or blocked approach filters it out.",
          "Check what points at the entrance from outside: a lamp post, a corner of a neighbouring building, a straight road aimed at the door. Screen these with planting or a small hedge rather than confronting them.",
        ],
      },
      {
        heading: "The swing and the threshold",
        paragraphs: [
          "The door must open inward through its full arc onto a clear space. Shoes, umbrella stands and delivery boxes behind the door physically limit how much chi enters — this is the single most common and most easily fixed entry fault.",
          "Fix sticking hinges, replace the doorbell that no longer works and repaint chipped paint. A door that fights you every day teaches the household that entry is difficult.",
        ],
      },
      {
        heading: "What you see first",
        paragraphs: [
          "Stand in the doorway and look straight ahead. A direct sightline to a back window or balcony door lets energy leave as fast as it arrives; break it with a console table, a screen, a runner or a curtain.",
          "Facing a staircase sends arriving energy straight upstairs — place a round rug or a plant at the foot of the stairs. Facing a bathroom or a mirror is also unhelpful: a mirror opposite the entrance reflects arriving chi back out.",
        ],
      },
      {
        heading: "Light, life and sound",
        paragraphs: [
          "Three simple additions make almost any entrance work harder: a warm light that is switched on in the evening, one genuinely healthy plant with rounded leaves, and a small pleasant sound such as a chime on the door.",
          "Keep the entry surfaces clear. A tray for keys is fine; a permanent pile of post is a small daily statement that unfinished business accumulates here.",
        ],
      },
      {
        heading: "Which sector is your door in?",
        paragraphs: [
          "Note the compass sector your entrance sits in and check it against the annual and monthly Flying Stars. A door in a sector visited by the #5 or #2 star for the year warrants a metal cure and, ideally, using a secondary entrance during the worst month.",
        ],
      },
    ],
    takeaway:
      "Clear approach, full swing, no straight exit line, and one light and one living plant to hold the energy.",
  },
  {
    slug: "desk-position-focus-authority",
    title: "Desk Positioning for Focus and Authority",
    category: "Room Guides",
    cn: "書桌",
    excerpt:
      "Sit in the command position with a solid wall behind you, facing one of your Kua's supportive directions.",
    points: [
      "Never sit with your back to a door or a window",
      "Keep the space directly in front of you open for opportunity",
      "Metal accents in the West support creative output",
    ],
    promise:
      "Set up a desk that supports concentration and standing in meetings, including the hard cases of home offices.",
    intro:
      "A workspace is judged on three things: what is behind you, what is in front of you, and which direction you face. Everything else on a desk is decoration.",
    sections: [
      {
        heading: "Behind you: the mountain",
        paragraphs: [
          "Sit with a solid wall at your back. This is the shan — the mountain — and it is the postural equivalent of backing. Working with your back to a door or an open room keeps a low-level vigilance running all day.",
          "A window behind the desk is the weakest option of all: no support, glare on the screen and a constant pull of attention. If the layout forces it, use a high-backed chair and a blind, and hang a solid image such as a mountain landscape on the nearest wall.",
        ],
      },
      {
        heading: "In front of you: the bright hall",
        paragraphs: [
          "Ming tang, the bright hall, is the open space in front of the desk where opportunity gathers. Do not face a wall at arm's length if you can avoid it, and do not fill the far edge of the desk with monitors, files and boxes.",
          "Leave a clear expanse of desktop directly in front of you and, ideally, a few metres of open room beyond it.",
        ],
      },
      {
        heading: "Facing direction by intent",
        paragraphs: [
          "Once support and outlook are handled, orient the chair to one of your four auspicious Kua directions and choose by what the work needs.",
        ],
        list: [
          "Sheng Qi — growth, new business, ambitious projects",
          "Tian Yi — steady output, recovery, health-related work",
          "Yan Nian — negotiation, client relationships, teamwork",
          "Fu Wei — study, concentration, long solitary tasks",
        ],
      },
      {
        heading: "The desk itself",
        paragraphs: [
          "Prefer a rectangular or gently curved desk over one with a sharp corner pointing at your body. Place the phone and the things you use for outreach on your dominant side; keep the far-left corner (the wealth corner of the desk in the Western reading) clear and lit.",
          "A small Metal accent — a brass lamp, a steel frame, a round clock — supports clarity and completion, and belongs particularly well on a desk in the West or Northwest of the room.",
        ],
      },
      {
        heading: "When the room refuses to cooperate",
        paragraphs: [
          "In a bedroom office, the desk should not face the bed, and ideally the bed is out of sight from the chair. Use a screen or a bookcase as a divider and close the laptop at the end of the day so the room can return to rest.",
          "In an open-plan or shared space, a mirror or a reflective screen surface positioned to show the doorway restores the command position when the chair cannot be turned.",
        ],
      },
    ],
    takeaway:
      "Wall behind, open space in front, chair aimed at a supportive direction — then keep the desktop clear enough to think.",
  },
  {
    slug: "li-chun-annual-star-reset",
    title: "Li Chun: Reset Your Annual Stars",
    category: "Solar Terms",
    cn: "立春",
    excerpt:
      "The solar new year, not the lunar festival, is when annual flying stars shift. Update cures within the first fortnight.",
    points: [
      "Clear the whole home before the term begins",
      "Relocate the #5 and #2 cures on this date",
      "Set intentions in your growth (Fu Wei) direction",
    ],
    promise: "Know exactly when the Feng Shui year changes and what to move on the day it does.",
    intro:
      "Li Chun, the beginning of spring, falls around 4 February and marks the true start of the Feng Shui year. Annual Flying Stars, the year's animal and the annual afflictions all change here — not at Chinese New Year, which is a lunar festival on a different clock.",
    sections: [
      {
        heading: "Why the solar date wins",
        paragraphs: [
          "The stem-branch calendar that underlies Flying Stars, Ba Zi and the day officers is solar. It divides the year into twenty-four terms tied to the sun's ecliptic longitude, and Li Chun is its first.",
          "Chinese New Year can fall anywhere from late January to late February. In years where it comes after Li Chun, a person born in that window belongs to the incoming animal by the almanac even though the festival has not yet happened.",
        ],
      },
      {
        heading: "The fortnight before: clear",
        paragraphs: [
          "Traditional practice cleans before the turn, not after. Use the two weeks leading up to Li Chun to deep-clean, repair, and remove what is genuinely finished — expired documents, broken items you have been meaning to fix, clothes that no longer fit the life you are living.",
          "Wash windows, replace dead bulbs and service anything that leaks. You are clearing the container before new energy is poured into it.",
        ],
      },
      {
        heading: "On the day: move the cures",
        paragraphs: [
          "Take down last year's cures entirely before placing this year's — a stack of accumulated remedies from three years ago works against you.",
        ],
        list: [
          "Locate the annual #5 Wu Wang and #2 Illness stars and place metal there: a brass bowl, six coins, a metal chime",
          "Locate the #3 Quarrelsome star and calm it with red and quiet — no wind chimes, no noise",
          "Support the #8 Wealth and #9 Future Prosperity sectors with activity, light and use",
          "Check the Grand Duke (Tai Sui) and Three Killings sectors and avoid digging, drilling or major renovation there",
        ],
      },
      {
        heading: "Setting the year's intention",
        paragraphs: [
          "Li Chun is a good moment for the annual conversation with yourself. Sit facing your Fu Wei direction, the stabilising one of your four, and write the year's intentions by hand.",
          "Then act on one of them within the first fortnight, however small the step. The term rewards initiation — it is the year's inhale.",
        ],
      },
    ],
    takeaway:
      "Clear before 4 February, strip old cures, place new ones by sector, and start one thing in the first two weeks.",
  },
  {
    slug: "dong-zhi-winter-solstice",
    title: "Dong Zhi: Winter Solstice Yin Peak",
    category: "Solar Terms",
    cn: "冬至",
    excerpt:
      "Yin energy is at maximum. Conserve, restore and warm the North sector rather than launching anything new.",
    points: [
      "Favour warm lighting and root foods",
      "Avoid groundbreaking and travel where possible",
      "Excellent window for planning the year ahead",
    ],
    promise:
      "Use the darkest term of the year for restoration and planning instead of fighting it with new launches.",
    intro:
      "Dong Zhi, around 21 December, is the shortest day and the peak of yin. Classical practice treats it as the year's low tide: the moment when a single line of yang is reborn inside maximum darkness, and the correct response is conservation rather than effort.",
    sections: [
      {
        heading: "What the term asks of you",
        paragraphs: [
          "Everything in the natural cycle is inward at Dong Zhi — sap in the roots, animals in burrows. Human plans launched here tend to require far more force than the same plan started at Li Chun, and the energy spent is rarely recovered.",
          "This is not superstition so much as calendar sense: minimal daylight, minimal collective attention, maximum need for rest.",
        ],
      },
      {
        heading: "Warm the North",
        paragraphs: [
          "North is the Kan trigram, Water, career and life path — and it is the sector most exposed at the yin peak. Water is already at its strongest, so the aim is warmth and containment rather than more Water.",
        ],
        list: [
          "Add a warm-toned lamp on a low timer in the North of the home",
          "Avoid adding fountains, aquariums or blue-black schemes there this month",
          "A small Metal object is fine; large Water features are not",
          "Keep the North bedroom warm and heavily curtained at night",
        ],
      },
      {
        heading: "Body and table",
        paragraphs: [
          "The traditional Dong Zhi meal is warming and grounding — tang yuan in the south of China, dumplings in the north, and in general root vegetables, bone broths, ginger and slow-cooked food.",
          "Sleep earlier than feels necessary. Chinese medicine treats winter as the kidney season and the sleep debt paid here as the capital spent in spring.",
        ],
      },
      {
        heading: "The best planning window of the year",
        paragraphs: [
          "What Dong Zhi does support is thinking. With external activity at its lowest, the fortnight after the solstice is the clearest window for reviewing the year that ended and drafting the one ahead.",
          "Draft in December, clear in January, launch at Li Chun in February. That sequence follows the calendar instead of arguing with it.",
        ],
      },
    ],
    takeaway:
      "Rest, warm the North, eat and sleep well, and use the quiet to plan the year you will launch at Li Chun.",
  },
  {
    slug: "qing-ming-gu-yu-spring-clearing",
    title: "Qing Ming and Gu Yu: Spring Clearing",
    category: "Solar Terms",
    cn: "清明",
    excerpt:
      "The clear-and-bright terms are the traditional window for honouring ancestors and airing out stagnant Wood chi.",
    points: [
      "Wash windows and launder heavy textiles",
      "Repot and prune plants in the East and Southeast",
      "Good period for signing growth-oriented agreements",
    ],
    promise:
      "Turn the two spring terms into a structured clearing and growth routine for the East and Southeast.",
    intro:
      "Qing Ming — clear and bright, around 4 April — and Gu Yu — grain rain, around 20 April — close the spring quarter. Together they form the traditional window for remembrance, deep cleaning and putting growth-oriented plans into motion while Wood energy is still rising.",
    sections: [
      {
        heading: "Qing Ming: clarity and remembrance",
        paragraphs: [
          "Qing Ming is the tomb-sweeping term, when families tend graves and remember their ancestors. The domestic equivalent, for anyone without that tradition, is attending to what has been inherited and left unresolved: family photographs, old documents, the boxes from a parent's house.",
          "Handle them properly this fortnight — sort, digitise, keep what matters and release the rest. Unaddressed inherited clutter is heavy in a specifically stubborn way.",
        ],
      },
      {
        heading: "The physical clearing list",
        paragraphs: [
          "Clear and bright is meant literally. This is a light and air term, so the work concentrates on everything that dims or traps.",
        ],
        list: [
          "Wash every window, inside and out, and clean the light fittings",
          "Launder or air heavy winter textiles — curtains, rugs, duvets — and pack them away",
          "Empty and wipe out the places dust settles unseen: wardrobe tops, under beds, behind appliances",
          "Open the whole home for a cross-draught for at least twenty minutes on a dry day",
        ],
      },
      {
        heading: "Gu Yu: feed what you planted",
        paragraphs: [
          "Grain rain is the last spring term, when rainfall supports the young crop. Its household counterpart is maintenance of growth already begun rather than starting new things.",
          "Repot, prune and feed the plants in the East (family and health) and Southeast (wealth), and replace any plant that has been struggling all winter. A dying plant in a Wood sector is worse than no plant at all.",
        ],
      },
      {
        heading: "Good work for these weeks",
        paragraphs: [
          "Rising Wood favours expansion, agreements and anything that needs to take root: signing contracts, starting a course, opening an account, planting a garden.",
          "Pair the term with the daily almanac rather than relying on it alone — choose a day whose officer supports the specific activity, and avoid the day that clashes with your own animal.",
        ],
      },
    ],
    takeaway:
      "Clear the inherited and the dusty at Qing Ming, then feed the East and Southeast and commit to growth at Gu Yu.",
  },
];

export const ARTICLES: Article[] = [
  ...ARTICLES_NEW_YEAR,
  ...ARTICLES_REFERENCE,
  ...CORE_ARTICLES,
  ...ARTICLES_EXTRA,
  ...ARTICLES_SEARCH,
  ...ARTICLES_MORE,
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
