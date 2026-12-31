/**
 * Search metadata for each guide: the title and description shown in search results, and the dates
 * the guide was first published and last changed. Titles leave room for the " | Xuan Kong" suffix.
 * Change `updated` when you change a guide's content (not for typos or code changes).
 */
export type ArticleSeo = {
  title: string;
  description: string;
  published: string;
  updated: string;
};

export const TITLE_SUFFIX = " | Xuan Kong";

const seo = (
  title: string,
  description: string,
  published = "2026-12-19",
  updated = published,
): ArticleSeo => ({ title, description, published, updated });

export const ARTICLE_SEO: Record<string, ArticleSeo> = {
  "five-elements-cycles": seo(
    "Five Elements in Feng Shui: Cycles & Colours",
    "How Wood, Fire, Earth, Metal and Water feed and control each other in Feng Shui, and how to match each element to shapes, colours and materials at home.",
  ),
  "bagua-map-floor-plan": seo(
    "Bagua Map: How to Use It on a Floor Plan",
    "Lay the Feng Shui Bagua map over your floor plan with a compass reading, find your wealth, career and relationship areas, and deal with missing corners.",
  ),
  "chi-flow-meander": seo(
    "Chi Flow in Feng Shui: Improve Energy at Home",
    "How chi moves through a home, why long corridors speed it up and clutter slows it down, and how rugs, plants and clear pathways bring back a gentle flow.",
  ),
  "bedroom-layout-deep-rest": seo(
    "Bedroom Feng Shui: Bed Position & Layout",
    "Where to put your bed in Feng Shui: the command position, a solid headboard, matching nightstands, and why to avoid mirrors facing the bed and electronics.",
  ),
  "main-entrance-mouth-of-chi": seo(
    "Front Door Feng Shui: Main Entrance Tips",
    "Feng Shui for your front door, the mouth of chi: a door that opens fully, no direct line to a back window, good light and a healthy plant to welcome energy.",
  ),
  "desk-position-focus-authority": seo(
    "Feng Shui Desk Position for Home & Office",
    "Where to place your desk in Feng Shui: a solid wall behind you, a view of the door, open space in front, and a chair facing one of your Kua directions.",
  ),
  "li-chun-annual-star-reset": seo(
    "Li Chun: When the Feng Shui Year Begins",
    "Li Chun, around 4 February, starts the Feng Shui year. What to clear beforehand, which annual flying star cures to move, and how it differs from New Year.",
  ),
  "dong-zhi-winter-solstice": seo(
    "Dong Zhi: Winter Solstice Meaning & Feng Shui",
    "Dong Zhi, the winter solstice, is when yin energy peaks. How to rest, warm the home and the North sector, what to put off, and how to plan the year ahead.",
  ),
  "qing-ming-gu-yu-spring-clearing": seo(
    "Qing Ming & Gu Yu: Spring Solar Terms Guide",
    "What the Qing Ming and Gu Yu solar terms mean: honouring ancestors, airing the home, washing windows, and tending plants in the East and Southeast.",
    "2026-12-19",
    "2026-12-20",
  ),
  "yin-yang-balance-at-home": seo(
    "Yin and Yang at Home: How to Balance a Room",
    "Learn to tell whether a room is too yin or too yang for its job, and how to correct it with light, texture and sound before you move any furniture.",
  ),
  "eight-mansions-house-sitting": seo(
    "House Facing Direction: Eight Mansions Guide",
    "How to find your house's facing and sitting direction for Eight Mansions (Ba Zhai) Feng Shui, where to take the compass reading and how to cross-check it.",
  ),
  "twelve-day-officers-guide": seo(
    "12 Day Officers of the Chinese Almanac",
    "What each of the twelve day officers in the Tong Shu means, from Establish and Remove to Open and Close, and which activities suit or do not suit each day.",
  ),
  "zodiac-clash-and-harmony": seo(
    "Chinese Zodiac Clash & Harmony Explained",
    "Which Chinese zodiac animals clash and which are in harmony, and how to use the six clashes, six harmonies and trinities to find your own good days.",
  ),
  "kitchen-stove-and-nourishment": seo(
    "Kitchen Feng Shui: Stove Placement Rules",
    "Where to put the stove in Feng Shui: away from the sink, out of direct sight of the entrance and the centre of the home, with the cook able to see the door.",
  ),
  "bathroom-drain-and-containment": seo(
    "Bathroom Feng Shui: Fixes for a Bad Location",
    "You cannot move a bathroom, but you can limit its draining effect: closed door and lid, covered drains, and Wood and Earth elements to absorb excess Water.",
  ),
  "living-room-command-seating": seo(
    "Living Room Feng Shui: Sofa & Seating Layout",
    "Arrange a living room with Feng Shui: the main sofa against a solid wall with a view of the entrance, seats in a soft triangle, and no sharp corners at seats.",
  ),
  "hallway-and-staircase-flow": seo(
    "Hallway & Staircase Feng Shui: Slow the Chi",
    "Long hallways and stairs facing the front door move chi too fast. Slow it down with light, texture, art and a visual pause at the foot of the stairs.",
  ),
  "childrens-room-study-support": seo(
    "Children's Room Feng Shui: Bed & Study Desk",
    "Feng Shui for a child's bedroom: how to separate sleep from study in a small room, where to place the bed, and why closed storage helps them settle.",
  ),
  "li-qiu-autumn-metal-consolidation": seo(
    "Li Qiu: Start of Autumn Solar Term Guide",
    "Li Qiu, the start of autumn, turns the year towards Metal. What to finish, gather and put away, and how to support the West and Northwest of your home.",
  ),
  "xia-zhi-summer-solstice-peak-fire": seo(
    "Xia Zhi: Summer Solstice Meaning & Feng Shui",
    "Xia Zhi, the summer solstice, is the peak of yang and Fire. How to use its energy without overreaching, and how to cool the South with Earth and Water.",
  ),
  "solar-terms-monthly-star-shifts": seo(
    "Monthly Flying Stars: When Do They Change?",
    "Monthly flying stars change at a solar term, not on the first of the month. See how the twelve major terms open each Feng Shui month and when to move cures.",
  ),
  "auspicious-day-to-move-house": seo(
    "Best Days to Move House: Chinese Almanac",
    "How to pick an auspicious day to move house with the Chinese almanac: which day officers suit moving in, which to avoid, and how to check your zodiac animal.",
  ),
  "wedding-date-day-officers": seo(
    "Auspicious Wedding Dates: Chinese Almanac",
    "How to choose an auspicious wedding date with the Chinese almanac: Stable, Completion and Open days, the days to avoid, and both partners' zodiac clashes.",
  ),
  "what-is-my-kua-number": seo(
    "What Is My Kua Number? How to Calculate It",
    "Work out your Kua number from your birth year and gender in four steps, with worked examples, the rule for births before Li Chun and the change from 2000.",
  ),
  "auspicious-day-to-open-a-business": seo(
    "Auspicious Days to Open a Business",
    "Choose a lucky opening date for a shop or business with the Chinese almanac: why Completion and Open days are favoured, and which day officers to avoid.",
  ),
  "auspicious-day-to-travel": seo(
    "Auspicious Days to Travel: Chinese Almanac",
    "Which days are good for travel in the Chinese almanac, which day officers advise against it, and how to use the departure hour when the date is fixed.",
  ),
  "auspicious-day-to-sign-a-contract": seo(
    "Auspicious Days to Sign a Contract",
    "The best days to sign a contract in the Chinese almanac: Full and Completion days, Stable days for long-term agreements, and the day officers to avoid.",
  ),
  "auspicious-day-for-renovation": seo(
    "Auspicious Days to Start a Renovation",
    "Pick a good day to start renovating with the Chinese almanac: Completion and Open days, when demolition is suitable, and the days to avoid groundbreaking.",
  ),
  "zodiac-clash-days-by-animal": seo(
    "Zodiac Clash Days for All 12 Animals",
    "Find the clash day for your Chinese zodiac animal, from Rat and Horse to Snake and Pig, how often it comes round, and what to leave for another day.",
  ),
  "feng-shui-month-vs-lunar-month": seo(
    "Lunar Month vs Solar Month in Feng Shui",
    "The Chinese lunar calendar sets festivals, but the solar terms set the Feng Shui year and month. See the twelve terms and why the two calendars differ.",
  ),
  "how-to-read-a-flying-star-chart": seo(
    "How to Read a Flying Star Chart",
    "Read a Feng Shui flying star chart step by step: the centre star, the fixed flight path, annual and monthly charts, and which afflicted sectors to treat first.",
    "2026-12-20",
  ),
  "chun-fen-qiu-fen-equinox-balance": seo(
    "Chun Fen & Qiu Fen: The Two Equinoxes",
    "Chun Fen and Qiu Fen are the spring and autumn equinoxes of the Chinese solar calendar. Their dates, elements and directions, and how to reset your home.",
    "2026-12-20",
  ),
  "lunar-new-year-home-preparation": seo(
    "Lunar New Year Cleaning & Decorating Guide",
    "How to prepare your home for Lunar New Year (Chinese New Year): when to clean, what to decorate with, and what to leave alone once the festival begins.",
    "2026-12-20",
  ),
  "dining-room-table-and-abundance": seo(
    "Dining Room Feng Shui: Table & Seating",
    "Feng Shui for the dining room: why round and oval tables work well, who should see the door, and how light and a clear table make meals feel welcoming.",
    "2026-12-20",
  ),
  "feng-shui-for-renters-and-small-apartments": seo(
    "Apartment Feng Shui for Renters & Studios",
    "Feng Shui for small apartments and rented homes: start with the bed, desk, rugs, lamps, plants and screens, using changes you can undo when you leave.",
    "2026-12-20",
  ),
};
