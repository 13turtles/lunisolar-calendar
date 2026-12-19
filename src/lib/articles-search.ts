import type { Article } from "./article-types";

/**
 * Practical guides that answer questions people search for. Their day-officer advice repeats
 * the lists the almanac itself uses, so the guides and the daily readings never disagree.
 */
export const ARTICLES_SEARCH: Article[] = [
  {
    slug: "auspicious-day-to-move-house",
    title: "Choosing an Auspicious Day to Move House",
    category: "Basics",
    cn: "遷",
    excerpt:
      "Which day officers suit moving in, which ones to avoid, and how your own zodiac animal changes the answer.",
    read: "5 min",
    points: [
      "Stable is the day officer the almanac lists for moving in and installing furniture",
      "Establish and Initiate days list moving house as a day to avoid",
      "Check that the day does not clash with your own zodiac animal",
    ],
    promise:
      "A short method for picking a moving day from the almanac: the officer first, your zodiac animal second, a good hour third.",
    intro:
      "A moving date is chosen the same way as any other almanac date: read the day officer, check it against your own animal, then pick an hour. This guide shows the order and what each step rules out.",
    sections: [
      {
        heading: "Start with the day officer",
        paragraphs: [
          "The twelve day officers repeat in a cycle, and each lists activities it supports and activities it does not. For moving in, the almanac points to Stable days, which are described as anchored, fixed energy that locks intentions in. Installing furniture and signing long-term agreements are listed on the same days.",
          "Two officers list moving house as a day to avoid: Establish, where energy rises but is unstable, and Initiate, which is about holding firm and guarding what you have. Destruction, Danger and Close days are rated as caution days overall, so most households skip them for a move.",
        ],
        list: [
          "Favoured for moving in: Stable",
          "Avoid for moving house: Establish, Initiate",
          "Caution days to skip if you can: Destruction, Danger, Close",
        ],
      },
      {
        heading: "Then check your own zodiac animal",
        paragraphs: [
          "A day can be favourable in general and still clash with your animal. Each animal has one clash animal, six positions away on the zodiac wheel. If the day's animal is your clash animal, choose another date, or keep the day only for low-stakes tasks.",
          "On a household move, the person who carries the most responsibility, usually the main earner or the one who signs, is the one whose animal is checked first. If several people matter equally, look for a day that clashes with none of them.",
        ],
      },
      {
        heading: "Pick the hour, then the order of the day",
        paragraphs: [
          "When the best day is not available, a good hour on an ordinary day is the traditional fallback. The day reading shows which two-hour periods are favourable. Aim to be carrying the first things through the door in one of them.",
          "One common custom is to bring in light, symbolic items first, such as a lamp, a plant or a kettle, and leave the heavy furniture for later in the same day. Open the windows before anything else, so air moves through the empty rooms.",
        ],
      },
      {
        heading: "What this cannot decide",
        paragraphs: [
          "Practical limits often decide a move: the lease end, the removal company and the weather. If the ideal date is out of reach, use the order above to choose the least bad option, not to delay a move you cannot delay.",
          "Schools differ on how much weight a moving date carries compared with the house's own orientation and the stars of the year, so treat this as one input among several.",
        ],
      },
    ],
    takeaway:
      "Look for a Stable day, avoid Establish and Initiate, rule out your clash animal, and enter the home in a good hour.",
  },
  {
    slug: "wedding-date-day-officers",
    title: "Choosing a Wedding Date by the Day Officers",
    category: "Basics",
    cn: "婚",
    excerpt:
      "Stable, Completion and Open days are the ones the almanac lists for weddings. Remove, Destruction and Close are the ones to skip.",
    read: "5 min",
    points: [
      "Stable, Completion and Open list weddings as a good activity",
      "Remove, Destruction and Close list weddings as a day to avoid",
      "Check both partners' zodiac animals against the day",
    ],
    promise:
      "Which days of the Chinese almanac list weddings as favourable, which ones to avoid, and how to compare two zodiac animals.",
    intro:
      "Chinese almanacs rate every day for weddings through the day officer, and many couples then check the zodiac animals of both partners. This guide shows the three steps and what each one rules out.",
    sections: [
      {
        heading: "Which officers list weddings",
        paragraphs: [
          "Three of the twelve day officers list weddings among their good activities. Stable days are anchored, fixed energy that locks intentions in. Completion days are described as the point where things come to fruition and are one of the finest days of the cycle. Open days are bright and expansive, and doors open.",
          "Three others list weddings as a day to avoid: Remove, which is about clearing away what is stagnant, Destruction, the clash day where structures break down, and Close, which is about sealing and turning inward.",
        ],
        list: [
          "Favoured for weddings: Stable, Completion, Open",
          "Avoid for weddings: Remove, Destruction, Close",
          "The other six officers neither favour nor forbid weddings",
        ],
      },
      {
        heading: "Compare both partners' animals",
        paragraphs: [
          "Write down the zodiac animal of each partner and check the day's animal against both. A day that clashes with either animal is normally set aside, however well rated the officer is.",
          "Where the day's animal harmonises with one of yours, or belongs to the same trinity, that is read as a bonus. It is not required, and it should not push you towards a day that fails the officer check.",
        ],
      },
      {
        heading: "Look at the month and the year",
        paragraphs: [
          "Almanacs also read the month pillar and the stars of the year. This site shows the month and day pillars, and the flying stars for the year, so you can see them beside the officer for each day of the calendar.",
          "Because schools differ on how to weigh these layers, ask your family or teacher if there is a custom you are expected to follow. The officer and animal checks are the common core.",
        ],
      },
      {
        heading: "Choosing the hour",
        paragraphs: [
          "Once the day is set, the ceremony or the key moment, such as the exchange of vows or the tea ceremony, is placed in a favourable two-hour period. The daily reading shows these hours.",
          "If the venue only allows one fixed time, treat the hour as a bonus and rely on the day check.",
        ],
      },
    ],
    takeaway:
      "Choose a Stable, Completion or Open day that clashes with neither partner's animal, and place the key moment in a good hour.",
  },
  {
    slug: "what-is-my-kua-number",
    title: "What Is My Kua Number? How It Is Calculated",
    category: "Basics",
    cn: "卦",
    excerpt:
      "The Kua number comes from your birth year in the solar calendar and your gender. The calculation takes four steps.",
    read: "4 min",
    points: [
      "Use your solar birth year: before Li Chun (about 4 February) use the previous year",
      "Reduce the last two digits to a single digit",
      "Men use 10 minus that digit and women add 5, with different constants from 2000",
      "A result of 5 becomes 2 for men and 8 for women",
    ],
    promise:
      "The four-step calculation of the Eight Mansions Kua number, with worked examples and the East and West groups.",
    intro:
      "Your Kua number is a single digit from 1 to 9 that places you in the East or West group of the Eight Mansions system. You can calculate it by hand in under a minute, or use the calculator on this site.",
    sections: [
      {
        heading: "Step 1: find your solar birth year",
        paragraphs: [
          "The Kua number follows the solar year, which starts at Li Chun, around 4 February. If you were born in January or in early February before Li Chun, use the previous year as your birth year.",
        ],
      },
      {
        heading: "Step 2: reduce the last two digits",
        paragraphs: [
          "Take the last two digits of that year and add them together. If the result has two digits, add those together again until one digit remains. For 1985, the digits 8 and 5 give 13, and 1 and 3 give 4.",
        ],
      },
      {
        heading: "Step 3: apply the formula for your gender",
        paragraphs: [
          "For people born from 1900 to 1999, men subtract the digit from 10 and women add 5. For people born from 2000, men subtract the digit from 9 and women add 6. If the result is above 9, subtract 9.",
          "A man born in 1985 gets 10 minus 4, which is 6. A woman born in 1990 has the digit 9, and 9 plus 5 is 14, and 14 minus 9 is 5. A man born in 2005 has the digit 5, and 9 minus 5 is 4.",
        ],
      },
      {
        heading: "Step 4: replace a 5",
        paragraphs: [
          "In this system there is no Kua 5. A man whose result is 5 uses 2, and a woman whose result is 5 uses 8. The woman in the example above therefore has Kua 8.",
        ],
        list: ["East group: Kua 1, 3, 4 and 9", "West group: Kua 2, 6, 7 and 8"],
      },
      {
        heading: "What to do with the number",
        paragraphs: [
          "The Kua number is used to find your four supportive and four draining compass directions, which in turn guide where to sit, work and sleep. The Kua calculator on this site does all four steps and shows the directions.",
          "Schools differ in details, including whether to change the year at Li Chun and how to read the directions, so use your Kua as one guide among several.",
        ],
      },
    ],
    takeaway:
      "Use the solar birth year, reduce two digits to one, apply the male or female formula, and swap a 5 for 2 or 8.",
  },
  {
    slug: "auspicious-day-to-open-a-business",
    title: "Choosing an Auspicious Day to Open a Business",
    category: "Basics",
    cn: "開",
    excerpt:
      "Completion and Open are the day officers that list opening a business. Remove, Initiate, Destruction and Close are the ones to skip.",
    read: "5 min",
    points: [
      "Completion and Open list opening a business as a good activity",
      "Establish suits starting a new venture, but its energy is unstable",
      "Remove, Initiate, Destruction and Close list opening a business as a day to avoid",
      "Check your own zodiac animal, and the owner's first",
    ],
    promise:
      "Which days of the Chinese almanac list opening a business as favourable, which to skip, and how to choose the hour.",
    intro:
      "Opening day is the first day a business meets the public, so almanacs treat it as an important date. The method has three steps: read the day officer, check the owner's zodiac animal, and choose a good hour.",
    sections: [
      {
        heading: "Which day officers list opening a business",
        paragraphs: [
          "Two of the twelve day officers list opening a business among their good activities. Completion is where things come to fruition and is described as one of the finest days of the cycle. Open is bright and expansive chi, where doors open.",
          "Establish does not list opening a business, but it does list starting a new venture. Its energy rises but is unstable, so it suits a first step, such as registering the business or placing the first order, better than the public opening.",
        ],
        list: [
          "Favoured for opening a business: Completion, Open",
          "Favoured for starting a new venture: Establish",
          "Avoid for opening a business: Remove, Initiate, Destruction, Close",
        ],
      },
      {
        heading: "Why the other four are skipped",
        paragraphs: [
          "Remove is about clearing away what is stagnant, so it suits clearing and settling debts, not opening. Initiate is about holding firm and guarding what you have. Destruction is the clash day, where structures break down, and Close is about sealing and turning inward.",
          "The remaining officers, Full, Balance, Stable, Danger and Receive, neither favour nor forbid opening in the almanac's lists. Danger is rated a caution day overall, so most owners skip it anyway.",
        ],
      },
      {
        heading: "Check the owner's animal, then the hour",
        paragraphs: [
          "Look up the zodiac animal of the owner, or of each partner. If the day's animal is the owner's clash animal, choose another date, even when the officer is Completion or Open.",
          "Then choose a favourable two-hour period for the ribbon cutting or the first sale. The daily reading shows these hours. If the premises only open at a fixed time, treat the hour as a bonus and rely on the day check.",
        ],
      },
      {
        heading: "Preparing the day before",
        paragraphs: [
          "Clean the premises thoroughly, open the windows, and check that the entrance is clear and well lit. The main entrance guide on this site explains why the door matters so much.",
          "Practical deadlines come first: a lease, a licence or a supplier's schedule can rule out an ideal date. In that case use the order above to choose the least bad option, and do not delay a launch you cannot delay.",
        ],
      },
    ],
    takeaway:
      "Open on a Completion or Open day that does not clash with the owner's animal, and cut the ribbon in a good hour.",
  },
  {
    slug: "auspicious-day-to-travel",
    title: "Choosing an Auspicious Day to Travel",
    category: "Basics",
    cn: "行",
    excerpt:
      "Establish, Full, Completion and Open list travel as good. Stable, Initiate, Destruction, Danger and Close are the days to avoid.",
    read: "4 min",
    points: [
      "Establish, Full, Completion and Open list travel as a good activity",
      "Stable, Initiate, Destruction, Danger and Close list travel as a day to avoid",
      "Check the traveller's clash animal, and use the departure hour as a fallback",
    ],
    promise:
      "Which Chinese almanac days suit setting out on a journey, which to avoid, and what to do when the dates are fixed.",
    intro:
      "Travel is one of the most common reasons people open an almanac. The day officer gives a first answer, the traveller's zodiac animal gives a second, and the departure hour is the last adjustment.",
    sections: [
      {
        heading: "The four days that favour travel",
        paragraphs: [
          "Establish, Full, Completion and Open all list travel among their good activities. Establish is about beginnings, Full is abundance at its peak, Completion is where things come to fruition, and Open is bright and expansive chi.",
        ],
        list: [
          "Favoured for travel: Establish, Full, Completion, Open",
          "Avoid for travel: Stable, Initiate, Destruction, Danger, Close",
          "Neither favoured nor forbidden: Remove, Balance, Receive",
        ],
      },
      {
        heading: "The five days to avoid",
        paragraphs: [
          "Stable days anchor energy in place, so the almanac lists travel as unsuitable. Initiate is about holding firm, and Close is about turning inward. Destruction and Danger are both rated caution days overall, and Danger also lists water activities, climbing and risk-taking as days to avoid.",
        ],
      },
      {
        heading: "Your clash animal and the departure hour",
        paragraphs: [
          "Check the zodiac animal of each traveller against the day. A day that clashes with a traveller's animal is normally set aside for a long journey, however well the officer is rated.",
          "Within the day, the departure is placed in a favourable two-hour period. The daily reading shows these periods, and the moment you leave home counts more than the time you reach the airport or the station.",
        ],
      },
      {
        heading: "When the dates are fixed",
        paragraphs: [
          "Flights, leave and events often fix the date. If the departure day is on the avoid list, compare it with the other days you could realistically leave, and at least depart in a good hour.",
          "Treat this as one input among several. The weather, the route and your own health matter more than any almanac rating.",
        ],
      },
    ],
    takeaway:
      "Set out on an Establish, Full, Completion or Open day that does not clash with any traveller, and leave in a good hour.",
  },
  {
    slug: "auspicious-day-to-sign-a-contract",
    title: "Choosing an Auspicious Day to Sign a Contract",
    category: "Basics",
    cn: "約",
    excerpt:
      "Full and Completion list signing contracts, and Stable suits long-term agreements. Remove, Destruction and Danger are the days to avoid.",
    read: "4 min",
    points: [
      "Full and Completion list signing contracts as a good activity",
      "Stable suits long-term agreements",
      "Remove, Destruction and Danger list leases, contracts or deals as days to avoid",
    ],
    promise:
      "Which Chinese almanac days suit signing a lease, a contract or a deal, and which ones to move to another date.",
    intro:
      "A signature fixes terms for months or years, so the day it is made carries weight in the almanac. The day officer tells you which kind of agreement suits the day, and your zodiac animal tells you whether it suits you.",
    sections: [
      {
        heading: "Days that favour signing",
        paragraphs: [
          "Full and Completion both list signing contracts as a good activity. Full is abundance at its peak, and Completion is where things come to fruition. Stable lists long-term agreements, which makes it the day many people choose for a lease or a partnership.",
          "Balance lists negotiation, but not signing. It is a good day to settle the terms, and a better one to sign on a later Full, Stable or Completion day.",
        ],
        list: [
          "Favoured for signing: Full, Completion",
          "Favoured for long-term agreements: Stable",
          "Favoured for negotiating: Balance",
        ],
      },
      {
        heading: "Days to move the signature",
        paragraphs: [
          "Remove lists signing long-term leases as a day to avoid, because it is about clearing away rather than binding. Destruction lists contracts as a day to avoid, and Danger lists signing deals.",
          "If the date is fixed by a deadline, sign on the nearest good day before it if the other side allows, and treat the fixed date as a formality.",
        ],
        list: [
          "Avoid for leases: Remove",
          "Avoid for contracts: Destruction",
          "Avoid for deals: Danger",
        ],
      },
      {
        heading: "Whose animal to check",
        paragraphs: [
          "Check the zodiac animal of the person who signs and carries the risk. For a company, that is usually the director who signs, and for a couple buying a home, it is both of them.",
          "If the day's animal is the signer's clash animal, choose another date or have another authorised person sign. The zodiac clash guide on this site explains the pairs.",
        ],
      },
      {
        heading: "What this cannot do",
        paragraphs: [
          "The almanac does not replace reading the contract. A good day does not repair bad terms, and a bad day does not spoil good ones.",
          "Nothing here is legal or financial advice. Take advice before you sign anything that matters.",
        ],
      },
    ],
    takeaway:
      "Sign on a Full or Completion day, or on a Stable day for a long-term agreement, and keep your clash animal away from the pen.",
  },
  {
    slug: "auspicious-day-for-renovation",
    title: "Choosing an Auspicious Day to Start a Renovation",
    category: "Basics",
    cn: "修",
    excerpt:
      "Completion and Open list renovation, while Destruction lists demolition. Several days list groundbreaking as one to avoid.",
    read: "5 min",
    points: [
      "Completion and Open list renovation as a good activity",
      "Destruction lists demolition as good, but lists renovation as a day to avoid",
      "Establish, Balance, Receive and Open list groundbreaking as a day to avoid",
    ],
    promise:
      "Which Chinese almanac days suit renovation, demolition and groundbreaking, and why they are treated as different jobs.",
    intro:
      "A renovation is not one job but several, and the almanac gives each its own days. Taking things out, building new and breaking ground are separated, so one project often uses three different dates.",
    sections: [
      {
        heading: "Renovating: building and repairing",
        paragraphs: [
          "Completion and Open list renovation among their good activities. Balance lists paving and flooring and routine maintenance, and Stable lists installing furniture. These are the days to start the main work and to finish it.",
          "Destruction lists renovation as a day to avoid, even though it lists demolition as good. That makes it a day for taking things out, not for putting things in.",
        ],
        list: [
          "Favoured for renovation: Completion, Open",
          "Favoured for paving and flooring: Balance",
          "Favoured for installing furniture: Stable",
          "Avoid for renovation: Destruction",
        ],
      },
      {
        heading: "Demolition and taking things out",
        paragraphs: [
          "Destruction is the clash day, where structures break down, and the almanac lists demolition, ending what no longer serves and removing old fixtures as good. Completion lists demolition as a day to avoid, because it is about things coming together.",
          "That gives a natural order for a project: remove the old on a Destruction day, and begin the new on a Completion or Open day.",
        ],
      },
      {
        heading: "Groundbreaking and digging",
        paragraphs: [
          "Four officers list groundbreaking as a day to avoid: Establish, Balance, Receive and Open. Establish also lists digging wells as a day to avoid. A project that needs real groundwork therefore needs a different date from the one chosen for the interior.",
          "For a typical home renovation without groundwork, this rule rarely applies, but it matters for extensions, foundations and garden works.",
        ],
        list: ["Avoid for groundbreaking: Establish, Balance, Receive, Open"],
      },
      {
        heading: "Check the household",
        paragraphs: [
          "Check the zodiac animal of the person who decides on the work, and ask that the day does not clash with them. For a family home, look for a day that clashes with no one in the household.",
          "Practical limits come first: the contractor's schedule, the weather and permits. Use the day officer to choose between the dates that are possible, not to wait for a perfect one.",
        ],
      },
    ],
    takeaway:
      "Take out the old on a Destruction day, start the new on a Completion or Open day, and keep groundbreaking away from the four days that forbid it.",
  },
  {
    slug: "zodiac-clash-days-by-animal",
    title: "Zodiac Clash Days: What Each Animal Should Watch",
    category: "Basics",
    cn: "沖",
    excerpt:
      "Each of the twelve animals clashes with exactly one other. Here is the full list, how often a clash day comes round, and how to use it.",
    read: "4 min",
    points: [
      "Each animal has exactly one clash animal, six positions away on the wheel",
      "The day's animal repeats every twelve days, so a clash day returns every twelve days",
      "Clash days suit routine work, not big decisions",
    ],
    promise:
      "All twelve zodiac clash pairs in one place, with a plain way to use them when you read the almanac.",
    intro:
      "The daily reading on this site names the animal of the day and the animal it clashes with. This guide lists every pair, so you can find your own at a glance and decide what to do about it.",
    sections: [
      {
        heading: "The twelve clash pairs",
        paragraphs: [
          "The twelve animals sit on a wheel, and each one clashes with the animal directly opposite. Six pairs result, and each person has one clash animal. The list below gives both directions.",
        ],
        list: [
          "Rat clashes with Horse, and Horse with Rat",
          "Ox clashes with Goat, and Goat with Ox",
          "Tiger clashes with Monkey, and Monkey with Tiger",
          "Rabbit clashes with Rooster, and Rooster with Rabbit",
          "Dragon clashes with Dog, and Dog with Dragon",
          "Snake clashes with Pig, and Pig with Snake",
        ],
      },
      {
        heading: "How often it comes round",
        paragraphs: [
          "Each day carries one animal, and the animals repeat in the same order every twelve days. A clash day for you therefore comes round every twelve days, two or three times in a month.",
          "It is not a rare event, and that is why almanacs treat it as a small adjustment and not as a disaster.",
        ],
      },
      {
        heading: "What to do on your clash day",
        paragraphs: [
          "Use the day for routine tasks, repairs, exercise and administration. Move anything you cannot easily undo, such as a signature, a purchase or a first date, to the day before or after.",
          "If the day cannot be moved, it is sensible to slow down, prepare the decision a day earlier, and double-check details instead of cancelling.",
        ],
      },
      {
        heading: "Reading it with the rest of the day",
        paragraphs: [
          "The clash is one layer. Read the day officer first, then check whether the day's animal is your clash animal, your harmony partner or neither. The existing zodiac guide on this site explains harmonies and trinities.",
          "Some almanacs also mark clash years for each animal. The daily reading here shows day clashes only, so check your teacher or almanac if the year matters to you.",
        ],
      },
    ],
    takeaway:
      "Know your clash animal, expect its day every twelve days, and keep irreversible decisions off it.",
  },
  {
    slug: "feng-shui-month-vs-lunar-month",
    title: "The Feng Shui Month vs the Lunar Month",
    category: "Solar Terms",
    cn: "節",
    excerpt:
      "The Chinese almanac changes year at Li Chun and month at a solar term, not at the new moon. Here is the list of twelve and why it matters.",
    read: "5 min",
    points: [
      "The Feng Shui year starts at Li Chun, around 4 February, not at the lunar new year",
      "Each Feng Shui month starts at one of twelve major solar terms",
      "The lunar month is used for festivals and dates, the solar month for pillars and stars",
    ],
    promise:
      "Why Chinese New Year and Li Chun are different dates, and the twelve solar terms that open each Feng Shui month.",
    intro:
      "The almanac uses two calendars side by side. The lunar calendar follows the moon and sets festivals. The solar calendar follows the sun and sets the year, the month pillars, your Kua number and the flying stars. Mixing them up is the most common mistake.",
    sections: [
      {
        heading: "Two calendars, two jobs",
        paragraphs: [
          "The lunar calendar begins each month at the new moon. It gives the lunar date shown in each calendar cell and the date of festivals such as the Lunar New Year.",
          "The solar calendar begins each month at a major solar term. It decides which year and which month pillar a date belongs to. The Lunar New Year falls between about 21 January and 20 February, so it can come before or after Li Chun.",
        ],
      },
      {
        heading: "The twelve terms that open a month",
        paragraphs: [
          "Of the 24 solar terms, twelve open a Feng Shui month. The dates below are approximate, and the calendar on this site shows the exact date each year.",
        ],
        list: [
          "Li Chun, around 4 February, opens the Tiger month and the new year",
          "Jing Zhe, around 5 March, opens the Rabbit month",
          "Qing Ming, around 5 April, opens the Dragon month",
          "Li Xia, around 5 May, opens the Snake month",
          "Mang Zhong, around 6 June, opens the Horse month",
          "Xiao Shu, around 7 July, opens the Goat month",
          "Li Qiu, around 7 August, opens the Monkey month",
          "Bai Lu, around 8 September, opens the Rooster month",
          "Han Lu, around 8 October, opens the Dog month",
          "Li Dong, around 7 November, opens the Pig month",
          "Da Xue, around 7 December, opens the Rat month",
          "Xiao Han, around 5 January, opens the Ox month",
        ],
      },
      {
        heading: "What changes at each term",
        paragraphs: [
          "The month pillar changes, and with it the day officers, because the officer depends on the day's branch and the current solar month. The monthly flying stars change too, as the guide on solar terms and monthly stars explains.",
          "At Li Chun the year changes: the year pillar, the annual flying stars and the birth year used for your Kua number all move on. A person born in January or early February before Li Chun belongs to the previous solar year.",
        ],
      },
      {
        heading: "How to use this",
        paragraphs: [
          "Put the twelve terms in your phone calendar, and review your remedies within a few days of each one. Use the lunar date for festivals and family dates, and the solar term for anything the almanac calculates.",
          "Schools differ on whether to change the year at Li Chun or at the lunar new year. This site follows Li Chun, which is the usual convention for these calculations.",
        ],
      },
    ],
    takeaway:
      "The moon sets the festivals and the sun sets the year: use Li Chun and the twelve major terms for everything the almanac calculates.",
  },
];
