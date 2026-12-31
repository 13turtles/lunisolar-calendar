/** The main sections. Every menu, card, breadcrumb and link takes its name from here. */
export const SECTIONS = {
  today: { to: "/today/", name: "Today's Almanac", short: "Today" },
  calendar: { to: "/calendar/", name: "Calendar", short: "Calendar" },
  kua: { to: "/kua/", name: "Kua Calculator", short: "Kua" },
  stars: { to: "/flying-stars/", name: "Flying Stars", short: "Stars" },
  guides: { to: "/learn/", name: "Guides", short: "Guides" },
  about: { to: "/about/", name: "About & Method", short: "About" },
} as const;
