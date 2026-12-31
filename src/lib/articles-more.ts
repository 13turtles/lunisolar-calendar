import type { Article } from "./article-types";

/**
 * Fourth wave of guides: the flying star chart explained, the two equinoxes, Lunar New Year
 * preparation, the dining room and small or rented homes. Concatenated in articles.ts.
 */
export const ARTICLES_MORE: Article[] = [
  {
    slug: "how-to-read-a-flying-star-chart",
    title: "How to Read a Flying Star Chart",
    category: "Basics",
    cn: "飛星",
    excerpt:
      "The nine-square chart looks like a puzzle until you know its three rules: one centre star, a fixed flight path and a simple good-or-afflicted rating.",
    points: [
      "The centre star sets the whole grid; the other eight follow in a fixed order",
      "Annual stars change at Li Chun, monthly stars at each major solar term",
      "Read each star together with its sector's element, then act on the afflicted ones first",
    ],
    promise:
      "A plain-language method for reading the annual and monthly flying star charts and knowing what to do with them.",
    intro:
      "A flying star chart is a three-by-three grid, one square for each compass sector of your home, with a number from one to nine in every square. It reads as a code at first glance. It is really one number and a path.",
    sections: [
      {
        heading: "Rule one: the centre star sets the grid",
        paragraphs: [
          "Each chart starts with a single number placed in the centre square. That number is the centre star for the period you are reading: the year for an annual chart, the month for a monthly one.",
          "The annual centre star counts down by one every year and returns to nine after one. So a year with a centre star of one is followed by a year with a centre star of nine. Once you know the centre, the other eight squares are fixed.",
        ],
      },
      {
        heading: "Rule two: the stars fly in a fixed path",
        paragraphs: [
          "From the centre, the numbers are placed in ascending order along the same route every time: Northwest, West, Northeast, South, North, Southwest, East and finally Southeast. This is the path that gives the system its name.",
          "A quick check on any chart: if the centre is one, the Northwest square is two, the West is three, and so on up to nine in the Southeast. You never have to memorise a chart, only the route.",
        ],
        list: [
          "Centre, then Northwest, West, Northeast",
          "South, North, Southwest, East, Southeast",
          "Each step adds one; after nine the count returns to one",
        ],
      },
      {
        heading: "Rule three: rate each star, then each sector",
        paragraphs: [
          "Every star has a nature. Stars one, four, six, eight and nine are generally helpful. Stars two and five are the heavy ones, linked with illness and obstruction, and star three with quarrels and disputes. Star seven is read as leaks, theft and cashflow trouble. The ratings used by the Flying Stars page of this site follow the same scheme.",
          "Then look at the element of the sector the star lands in. A star sitting in a sector whose element feeds it is stronger; one sitting in a sector that controls it is held in check. This is the same productive and controlling cycle used for every other Feng Shui remedy.",
        ],
      },
      {
        heading: "Annual versus monthly charts",
        paragraphs: [
          "The annual chart is the background for the year. It changes at Li Chun, around 4 February, not at Chinese New Year. The monthly chart is a smaller layer on top, and it changes at each of the twelve major solar terms.",
          "Use the annual chart to decide where to place cures once a year. Use the monthly chart only for short-term adjustments, such as avoiding a noisy project in the sector holding star five this month.",
        ],
      },
      {
        heading: "What to do with a chart",
        paragraphs: [
          "Start with the afflicted stars and leave the helpful ones for later. Place the cure for the five and the two first, calm the three, and only then think about activating the eight or the nine with light and daily use.",
          "A chart is a weather forecast, not a verdict. Most homes have a mix of strong and weak sectors in any year, and the point is to put quiet, rarely used rooms over the afflicted squares and active rooms over the helpful ones.",
        ],
        list: [
          "Place a compass reading of your home on the grid before applying any star",
          "Cure afflicted sectors with the element that weakens the star",
          "Avoid renovation, drilling and loud work in the sector holding star five",
          "Keep activations simple: light, use and movement",
        ],
      },
    ],
    takeaway:
      "Find the centre star, fly the others in order, rate each against its sector, then cure the afflicted squares first.",
  },
  {
    slug: "chun-fen-qiu-fen-equinox-balance",
    title: "Chun Fen and Qiu Fen: Living the Equinox Balance",
    category: "Solar Terms",
    cn: "二分",
    excerpt:
      "Day and night are equal twice a year. The two equinoxes are the almanac's moments for balance, review and a gentle reset.",
    points: [
      "Chun Fen falls around 20 March, Qiu Fen around 22 or 23 September",
      "Chun Fen is Wood at its peak in the East; Qiu Fen is Metal at its peak in the West",
      "Favour review, repair and evening-up rather than launching or dismantling",
    ],
    promise:
      "What the spring and autumn equinoxes mean in the Feng Shui calendar and which household actions suit each one.",
    intro:
      "Of the twenty-four solar terms, two mark the days when daylight and night are equal. Chun Fen, the spring equinox, and Qiu Fen, the autumn equinox, sit exactly halfway between a solstice and the next one, and the almanac treats them as moments to even things up.",
    sections: [
      {
        heading: "What the equinoxes are",
        paragraphs: [
          "Chun Fen falls around 20 March and sits in the middle of the Rabbit month, the second month of the Feng Shui year. Qiu Fen falls around 22 or 23 September and sits in the middle of the Rooster month. Fen means division or halving: the term splits the season in two.",
          "Because day and night are equal, yin and yang are in balance for a short time. The solstices are the peaks and troughs of the year; the equinoxes are the crossing points between them.",
        ],
      },
      {
        heading: "Chun Fen: Wood at its height",
        paragraphs: [
          "The spring equinox is the middle of the Wood season. The East sector, the Wood element and the life areas of family and health are all strongest now, so this is a good moment to look after them.",
          "Tend plants in the East of the home, repair what broke over winter, and review the intentions you set at Li Chun six weeks earlier. The growth is under way; this is the time to check that it is going where you meant.",
        ],
        list: [
          "Repot, prune and feed plants, especially in the East and Southeast",
          "Fix anything dripping, sticking or squeaking",
          "Reread your Li Chun intentions and adjust one of them",
        ],
      },
      {
        heading: "Qiu Fen: Metal and the harvest",
        paragraphs: [
          "The autumn equinox is the middle of the Metal season, when the year turns from growth to gathering in. The West and Northwest sectors, and the life areas of children and mentors, are the focus.",
          "Sort, edit and finish. Clear out the cupboards before winter, polish metal objects, settle outstanding accounts and complete the projects that were started in spring. Metal is the element of precision, so tidy edges suit it.",
        ],
        list: [
          "Declutter wardrobes, files and the West and Northwest corners",
          "Polish brass, silver and metal fixtures",
          "Close out one unfinished project instead of starting another",
        ],
      },
      {
        heading: "Choosing the day itself",
        paragraphs: [
          "The equinox is a seasonal marker, not a lucky day by itself. Check the day officer for the date you plan to act on. An Open or Completion day suits a fresh start or a finish, while a Close or Danger day is better kept for quiet tasks.",
          "If the equinox falls on a poor day, use the days around it. The whole fortnight leading into each term works as its own season.",
        ],
      },
    ],
    takeaway:
      "At Chun Fen tend and review what is growing; at Qiu Fen sort and finish what has grown. Use the day officer to choose the exact date.",
  },
  {
    slug: "lunar-new-year-home-preparation",
    title: "Preparing Your Home for Lunar New Year",
    category: "New Year",
    cn: "新年",
    excerpt:
      "Clean first, then decorate: a practical order of work for the weeks before the lunar festival, and what is traditionally left alone once it begins.",
    points: [
      "Clean and repair before New Year, not during the first days",
      "Red, light and fresh flowers are the main decorations",
      "Settle accounts and set the household right before the first day",
    ],
    promise:
      "A checklist for the weeks before Lunar New Year: what to clean, what to decorate, and what to leave until the festival is over.",
    intro:
      "Lunar New Year follows the moon and falls between 21 January and 20 February. The customs around it are practical ones: finish the old year's work, make the house bright, and enter the festival with nothing left over.",
    sections: [
      {
        heading: "Know which new year you are preparing for",
        paragraphs: [
          "Lunar New Year is a festival, not the start of the Feng Shui year. The year used for flying stars, pillars and Kua numbers begins at Li Chun, around 4 February, so in some years the festival comes first and in others it comes after. Prepare the home for the festival, then update the cures and stars at Li Chun.",
          "In 2027 the festival falls on Saturday 6 February, two days after Li Chun, so both preparations fit into a single fortnight.",
        ],
      },
      {
        heading: "Weeks before: clean and repair",
        paragraphs: [
          "Traditional homes do the big clean in the days before the festival, because sweeping or washing during the first days is said to sweep the year's luck out of the door. Treat this as a fortnight project, not a weekend.",
          "Start at the top and the back of the home and work toward the front door. Wash windows, clear gutters and cupboards, mend what is broken and pay or return what you owe.",
        ],
        list: [
          "Wash windows and wipe light fittings so the house is bright",
          "Throw away or donate what you did not use in the year",
          "Repair taps, doors, handles and anything that leaks",
          "Settle small debts and return borrowed items",
        ],
      },
      {
        heading: "Days before: decorate",
        paragraphs: [
          "Red is the colour of the festival, and the decorations are mostly red and gold. Hang paired couplets on the door frame, place a bowl of tangerines or oranges, and bring in fresh flowers, with plum, peach and narcissus all common choices.",
          "Keep the entrance clear, bright and tidy, because it is where the year's energy enters. Add one good light to the entrance if it is dim.",
        ],
        list: [
          "Red couplets or a red paper cut-out at the front door",
          "A bowl of tangerines or oranges in the living room",
          "Fresh flowers in the wealth (Southeast) sector",
          "A full set of working lights at the entrance and in the hall",
        ],
      },
      {
        heading: "During the festival: leave things alone",
        paragraphs: [
          "Many households avoid sweeping, taking out the rubbish, using scissors or knives for non-cooking tasks and washing hair on the first day. The reasoning is symbolic: do not cast out the new year's luck.",
          "Whether or not you follow every custom, the principle is easy to keep: finish the heavy work beforehand, and spend the festival on people, food and rest.",
        ],
      },
      {
        heading: "Li Chun: reset the stars",
        paragraphs: [
          "Li Chun is the day for the practical Feng Shui: remove last year's cures, place the new annual ones and set your intentions for the year. In 2027 that is Thursday 4 February, just before the festival. In years when New Year comes early, do it once the festival is over.",
        ],
      },
    ],
    takeaway:
      "Clean and repair before the festival, decorate in red and light, leave things alone during it, and reset the stars at Li Chun.",
  },
  {
    slug: "dining-room-table-and-abundance",
    title: "Dining Room Feng Shui: Table, Seating and Abundance",
    category: "Room Guides",
    cn: "餐",
    excerpt:
      "The table is where a household gathers and eats. Shape, seating and light decide whether the room feels nourishing or rushed.",
    points: [
      "Round and oval tables soften corners and encourage conversation",
      "Seat people with a view of the door and no sharp edge pointing at them",
      "Keep the table clear and give it a warm, even light",
    ],
    promise:
      "How to choose and arrange a dining table, seating and lighting so the room supports the family and its meals.",
    intro:
      "In Feng Shui the dining table stands for nourishment and for the way a household shares what it has. A table that is cluttered, dim or squeezed into a corner works against both.",
    sections: [
      {
        heading: "Choose the shape and size",
        paragraphs: [
          "A round or oval table has no corners, so energy circulates and everyone is equal. A rectangular table works well too, if there is room to walk around it and the corners are rounded.",
          "Pick a size that fits the room. As a rule of thumb, leave about a metre between the table edge and the wall or other furniture, so that chairs can be pulled out and people can pass behind them.",
        ],
      },
      {
        heading: "Arrange the seating",
        paragraphs: [
          "Place the chairs so that the main seat has a view of the doorway without sitting directly in line with it. This is the same command position used in living rooms and offices, and it makes people feel at ease.",
          "Avoid a sharp corner or a beam pointing at a seat. If you cannot move the table, place a plant or a tablecloth to soften the edge.",
        ],
        list: [
          "The main seat sees the door but is not directly in line with it",
          "No chair with its back to a window or an open doorway",
          "Equal chairs for everyone; do not leave one wobbly or damaged",
        ],
      },
      {
        heading: "Light, mirror and the surface",
        paragraphs: [
          "Use a warm, even light over the table. A pendant lamp hung low enough to light the surface, but not so low that it blocks sight lines, suits most rooms.",
          "A mirror on a dining room wall is traditionally said to double what it reflects, which is why people hang one facing the table to represent plenty. Make sure it shows food and people, not a cluttered corner or the front door.",
          "Keep the table surface for eating. A bowl of fruit in the centre is a classic symbol of abundance, but a stack of post and chargers is not.",
        ],
      },
      {
        heading: "Elements and position in the home",
        paragraphs: [
          "The dining room is a place of Earth and Metal: stable, round and gathering. Warm earth tones, ceramic bowls and metal serving dishes all suit it.",
          "If the room is also in a sector with a heavy star for the year, use the table more often rather than less. Regular use keeps energy moving, and eating there together is the simplest remedy.",
        ],
      },
    ],
    takeaway:
      "Choose a rounded, well-lit table, seat people with a view of the door, and keep the surface clear for meals.",
  },
  {
    slug: "feng-shui-for-renters-and-small-apartments",
    title: "Feng Shui for Renters and Small Apartments",
    category: "Room Guides",
    cn: "租",
    excerpt:
      "You cannot move walls or the front door, but you can change what you see, where you sleep and how the space flows.",
    points: [
      "Start with what you can move: bed, desk, rugs, lamps, plants",
      "Use a screen or shelf to separate sleep, work and the door in a studio",
      "Reversible fixes are as valid as permanent ones",
    ],
    promise:
      "Practical, damage-free Feng Shui for rented and small homes: where to place the bed, desk and sofa and how to divide one room into zones.",
    intro:
      "Feng Shui advice often assumes you can knock a wall down or relocate a door. In a rental or a studio you cannot, and you do not need to. The most effective changes are about placement, light and what you keep.",
    sections: [
      {
        heading: "Sort out what you can control",
        paragraphs: [
          "Make a list of what can move in your home: furniture, rugs, lamps, plants, curtains and art. Everything on it can be changed without touching a wall, and nearly every classical remedy can be done with these items.",
          "Do not worry about the parts that are fixed, such as the position of the front door or the kitchen. Treat them as the starting point and work around them.",
        ],
      },
      {
        heading: "Place the bed first",
        paragraphs: [
          "Put the bed in the command position: with a solid wall behind the headboard, a view of the door and no direct line from the door to the bed. A studio often forces compromises, so the wall behind the head matters most.",
          "If the bed is in line with the door, move it diagonally or place a low shelf, a screen or a bench at the foot to break the line.",
        ],
      },
      {
        heading: "Divide one room into zones",
        paragraphs: [
          "When a single room holds sleep, work and meals, separate them with furniture rather than walls. An open bookcase, a folding screen or a curtain on a ceiling track can mark each zone without any fixing.",
          "Make sure the desk does not face the bed, and cover or close the work area at night. This keeps sleep yin and work yang, even in the same room.",
        ],
        list: [
          "Bed: behind a screen or bookshelf, away from the entrance",
          "Desk: facing the room, back to a wall where possible",
          "Sofa or seating: positioned with a view of the door",
          "A rug under each zone helps the eye see it as a separate space",
        ],
      },
      {
        heading: "Improve the entrance without altering it",
        paragraphs: [
          "If the door opens straight onto a window or a long corridor, place a plant, a console table or a small screen to slow the flow. Keep the first view clear and bright, with a hook or tray for keys and shoes so that they do not pile up.",
          "Good light matters more than size. Replace a cold bulb, wipe the lamp shades and add a lamp near the door so that you come home to a bright space.",
        ],
      },
      {
        heading: "Keep less, move it often",
        paragraphs: [
          "In a small home, clutter is the main cause of stagnant energy. Store out of season items out of sight, keep floors and surfaces clear, and give every object a place.",
          "Open a window for a few minutes each day. Fresh air is a free and fully reversible cure.",
        ],
      },
    ],
    takeaway:
      "Work with what moves: put the bed in the command position, divide zones with furniture, and keep the entrance and surfaces clear.",
  },
];
