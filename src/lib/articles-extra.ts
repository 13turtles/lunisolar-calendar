import type { Article } from "./article-types";

/**
 * Second wave of practice articles. Kept in its own module so the original
 * nine stay easy to read; both arrays are concatenated in articles.ts.
 */
export const ARTICLES_EXTRA: Article[] = [
  {
    slug: "yin-yang-balance-at-home",
    title: "Yin and Yang: Reading the Balance of a Room",
    category: "Basics",
    cn: "陰陽",
    excerpt:
      "Every room is a ratio of stillness to activity. Learn to diagnose which way a space leans and how to nudge it back.",
    read: "5 min",
    points: [
      "Yin is dark, soft, low, quiet; yang is bright, hard, tall, loud",
      "Match the ratio to the room's job, not to a universal ideal",
      "Correct with light, texture and sound before moving furniture",
    ],
    promise:
      "A practical method for diagnosing whether a room is too yin or too yang, and the cheapest ways to rebalance it.",
    intro:
      "Yin and yang are not two forces but one measurement taken from two ends. Before you calculate a single star, ask a simpler question: does this room lean towards stillness or towards activity, and is that what it is for?",
    sections: [
      {
        heading: "How to take the reading",
        paragraphs: [
          "Stand in the doorway and score four channels: light, sound, texture and height. Dim, quiet, soft and low all read yin. Bright, noisy, hard and tall all read yang. You are not looking for a number, only a lean.",
          "A bedroom that scores strongly yang will keep you alert at night. A home office that scores strongly yin will make every task feel heavier than it is. The fault is rarely the furniture — it is usually the mismatch between the room's reading and the room's purpose.",
        ],
        list: [
          "Sleep, recovery, bathing — should lean yin",
          "Work, cooking, entertaining, exercise — should lean yang",
          "Living rooms and hallways want a genuine middle",
        ],
      },
      {
        heading: "Correcting a room that is too yang",
        paragraphs: [
          "Start with light. Swap one cold overhead source for two warm lamps at eye level or lower, and add a dimmer if the fitting allows. Layered low light is the fastest yin injection there is.",
          "Then soften surfaces. A rug over hard flooring, lined curtains instead of blinds, and a textile headboard absorb both sound and glare. Remove one reflective object — mirrors and glossy screens amplify yang more than people expect.",
        ],
      },
      {
        heading: "Correcting a room that is too yin",
        paragraphs: [
          "Raise something. Height is the most underused yang lever: a tall plant, a full-height shelf or a vertical artwork lifts a flat, sunken room without adding clutter.",
          "Then add movement and sound — an open window, a clock with a visible second hand, a radio on low, or simply using the room daily. Rooms that are rarely entered slide further yin each month, which is why a guest room often feels colder than its thermostat suggests.",
        ],
        list: [
          "Clean the windows before buying any lamp",
          "One tall element beats three small bright ones",
          "Air the room daily; stagnant air is the deepest yin",
        ],
      },
    ],
    takeaway:
      "Diagnose the lean, compare it to the room's job, and correct with light, texture, height and sound in that order.",
  },
  {
    slug: "eight-mansions-house-sitting",
    title: "Eight Mansions: Finding Your House Sitting and Facing",
    category: "Basics",
    cn: "八宅",
    excerpt:
      "Sitting and facing are the two numbers every other calculation hangs on. Here is how to establish them without guessing.",
    read: "7 min",
    points: [
      "Facing is the active, yang side; sitting is the solid side behind it",
      "Measure from outside, standing back from the whole building",
      "One reading, three cross-checks — never trust a single sweep",
    ],
    promise:
      "Establish your home's sitting and facing directions correctly so every later Feng Shui calculation rests on solid ground.",
    intro:
      "Almost every misdiagnosis in Eight Mansions traces back to one mistake made in the first five minutes: the wrong facing direction. It is worth doing slowly, once, and writing down.",
    sections: [
      {
        heading: "What facing actually means",
        paragraphs: [
          "Facing is the side of the building that receives the most yang activity: the street, the open view, the main light, the movement of people. Sitting is the opposite side, ideally backed by something solid — a hill, a taller building, a garden wall.",
          "In apartments, use the facing of the whole block for annual and monthly star work, and the facing of your own unit's main door and largest window wall for interior decisions. Recording both avoids the endless argument about which one counts.",
        ],
      },
      {
        heading: "Taking the measurement",
        paragraphs: [
          "Step outside and stand back far enough to see the facing wall as a whole. Hold the compass flat at waist height, square to the wall, and read the direction the wall looks out towards. Then take two more readings a few metres to each side.",
          "Metal distorts everything. Remove keys and phone from the same hand, step away from cars, railings, reinforced concrete and electrical boxes, and discard any reading that differs from its neighbours by more than a few degrees.",
        ],
        list: [
          "Three readings minimum, taken metres apart",
          "Compare with a map or satellite view as a fourth check",
          "Write the result down with the date — you will need it every year",
        ],
      },
      {
        heading: "From facing to house type",
        paragraphs: [
          "The sitting direction names the house. A house facing South sits North and is a Kan house; facing Southeast it sits Northwest and is a Qian house. That single label tells you which of the eight sectors are the house's own favourable and unfavourable palaces.",
          "Combine the house type with the occupants' Kua numbers rather than choosing between them. The house type governs fixed decisions — where the bedroom and the stove go. Personal Kua governs the movable ones: which way a chair, a bed or a desk points.",
        ],
      },
    ],
    takeaway:
      "Measure facing three times from outside, name the sitting direction, then let house type decide rooms and personal Kua decide seats.",
  },
  {
    slug: "twelve-day-officers-guide",
    title: "The Twelve Day Officers and What Each One Is Good For",
    category: "Basics",
    cn: "十二建除",
    excerpt:
      "Establish, Remove, Full, Balance, Stable, Initiate, Destruction, Danger, Completion, Receive, Open, Close — a working translation.",
    read: "8 min",
    points: [
      "Officers cycle daily and set the tone of the day",
      "Match the activity to the officer, not the other way round",
      "Destruction and Danger days are for maintenance, not launches",
    ],
    promise:
      "A plain-language field guide to the twelve day officers so you can pick the right day for the task in front of you.",
    intro:
      "The twelve officers, 建除十二神, are the almanac's shortest and most usable layer. Each day carries one, the cycle repeats roughly every twelve days, and the label tells you what kind of motion the day supports.",
    sections: [
      {
        heading: "The four days for beginnings",
        paragraphs: [
          "Full, Completion and Open are rated auspicious and are the days most people should mark in a calendar. Establish is rated neutral: it favours beginnings, but its energy rises and is unstable, so it suits first steps better than irreversible ones. Together they favour beginnings, agreements, launches and anything you want to endure.",
        ],
        list: [
          "Establish (建) — first days and new ventures; unstable, so avoid digging, demolition and moving house",
          "Full (滿) — abundance, feasts, stocking up, warehousing; poor for medical procedures",
          "Completion (成) — completions, signatures, moving in, marriage; broadly safe",
          "Open (開) — new ventures, travel, study, applications; avoid burials",
        ],
      },
      {
        heading: "The four working days",
        paragraphs: [
          "Remove, Balance, Stable and Receive are quieter but genuinely useful — they suit clearing, tidying, routine and accumulation rather than announcement.",
        ],
        list: [
          "Remove (除) — clearing out, cleaning, treatment, ending contracts",
          "Balance (平) — routine work, paving, levelling, mediation, decorating",
          "Stable (定) — settling in, planting, agreements meant to last; avoid disputes",
          "Receive (收) — collecting debts, buying, storing, harvesting, saving",
        ],
      },
      {
        heading: "The four days to work around",
        paragraphs: [
          "Initiate, Destruction, Danger and Close are the days to keep for maintenance, repair and rest. Nothing catastrophic happens on them, but they resist new momentum, and momentum is exactly what a launch needs.",
        ],
        list: [
          "Initiate (執) — hold what you have; adequate for routine, weak for beginnings",
          "Destruction (破) — demolition, dentistry, breaking ground and little else",
          "Danger (危) — caution, no travel, no heights, no risk-taking",
          "Close (閉) — sealing, plugging leaks, filing, ending; not for openings or surgery",
        ],
      },
      {
        heading: "Using officers without overthinking",
        paragraphs: [
          "Pick the activity first, then scan the coming two weeks for a matching officer, then remove any day whose animal clashes with yours. That three-step filter takes a minute and is most of what classical date selection offers a modern household.",
          "If no good day exists inside your deadline, choose the auspicious hour instead. A well-chosen hour on an ordinary day beats a rushed hour on a perfect one.",
        ],
      },
    ],
    takeaway:
      "Match the task to the officer, drop days that clash with your animal, and fall back to a good hour when time is short.",
  },
  {
    slug: "zodiac-clash-and-harmony",
    title: "Zodiac Clash, Harmony and Your Personal Day",
    category: "Basics",
    cn: "沖合",
    excerpt:
      "Why a broadly auspicious day can still go badly for you — and how the six clashes and six harmonies explain it.",
    read: "6 min",
    points: [
      "Each animal has exactly one clash animal, six positions away",
      "Clash days are for low-stakes work, not decisions",
      "Harmony and trinity animals mark your personally strong days",
    ],
    promise:
      "Learn to filter the almanac through your own birth animal so a good day is also a good day for you.",
    intro:
      "The almanac describes the day. Your birth animal describes you. Where the two disagree, the personal reading wins — which is why two people can have opposite experiences of the same auspicious date.",
    sections: [
      {
        heading: "The six clashes",
        paragraphs: [
          "Clash pairs sit directly opposite each other on the twelve-branch wheel: Rat–Horse, Ox–Goat, Tiger–Monkey, Rabbit–Rooster, Dragon–Dog, Snake–Pig. When the day's branch is your opposite, friction rises: travel snags, negotiations stall, tempers shorten.",
          "A clash is not a disaster, it is a poor fit. Use those days for routine, repair, exercise and admin, and move anything irreversible a day or two either side.",
        ],
      },
      {
        heading: "The six harmonies and four trinities",
        paragraphs: [
          "Each animal also has one harmony partner (Rat–Ox, Tiger–Pig, Rabbit–Dog, Dragon–Rooster, Snake–Monkey, Horse–Goat) and belongs to a trinity of three animals that reinforce one another.",
          "Days ruled by your harmony partner or a trinity member are your personally strong days — better for interviews, pitches, first meetings and asking for things. Combine a strong officer with a harmony day and you have as good a date as classical practice offers.",
        ],
        list: [
          "Competitive trinity — Rat, Dragon, Monkey",
          "Diplomatic trinity — Ox, Snake, Rooster",
          "Independent trinity — Tiger, Horse, Dog",
          "Intuitive trinity — Rabbit, Goat, Pig",
        ],
      },
      {
        heading: "Running the filter",
        paragraphs: [
          "Note your own animal once, then check the almanac's day animal before committing to anything that matters. In practice you are answering three questions: is the day's animal my opposite, my harmony, or neither?",
          "Households with several people should filter for whoever carries the risk. If one person signs the lease, their animal is the one that matters — not the household average.",
        ],
      },
    ],
    takeaway:
      "Know your clash animal, protect big decisions from it, and put them on harmony or trinity days instead.",
  },
  {
    slug: "kitchen-stove-and-nourishment",
    title: "The Kitchen: Stove Placement and Household Nourishment",
    category: "Room Guides",
    cn: "灶位",
    excerpt:
      "The stove governs health and the family's ability to sustain itself. Its position matters more than the worktop it sits on.",
    read: "6 min",
    points: [
      "Never place Fire directly beside or opposite Water",
      "The cook should not stand with their back to the door",
      "Keep the stove out of the centre and out of direct entry sightlines",
    ],
    promise:
      "Position the stove and sink so the kitchen supports health and steady household resources rather than draining them.",
    intro:
      "Classical texts treat the stove as one of the three critical positions in a home, alongside the bed and the main door. It represents the household's ability to feed itself — in food, health and income — so its conflicts are worth resolving even when the kitchen cannot be moved.",
    sections: [
      {
        heading: "Fire and Water need a buffer",
        paragraphs: [
          "A hob immediately next to a sink, dishwasher or fridge sets Water directly against Fire, the sharpest clash in the productive-controlling system. It shows up as recurring small illnesses and money that arrives and leaves too fast.",
          "The classical remedy is separation, and where separation is impossible, mediation with the element between them. Earth sits between Fire and Water: a stone or ceramic worktop, a terracotta pot, or a wooden board between the two is not decoration, it is the cure.",
        ],
        list: [
          "Aim for at least 60 cm of worktop between hob and sink",
          "Avoid hob directly opposite sink across a narrow galley",
          "Insert Earth — stone, ceramic, terracotta — where you cannot separate",
        ],
      },
      {
        heading: "Where the cook stands",
        paragraphs: [
          "The person cooking should be able to see the kitchen entrance without turning fully around. Standing with your back exposed to a doorway keeps the nervous system on low alert for hours a week, and it is the single complaint most reliably fixed by a small mirror or a reflective splashback.",
          "If the kitchen allows, orient the cook towards one of their personally favourable directions. Where the hob is fixed, borrow the effect at the prep area instead — the place you actually spend the most time.",
        ],
      },
      {
        heading: "Placements to avoid",
        paragraphs: [
          "A stove in the geometric centre of the home puts Fire in the Earth heart of the house, which classical practice reads as unrest for everyone in it. Island hobs in open-plan centres are the modern version of this problem; a strong extractor and an Earth-toned surround soften it.",
          "Also avoid a hob visible from the front door, a hob under a toilet or bathroom on the floor above, and a hob squeezed under a staircase. Where the layout is fixed, screen the sightline and keep the area scrupulously clean — a neglected stove is worse than a compromised one.",
        ],
        list: [
          "Not in the centre of the home",
          "Not directly visible from the entrance",
          "Not beneath an upstairs bathroom or a staircase",
          "Never leave a broken burner unrepaired",
        ],
      },
    ],
    takeaway:
      "Buffer Fire from Water with Earth, give the cook sight of the door, and keep the stove out of the home's centre.",
  },
  {
    slug: "bathroom-drain-and-containment",
    title: "Bathrooms: Containing the Drain Without Fighting It",
    category: "Room Guides",
    cn: "衛浴",
    excerpt:
      "A bathroom cannot be moved, but its draining effect on a sector can be contained with three cheap habits.",
    read: "5 min",
    points: [
      "Closed door, closed lid, covered drains",
      "Add Wood and Earth to absorb excess Water",
      "Bathrooms in wealth or centre sectors need the strictest discipline",
    ],
    promise:
      "Three habits and two element choices that stop a badly placed bathroom from draining the sector it sits in.",
    intro:
      "Bathrooms are the most common structural problem in modern homes because plumbing decides their location, not energy. The good news is that containment works: you are not trying to fix the room, only to stop it exporting its effect.",
    sections: [
      {
        heading: "The three habits",
        paragraphs: [
          "Keep the door closed, the toilet lid down and the plugs in. This sounds trivially small, and it is the most effective bathroom remedy in classical practice — each one closes an opening through which the sector's energy leaves.",
          "Add extraction and daily airing to that list. Damp that lingers turns a draining room into a stagnant one, and stagnation spreads to the rooms either side of it.",
        ],
      },
      {
        heading: "Element choices that help",
        paragraphs: [
          "Bathrooms are Water-heavy by function. Adding more Water — blue and black schemes, mirrors on every wall, glass everywhere — deepens the problem. Instead reach for Wood, which drinks Water, and Earth, which dams it.",
          "In practice: timber shelving or a wooden stool, a genuinely thriving plant that likes humidity, stone or ceramic tiling, and warm ochre or sand tones for towels. One mirror is useful; four is a hall of mirrors.",
        ],
        list: [
          "Wood — plants, timber, green accents",
          "Earth — stone, ceramic, ochre and sand textiles",
          "Cut back on extra Water, chrome and mirror surfaces",
        ],
      },
      {
        heading: "When the location is genuinely bad",
        paragraphs: [
          "A bathroom in the home's centre, in the Southeast wealth palace, or in the sector holding the year's beneficial star deserves more attention than the rest. Apply all three habits without exception, keep the room minimal and immaculate, and place a heavy Earth object such as a stone bowl or a ceramic urn just outside the door.",
          "Do not hang a mirror facing the toilet, and never place a bed against the shared wall behind a toilet — move the bed a hand's width off that wall if nothing else is possible.",
        ],
      },
    ],
    takeaway:
      "Close the door, lid and drains, then add Wood and Earth instead of more Water and mirrors.",
  },
  {
    slug: "living-room-command-seating",
    title: "The Living Room: Command Seating and Conversation Flow",
    category: "Room Guides",
    cn: "客廳",
    excerpt:
      "Why a room full of good furniture can still feel unrestful, and how the seating triangle fixes it.",
    read: "6 min",
    points: [
      "The main sofa wants a solid wall and a view of the entrance",
      "Arrange seats in a soft triangle, never in a straight line",
      "Round off or screen any corner that points at a seat",
    ],
    promise:
      "Arrange living-room seating so conversation flows and everyone in the room feels settled rather than exposed.",
    intro:
      "Living rooms fail for two reasons: nobody can see the door from the best seat, and the seating is arranged in a line rather than a group. Both are free to fix.",
    sections: [
      {
        heading: "Command position for the main sofa",
        paragraphs: [
          "Put the largest sofa against a solid wall, diagonally across from the entrance so anyone sitting on it sees who enters without facing the door straight on. Backing a sofa onto a window or a walkway leaves everyone on it subtly braced.",
          "If the layout forces a floating sofa, build a back for it: a console table, a low bookcase or a run of tall plants behind the sofa reads as support and settles the room immediately.",
        ],
      },
      {
        heading: "The conversation triangle",
        paragraphs: [
          "Seats arranged in a line all face the same wall — usually a screen — and conversation dies. Angle chairs slightly inwards so the seats form a soft triangle or curve around a central table, with no more than about two and a half metres between facing seats.",
          "Leave a clear route from the door into the room and around the seating. Chi and people take the same paths: if you have to edge past furniture, the flow is wrong.",
        ],
        list: [
          "No seat with its back to the entrance",
          "Face-to-face distance close enough for normal speech",
          "One unobstructed walking route through the room",
        ],
      },
      {
        heading: "Corners, edges and screens",
        paragraphs: [
          "Sharp corners from pillars, wall returns and square furniture send a hard line — 'poison arrows' in the classical phrase — at whoever sits opposite. Round-edged tables, a tall plant placed in front of the corner, or a fabric hanging break the line.",
          "Overhead beams and low soffits over seating create the same pressure as they do over a bed. Move the seat rather than fight the ceiling; where you cannot, uplighting the beam reduces its visual weight.",
        ],
      },
    ],
    takeaway:
      "Sofa to a solid wall with sight of the door, seats angled into a triangle, and every sharp corner softened.",
  },
  {
    slug: "hallway-and-staircase-flow",
    title: "Hallways and Staircases: Slowing Chi Down",
    category: "Room Guides",
    cn: "玄關",
    excerpt:
      "Long corridors and stairs facing the front door move energy too fast. Four interruptions bring the pace back.",
    read: "5 min",
    points: [
      "Straight, long runs accelerate chi past the rooms that need it",
      "Break the line with light, texture, art and a change of level",
      "Stairs facing the entrance need a visual pause at the foot",
    ],
    promise:
      "Practical ways to slow the flow through corridors and staircases so energy reaches the rooms instead of rushing past them.",
    intro:
      "Circulation space is not neutral. A hallway sets the speed at which everything else in the home is entered, and a staircase aimed at the front door is the most common reason a house feels like a thoroughfare.",
    sections: [
      {
        heading: "Reading the run",
        paragraphs: [
          "Stand at the front door and look. If your eye travels in a straight, uninterrupted line to a back window, a long corridor or the top of a staircase, energy does the same — it arrives and leaves without circulating.",
          "The fix is never a blockage. You want interruption, not obstruction: something that makes the eye pause without making the route harder to walk.",
        ],
      },
      {
        heading: "Four interruptions that work",
        paragraphs: [
          "Use them in combination rather than relying on one. Two or three light touches along a corridor do more than a single heavy screen.",
        ],
        list: [
          "Light — a pair of wall sconces or a rhythm of downlights along the run",
          "Texture — a long runner rug, ideally with a repeating pattern",
          "Art — two or three framed pieces at eye level, spaced unevenly",
          "Level — a console table, a bench or a plant that narrows the visual channel",
        ],
      },
      {
        heading: "Staircases specifically",
        paragraphs: [
          "A staircase landing directly at the front door pulls arriving energy straight upstairs to the bedrooms. Place a rug, a plant or a piece of furniture at the foot of the stairs so there is a moment of arrival on the ground floor first.",
          "Open-riser stairs let energy fall through them; close the risers where possible, or run a runner up the treads. Keep the understairs area clear and lit — it becomes a storage sink otherwise, and stagnation under a staircase affects the whole entry.",
        ],
      },
    ],
    takeaway:
      "Interrupt long straight runs with light, texture, art and a change of level, and give stairs a landing moment at the foot.",
  },
  {
    slug: "childrens-room-study-support",
    title: "Children's Rooms: Rest, Study and Room to Grow",
    category: "Room Guides",
    cn: "兒童房",
    excerpt: "One room has to do two opposite jobs. Zoning it properly is what makes both work.",
    read: "6 min",
    points: [
      "Separate the sleep zone from the study zone, even in a small room",
      "Bed in command position, back to a solid wall, away from the door line",
      "Keep storage closed and the space above the bed clear",
    ],
    promise:
      "Zone a child's room so sleep stays yin, study stays yang, and neither undermines the other.",
    intro:
      "A children's room is asked to be a bedroom and a classroom at once, which is a contradiction in yin and yang terms. Zoning resolves it: two small clear areas beat one blended one.",
    sections: [
      {
        heading: "The sleep zone",
        paragraphs: [
          "Put the bed against a solid wall with the headboard fully supported, out of the direct line of the door, and not under a window or a sloping ceiling. Children register exposure more strongly than adults and sleep worse for it.",
          "Keep the space above and immediately around the bed clear — no shelves, no heavy artwork, no storage boxes overhead. If the bed must sit under a beam or slope, a canopy or a fabric drape is the classical softening.",
        ],
        list: [
          "Solid headboard against a solid wall",
          "Feet not pointing directly out of the door",
          "Nothing stored or hung above the sleeper",
        ],
      },
      {
        heading: "The study zone",
        paragraphs: [
          "Give the desk its own wall, brighter light than the bed area, and a seat that faces into the room rather than into a blank corner. Facing a window is fine if the view is calm; facing a busy street is not.",
          "Where the room is too small for two zones, use the same desk for study only and change the light: a task lamp on for work, off for rest. A consistent lighting signal does much of the zoning work by itself.",
        ],
      },
      {
        heading: "Colour, storage and growth",
        paragraphs: [
          "Resist saturating the room in a single strong colour. A calm base with two or three accent objects lets you adjust the balance as the child changes, and avoids a permanently over-yang room.",
          "Closed storage matters more here than anywhere else. Visible clutter keeps a young nervous system in low-level alert; boxes with lids and a daily reset habit are worth more than any cure object.",
        ],
        list: [
          "Wood tones and green support growth and study",
          "Keep strong reds to small accents, not walls",
          "Closed storage, cleared floor, one tidy reset a day",
        ],
      },
    ],
    takeaway:
      "Two clear zones, a supported bed out of the door line, and closed storage — then adjust colour as the child grows.",
  },
  {
    slug: "li-qiu-autumn-metal-consolidation",
    title: "Li Qiu: Turning from Expansion to Consolidation",
    category: "Solar Terms",
    cn: "立秋",
    excerpt:
      "Beginning of Autumn shifts the year's dominant phase to Metal. What to finish, gather and put away.",
    read: "5 min",
    points: [
      "Metal season favours completion, editing and collection",
      "Support the West and Northwest with Metal and Earth",
      "Close open loops before the yin half of the year deepens",
    ],
    promise:
      "Use the Beginning of Autumn to close open projects and support the Metal sectors before the year turns inward.",
    intro:
      "Li Qiu, usually falling in the first week of August, is the year's hinge from growth to gathering. Even where the weather has not changed, the practice does: stop starting, start finishing.",
    sections: [
      {
        heading: "What the season supports",
        paragraphs: [
          "Metal is the phase of refinement, precision and boundaries. Its weeks favour editing rather than drafting, collecting rather than lending, negotiating terms rather than opening conversations.",
          "Practically, this is the best stretch of the year for finishing the half-done: the unpainted wall, the unfiled paperwork, the project that stalled in spring. Completion in autumn is worth more than a new start.",
        ],
        list: [
          "Finish and file rather than launch",
          "Collect what is owed and settle what you owe",
          "Review contracts, insurance and subscriptions",
        ],
      },
      {
        heading: "Sectors to attend to",
        paragraphs: [
          "West and Northwest are the Metal palaces, governing creativity and children, and support and authority respectively. Give both a clean sweep and one deliberate Metal addition — a brass bowl, a metal frame, a set of chimes, white or grey textiles.",
          "Earth produces Metal, so a stone or ceramic piece in the same sector strengthens the effect without shouting. Avoid heaping red or triangular Fire objects into either sector this season; Fire melts Metal and undoes the support you just added.",
        ],
      },
      {
        heading: "Preparing for the yin half",
        paragraphs: [
          "From Li Qiu the year loses light steadily until the winter solstice. Get the practical work done while energy is still high: service heating, check draughts and damp, clear gutters, sort winter clothing.",
          "Pair the term with the daily almanac for anything significant. Receive and Close officer days suit this season's work particularly well — collecting, storing and sealing are exactly what they are for.",
        ],
      },
    ],
    takeaway:
      "Finish, file and collect; add Metal supported by Earth to the West and Northwest, and keep Fire out of both.",
  },
  {
    slug: "xia-zhi-summer-solstice-peak-fire",
    title: "Xia Zhi: Managing the Year's Peak Fire",
    category: "Solar Terms",
    cn: "夏至",
    excerpt:
      "At the summer solstice yang tips over and begins to decline. How to use maximum Fire without being burnt by it.",
    read: "5 min",
    points: [
      "Peak yang means peak visibility — and peak overreach",
      "Cool the South with Earth and Water rather than more Fire",
      "Start protective and preventative work now, not in autumn",
    ],
    promise:
      "Work with the summer solstice's maximum yang: what to launch, what to cool down, and what to protect.",
    intro:
      "Xia Zhi around 21 June is the longest day and the exact point at which yang begins its retreat. Classical practice reads the solstice as a warning as much as a celebration: everything at its maximum has nowhere to go but down.",
    sections: [
      {
        heading: "What peak Fire is good for",
        paragraphs: [
          "Fire governs recognition, reputation and clarity, so the weeks around the solstice suit anything that needs to be seen: launches, presentations, publishing, hosting, applying for the role you want.",
          "It is a poor season for anything requiring patience or slow accumulation. Fire burns fast; commitments made in it should be short-horizon or already well prepared.",
        ],
      },
      {
        heading: "Cooling the South",
        paragraphs: [
          "The South is the Fire palace. In midsummer it rarely needs strengthening — it usually needs moderating, especially if it holds a difficult annual star or a room where people argue.",
          "Moderate with Earth, which Fire produces and is exhausted by: ceramic, stone, ochre tones, a low flat form. Small, contained Water — a covered vessel, a dark glass object — cools further, but avoid large water features in the South, which set up a direct clash rather than a gentle cooling.",
        ],
        list: [
          "Reduce red, spotlights and candles in the South this season",
          "Add flat Earth forms in stone or ceramic",
          "Use small contained Water, never a large feature",
        ],
      },
      {
        heading: "Preventative work",
        paragraphs: [
          "Because yang declines from here, the solstice is the traditional moment for protection: check electrical safety and smoke alarms, service cooling equipment, clear dry vegetation, deal with anything that has been overheating literally or figuratively.",
          "Household rhythm matters as much as objects. Shift demanding work to the morning, keep bedrooms genuinely dark and cool, and resist the temptation to fill every long evening — the season already supplies more yang than most people can absorb.",
        ],
      },
    ],
    takeaway:
      "Use peak Fire for visibility, cool the South with Earth, and do the protective work while energy is still high.",
  },
  {
    slug: "solar-terms-monthly-star-shifts",
    title: "How Solar Terms Move the Monthly Flying Stars",
    category: "Solar Terms",
    cn: "節氣換月",
    excerpt:
      "The Feng Shui month does not begin on the first of the calendar month. It begins at a solar term — and that is when the monthly stars change.",
    read: "6 min",
    points: [
      "Monthly stars change at the major solar term, not on the 1st",
      "Twelve major terms open the twelve Feng Shui months",
      "Review remedies within a few days of each turn",
    ],
    promise:
      "Understand why the Feng Shui month starts at a solar term, and build a simple monthly remedy review around it.",
    intro:
      "This is the single most common timing error in practical Feng Shui: adjusting monthly cures on the first of the Gregorian month. The monthly Flying Stars follow the solar calendar, so they turn at the twelve major terms.",
    sections: [
      {
        heading: "Major and minor terms",
        paragraphs: [
          "The twenty-four terms alternate between major (節) and minor (氣). The twelve major terms open the twelve solar months: Li Chun, Jing Zhe, Qing Ming, Li Xia, Mang Zhong, Xiao Shu, Li Qiu, Bai Lu, Han Lu, Li Dong, Da Xue and Xiao Han.",
          "Each falls within a few days of the fourth to eighth of its Gregorian month, so the Feng Shui month typically runs from about the sixth of one month to the fifth of the next. The exact date shifts each year, which is why the almanac is worth checking rather than memorising.",
        ],
        list: [
          "Major terms open the month and turn the monthly star",
          "Minor terms sit mid-month and mark a shift in emphasis only",
          "Li Chun additionally turns the annual star and the year animal",
        ],
      },
      {
        heading: "What actually changes at the turn",
        paragraphs: [
          "The monthly centre star advances, and with it every sector's monthly number. A sector that was quiet all month can become the one holding the monthly #5 or #2, and a sector that needed a cure may no longer need it.",
          "Annual stars do not move — only Li Chun changes those. Read the pair together: a difficult monthly star landing on a beneficial annual star is a temporary nuisance, while the same monthly star landing on an already difficult annual star is the combination worth acting on.",
        ],
      },
      {
        heading: "A five-minute monthly review",
        paragraphs: [
          "Put a recurring reminder near the sixth of each month, then check the almanac for the exact term date. Within a couple of days of the turn, walk the nine sectors and adjust.",
          "Keep the routine small enough that you actually do it. Most months need one cure moved and one sector tidied, not a redecoration.",
        ],
        list: [
          "Note the new monthly number for each sector",
          "Move or remove last month's temporary cures",
          "Leave annual cures alone until the next Li Chun",
          "Favour bedrooms and the main door if time is short",
        ],
      },
    ],
    takeaway:
      "Set reminders at the twelve major solar terms and review the monthly stars within a few days of each turn.",
  },
];
