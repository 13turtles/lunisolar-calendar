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
];
