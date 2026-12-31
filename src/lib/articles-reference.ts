import type { Article } from "./article-types";

/** Reference guides that explain the words and calendars used across the site. */
export const ARTICLES_REFERENCE: Article[] = [
  {
    slug: "what-is-the-tong-shu",
    title: "What Is the Tong Shu? The Chinese Almanac Explained",
    category: "Basics",
    cn: "通書",
    excerpt:
      "The Tong Shu is the traditional Chinese almanac: a calendar that says what each day is good for. Here is what it contains and how to read one.",
    points: [
      "It joins the lunar calendar, the solar terms and a 60-day cycle",
      "Each day has a day officer that names good and bad activities",
      "Tong Sheng, Huang Li and yellow calendar all refer to it",
    ],
    promise:
      "Where the Chinese almanac comes from, what a day's entry means, and how to use it for a real decision in five steps.",
    intro:
      "For centuries Chinese households have kept an almanac at home and opened it before a wedding, a move or a journey. It is a calendar with advice: for every day it notes the lunar date, the energy of the day and the activities that suit it.",
    sections: [
      {
        heading: "One book, several names",
        paragraphs: [
          "Tong Shu (通書) means a book of general knowledge. In Cantonese the word for book sounds like the word for losing, so in Hong Kong it is often called Tong Sheng (通勝), all-round victory. In mainland China the usual name is Huang Li (黃曆), the yellow calendar.",
          "The printed editions are thick and hold much more than dates: charms, proverbs, fortune telling and advice on farming. Most people today use only the daily calendar, often on a phone.",
        ],
      },
      {
        heading: "The three calendars inside it",
        paragraphs: ["The almanac looks complicated because it runs three clocks side by side."],
        list: [
          "The lunar calendar counts days from the new moon and sets festivals such as Lunar New Year",
          "The solar terms divide the sun's year into 24 parts and set the Feng Shui year and month",
          "The stems and branches (Ganzhi) name each day in a repeating cycle of 60, which gives the day its element and animal",
        ],
      },
      {
        heading: "What a day's entry tells you",
        paragraphs: ["On this site a daily reading has these parts."],
        list: [
          "The day officer, one of twelve roles, which decides what the day is good and bad for",
          "The day pillar, the stem and branch of the day",
          "The clash, the zodiac sign that should keep important plans for another day",
          "The best hours, the two-hour periods that fit well with the day",
          "The daily flying star, which colours the mood of the day and suggests a small remedy",
        ],
      },
      {
        heading: "How to use it in five steps",
        paragraphs: ["You do not need to know the theory to use the almanac well."],
        list: [
          "Name the activity: a wedding, a contract, a journey",
          "Find the days whose officer lists it as a good activity",
          "Cross out days that clash with the animal of anyone closely involved",
          "Among the rest, choose the day that works in real life",
          "Start in one of that day's best hours",
        ],
      },
      {
        heading: "Why two almanacs may disagree",
        paragraphs: [
          "Printed almanacs combine many more layers than the ones shown here, such as the 28 lunar mansions and long lists of good and bad spirits. Publishers and schools weigh them differently, so one may call a day excellent and another only fair.",
          "Pick one source and stay with it. The day officers are among the oldest and simplest layers and are found in nearly every almanac.",
        ],
      },
    ],
    takeaway:
      "The Tong Shu is a calendar with advice: match the activity to the day officer, avoid your clash day and start in a good hour.",
  },
  {
    slug: "feng-shui-glossary",
    title: "Feng Shui and Chinese Almanac Glossary",
    category: "Basics",
    cn: "詞彙",
    excerpt:
      "Short, plain definitions of the terms used on this site, from Bagua and chi to day pillar, Kua number and Three Killings.",
    points: [
      "Almanac terms: pillar, stem, branch, day officer, solar term",
      "Feng Shui terms: chi, Bagua, flying stars, facing and sitting",
      "Year terms: Li Chun, Tai Sui, Three Killings",
    ],
    promise:
      "Look up any word you meet in the almanac, the calendar or the flying star chart, each explained in a sentence or two.",
    intro:
      "Feng Shui has a vocabulary of its own, and English books spell the same word in several ways. This glossary gives the spelling used on this site, the Chinese characters and a short meaning.",
    sections: [
      {
        heading: "Reading a day in the almanac",
        paragraphs: ["These words appear in the daily reading and in the calendar."],
        list: [
          "Tong Shu (通書): the Chinese almanac, also called Tong Sheng or Huang Li",
          "Lunar date: the month and day counted from the new moon. The 1st month is called Zheng and the 12th La.",
          "Leap month: an extra lunar month added about every three years to keep the lunar calendar in step with the seasons",
          "Pillar (柱): a pair of Chinese characters, one stem and one branch, that names a year, month, day or hour",
          "Heavenly stem (天干): one of ten signs, each an element in its yang or yin form",
          "Earthly branch (地支): one of twelve signs, each linked with a zodiac animal, a direction and a two-hour period",
          "Day officer (建除): one of twelve roles, from Establish to Close, that says what a day is good for",
          "Clash (沖): two animals opposite each other on the zodiac wheel, such as Rat and Horse",
          "Harmony (合): animals that support each other, in pairs or in groups of three",
        ],
      },
      {
        heading: "How days and stars are rated",
        paragraphs: ["The colours on this site stand for three ratings."],
        list: [
          "Auspicious (green): favourable, a good day or sector for action",
          "Neutral (gold): neither helped nor hindered, fine for everyday plans",
          "Caution (red): keep plans light and avoid big decisions",
          "Afflicted: a sector of the home that holds a difficult star. Keep it quiet and use a remedy.",
          "Remedy or cure: an object, colour or habit that weakens a difficult star or supports a good one",
        ],
      },
      {
        heading: "Feng Shui basics",
        paragraphs: ["The ideas behind the room guides."],
        list: [
          "Feng Shui (風水): literally wind and water, the practice of arranging a place so that it supports the people in it",
          "Chi or qi (氣): the energy that is said to move through a place",
          "Yin and yang (陰陽): two sides of everything, quiet and active, dark and light",
          "Five elements (五行): Wood, Fire, Earth, Metal and Water, which feed and control each other",
          "Bagua (八卦): the eight trigrams, used as a map that links each direction with a part of life",
          "Command position: a place for a bed, desk or stove with a wall behind and a view of the door",
          "Facing and sitting: the direction the front of a house looks towards, and the one behind it",
        ],
      },
      {
        heading: "Flying stars and Kua numbers",
        paragraphs: ["These words belong to the charts and the calculator."],
        list: [
          "Flying stars (飛星, Fei Xing): nine numbered energies that change sector each year, month and day",
          "Xuan Kong (玄空): the school of Feng Shui that works with flying stars, and the name of this site",
          "Lo Shu (洛書): the magic square of nine numbers behind the star chart",
          "Sector or palace (宮): one of nine parts of a home, eight directions and the centre",
          "Kua or Gua number (卦): a personal number from your birth year and gender",
          "Eight Mansions (八宅, Ba Zhai): the school that uses the Kua number to find four good and four bad directions",
          "Sheng Chi, Tian Yi, Yan Nian, Fu Wei: your four good directions, for success, health, relationships and calm",
        ],
      },
      {
        heading: "The turning points of the year",
        paragraphs: ["You will meet these most often around January and February."],
        list: [
          "Solar term (節氣): one of 24 points in the sun's year, about 15 days apart",
          "Li Chun (立春): the start of spring, around 4 February, when the Feng Shui year begins",
          "Lunar New Year: the first day of the first lunar month, between 21 January and 20 February",
          "Tai Sui (太歲): the Grand Duke, the direction of the year's animal, which should not be disturbed",
          "Sui Po (歲破): the Year Breaker, the direction opposite the Tai Sui",
          "Three Killings (三煞, San Sha): a wider direction to leave free of building work for the year",
          "Ben Ming Nian (本命年): the year of your own zodiac animal, every twelve years",
        ],
      },
    ],
    takeaway:
      "If you remember three terms, take these: the day officer rates the day, the clash names the sign to avoid, and Li Chun starts the year.",
  },
  {
    slug: "24-solar-terms-2027",
    title: "The 24 Solar Terms: Meaning and 2027 Dates",
    category: "Solar Terms",
    cn: "節氣",
    excerpt:
      "All 24 solar terms in order with their 2027 dates, what each name means and which ones open a new Feng Shui month.",
    points: [
      "The terms follow the sun, so their dates move by a day at most",
      "Twelve of them open a Feng Shui month, and Li Chun opens the year",
      "The four seasons each have six terms",
    ],
    promise:
      "The complete list of the 24 Chinese solar terms for 2027, season by season, with a plain meaning for each.",
    intro:
      "The 24 solar terms (二十四節氣, Jie Qi) divide the year by the position of the sun. Farmers used them to plan sowing and harvest, and the almanac uses them to change its months and years. In 2016 UNESCO added them to its list of intangible cultural heritage.",
    sections: [
      {
        heading: "How the terms work",
        paragraphs: [
          "Each term marks another 15 degrees of the sun's path, which takes about 15 days. Unlike lunar dates, the terms stay on nearly the same day every year.",
          "Every second term opens a new Feng Shui month and changes the month pillar, the monthly flying stars and the day officers. These are marked in the lists below. All dates are for China Standard Time, so a term may fall on the evening before in Europe or America.",
        ],
      },
      {
        heading: "Spring 2027",
        paragraphs: ["Wood grows. The year begins and work starts outdoors."],
        list: [
          "Li Chun (立春), Start of Spring: 4 February. Opens the year and the Tiger month.",
          "Yu Shui (雨水), Rain Water: 19 February. Snow turns to rain.",
          "Jing Zhe (驚蟄), Awakening of Insects: 6 March. Opens the Rabbit month.",
          "Chun Fen (春分), Spring Equinox: 21 March. Day and night are equal.",
          "Qing Ming (清明), Clear and Bright: 5 April. Opens the Dragon month and is the day for tending family graves.",
          "Gu Yu (穀雨), Grain Rain: 20 April. Rain feeds the young crops.",
        ],
      },
      {
        heading: "Summer 2027",
        paragraphs: ["Fire rises. Days are long, active and social."],
        list: [
          "Li Xia (立夏), Start of Summer: 6 May. Opens the Snake month.",
          "Xiao Man (小滿), Grain Full: 21 May. The grain begins to fill.",
          "Mang Zhong (芒種), Grain in Ear: 6 June. Opens the Horse month, a busy time in the fields.",
          "Xia Zhi (夏至), Summer Solstice: 21 June. The longest day.",
          "Xiao Shu (小暑), Minor Heat: 7 July. Opens the Goat month.",
          "Da Shu (大暑), Major Heat: 23 July. Usually the hottest days of the year.",
        ],
      },
      {
        heading: "Autumn 2027",
        paragraphs: ["Metal gathers. It is time to finish, sort and store."],
        list: [
          "Li Qiu (立秋), Start of Autumn: 8 August. Opens the Monkey month.",
          "Chu Shu (處暑), End of Heat: 23 August. The heat fades.",
          "Bai Lu (白露), White Dew: 8 September. Opens the Rooster month.",
          "Qiu Fen (秋分), Autumn Equinox: 23 September. Day and night are equal again.",
          "Han Lu (寒露), Cold Dew: 8 October. Opens the Dog month.",
          "Shuang Jiang (霜降), Frost Descends: 23 October. The first frost in the north.",
        ],
      },
      {
        heading: "Winter 2027 to 2028",
        paragraphs: ["Water rests. The energy of the year turns inward."],
        list: [
          "Li Dong (立冬), Start of Winter: 7 November. Opens the Pig month.",
          "Xiao Xue (小雪), Minor Snow: 22 November. Light snow in the north.",
          "Da Xue (大雪), Major Snow: 7 December. Opens the Rat month.",
          "Dong Zhi (冬至), Winter Solstice: 22 December. The shortest day and a family feast.",
          "Xiao Han (小寒), Minor Cold: 6 January 2028. Opens the Ox month.",
          "Da Han (大寒), Major Cold: 20 January 2028. The last term before spring returns.",
        ],
      },
      {
        heading: "How to use them at home",
        paragraphs: [
          "Treat the twelve month-opening terms as a small reset. Tidy one area, check whether your monthly star cures need to move, and look at the calendar for the weeks ahead.",
          "The Guides page shows the dates of all 24 terms for the current year, and the daily reading names the term each day belongs to.",
        ],
      },
    ],
    takeaway:
      "The solar terms are the sun's calendar: 24 steps of about 15 days, starting with Li Chun on 4 February 2027.",
  },
];
