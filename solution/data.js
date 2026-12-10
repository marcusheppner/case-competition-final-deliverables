// Content pulled from the three finalist decks (Chicago Sky x GSCG Case Competition, Fall 2026).
// Each recommendation lists what the team said; nothing here is new research.

const TEAMS = {
  1: { label: "Finalist 1", members: "Noah Gaudiano, Matt Parker, Drew Stampfl" },
  2: { label: "Finalist 2", members: "Norah White, Bella Jasso" },
  3: { label: "Finalist 3", members: "Daphne Van Wey, Ella Firth, Alex Yousoofian" }
};

const CATEGORIES = [
  "Hospitality & dining",
  "Music",
  "Auto",
  "Fashion & jewelry",
  "Youth & education",
  "Health & wellness",
  "Community"
];

const RECS = [
  {
    id: "hyatt",
    brand: "Hyatt",
    team: 1,
    category: "Hospitality & dining",
    gap: "Hotels (no current hotel partner)",
    summary: "Chicago-headquartered hotel company whose Hyatt Regency McCormick Place connects to Wintrust Arena by an indoor skybridge.",
    why: [
      "About a 4-minute indoor walk from the hotel to the arena",
      "Hyatt has no women's basketball partnership anywhere in its portfolio",
      "66M World of Hyatt members",
      "40% of Sky ticket buyers come from outside Illinois",
      "Chicago had record hotel revenue in 2025, with summer bookings during the Sky's season"
    ],
    activations: [
      "Game-day packages pairing rooms with tickets and VIP access",
      "\"Sky Stay\" room keys, court and courtside signage, game-day social posts",
      "Player appearances, fan events and co-branded campaigns"
    ],
    risks: [
      "Has to drive enough bookings and exposure to justify the cost",
      "Big conventions next door could limit Hyatt's game-night rooms",
      "Package demand rises and falls with how the team is playing"
    ],
    themes: ["gameday", "outoftown"]
  },
  {
    id: "spotify",
    brand: "Spotify",
    team: 1,
    category: "Music",
    gap: "Music / streaming",
    summary: "Streaming partner built around Chicago's music identity, following Spotify's 2026 deal with the NY Liberty.",
    why: [
      "Spotify wants to reach young women, the Sky's core fans",
      "Spotify is expanding into sports, starting with the NY Liberty in 2026",
      "Chicago is the third-largest U.S. market and the birthplace of house music",
      "71% of Sky ticket buyers are new to the WNBA"
    ],
    activations: [
      "Spotify branding on signage, screens and the court at Wintrust Arena",
      "Player-curated Sky playlists featuring Chicago artists",
      "A Chicago house music night at one home game, plus \"Sky Sounds\" merch"
    ],
    risks: [
      "Spotify's only team deal so far is the Liberty",
      "A second team has to add something New York doesn't (the Chicago music angle)",
      "Young roster, so the pitch leans on the market and growth"
    ],
    themes: ["music", "women"]
  },
  {
    id: "ley",
    brand: "Lettuce Entertain You",
    team: 1,
    category: "Hospitality & dining",
    gap: "Restaurant group (no similar current partner)",
    summary: "Chicago restaurant group with 65 local concepts, positioned as the Sky's official restaurant partner.",
    why: [
      "Described by the team as the largest privately held restaurant group in the country",
      "65 restaurants and concepts in the Chicago area; $541.2M revenue in 2025",
      "Appeals to the Sky's largest fan demographic and has a large social following",
      "Turns game days into full-day Chicago outings"
    ],
    activations: [
      "\"Official Restaurant Partner of the Chicago Sky\"",
      "Sky promotions inside LEY restaurants (table tents, social posts)",
      "Full-day experience packages: dinner plus the game",
      "Models: Ravens x Atlas Restaurant Group, Sounders FC x Consolidated Restaurant Group"
    ],
    risks: [
      "Finalist 1's own count lists food & beverage as an already crowded category (6 partners)"
    ],
    themes: ["gameday"]
  },
  {
    id: "bmw",
    brand: "BMW",
    team: 2,
    category: "Auto",
    gap: "Auto (no current auto partner found)",
    summary: "Luxury auto partner tied to youth development, modeled on BMW's Evans Scholars program.",
    why: [
      "Transportation is described as a top industry in the Chicago area (300K+ jobs)",
      "BMW values line up with the Sky's: luxury, community, impact",
      "Youth focus: the BMW-backed Evans Scholars program supports 1,260 students at 27 universities",
      "CarMax has partnered directly with four WNBA teams since 2020"
    ],
    activations: [
      "A BMW-sponsored \"Driven to Dream\" theme night",
      "A youth program modeled on BMW's Evans Scholars work",
      "Players driving BMW vehicles"
    ],
    risks: [
      "Unclear whether the Sky's earlier Illinois Ford Dealers deal is still active",
      "Progressive's newer deal replaced the Ford logo on the court"
    ],
    themes: ["youth"]
  },
  {
    id: "kendra",
    brand: "Kendra Scott",
    team: 2,
    category: "Fashion & jewelry",
    gap: "Jewelry / fashion and women-owned business",
    summary: "Women-owned jewelry brand focused on affordability and women's and youth empowerment.",
    why: [
      "Women-owned business; the Sky has few women-owned sponsors",
      "Brand values: family, affordability, women and youth empowerment",
      "Chicago has an established jewelry market (Jeweler's Row)",
      "WNBA fans are marketed to as fashion-forward"
    ],
    activations: [
      "\"Styled by Kendra Scott\" player tunnel fits",
      "Women's entrepreneurship events",
      "Jewelry-making workshops for kids near or at the arena on game days"
    ],
    risks: [
      "The 45% sales boost cited comes from a similar jewelry brand's women's sports program, not Kendra Scott",
      "The team's own notes say the Chicago jewelry stats need strengthening"
    ],
    themes: ["women", "youth"]
  },
  {
    id: "umg",
    brand: "Universal Music Group",
    team: 2,
    category: "Music",
    gap: "Music (building on the existing REPUBLIC Collective partnership)",
    summary: "Major label partner that expands the Sky's 2025 REPUBLIC Collective music partnership.",
    why: [
      "Chicago ranks No. 4 for concerts, with about $367M in gross ticket sales",
      "Builds on the REPUBLIC Collective x Sky partnership announced in 2025",
      "Alignment themes: connection, representation, creativity"
    ],
    activations: [
      "Courtside seat sections for UMG artists",
      "Package deals bundling albums with season tickets",
      "Focus on local Chicago artists"
    ],
    risks: [
      "Artist controversies could reflect on the Sky",
      "Rights negotiations (the team suggests focusing on local artists to avoid them)"
    ],
    themes: ["music", "gameday"]
  },
  {
    id: "kumon",
    brand: "Kumon",
    team: 3,
    category: "Youth & education",
    gap: "Youth learning",
    summary: "Learning-center partner that rewards kids' schoolwork with Sky game tickets.",
    why: [
      "100+ centers and 254,000+ U.S. students",
      "Already the NY Rangers' first \"Official Learning Center\"",
      "Fits the Sky's youth value"
    ],
    activations: [
      "\"Sky-High Raffle\": kids earn one raffle ticket for every 10 math assignments or every book read",
      "Five winners drawn for Sky game tickets"
    ],
    risks: [
      "Centers are individually owned and operated",
      "Budget isn't disclosed"
    ],
    themes: ["youth"]
  },
  {
    id: "athletico",
    brand: "Athletico Physical Therapy",
    team: 3,
    category: "Health & wellness",
    gap: "Injury care",
    summary: "Physical therapy partner running a recovery zone and in-game treatment for the Sky.",
    why: [
      "Partners with many programs and has a track record with other Chicago teams",
      "Fills the Sky's injury-care sponsor gap",
      "Fits the Sky's physical activity value"
    ],
    activations: [
      "\"SkyHigh Recovery\" exclusive recovery zone at Sky Town",
      "In-game treatment at Wintrust Arena",
      "Player wellness and performance support"
    ],
    risks: [
      "Athletico already has many partnerships"
    ],
    themes: ["health"]
  },
  {
    id: "parks",
    brand: "Chicago Park District",
    team: 3,
    category: "Community",
    gap: "Community programs",
    summary: "City parks partner for youth camps with Sky players.",
    why: [
      "Extremely community oriented with an established reputation",
      "Flexible and creative",
      "Fits the Sky's community-building value"
    ],
    activations: [
      "Youth cricket day camp at Warren Park with Sky players",
      "More camp types and more participants over time"
    ],
    risks: [
      "Limited resources and capacity"
    ],
    themes: ["youth", "community"]
  }
];

// Where two or more teams point the same way.
const AGREEMENTS = [
  {
    title: "The Sky needs a music partner",
    detail: "Finalist 1 (Spotify) and Finalist 2 (UMG) both pitch music, and both point to Chicago's music history.",
    recs: ["spotify", "umg"]
  },
  {
    title: "Youth and community programs",
    detail: "Finalist 3's Kumon and Park District pitches are built around kids, and Finalist 2 adds youth programs to BMW and Kendra Scott.",
    recs: ["kumon", "parks", "bmw", "kendra"]
  },
  {
    title: "Turn game day into a bigger outing",
    detail: "Hyatt (rooms + tickets), Lettuce Entertain You (dinner + game) and UMG (albums + season tickets) all sell packages around the game.",
    recs: ["hyatt", "ley", "umg"]
  },
  {
    title: "The WNBA's growth makes now the time",
    detail: "Finalists 1 and 2 both lead with record WNBA attendance, viewership and sponsor value."
  }
];

// Where the teams' research doesn't line up. Worth checking before deciding.
const CONFLICTS = [
  {
    title: "Is there already a music partner?",
    detail: "Finalist 1 and Finalist 2's category slide both show no music partner, but Finalist 2's own UMG pitch builds on a REPUBLIC Collective x Sky music partnership announced in 2025.",
    recs: ["spotify", "umg"]
  },
  {
    title: "How many partners are in each category?",
    detail: "Finalist 1 counts 6 food & beverage partners; Finalist 2 counts 4. Finalist 1 counts 1 healthcare partner; Finalist 2 lists 2 (UChicago Medicine, Mamava). The teams sorted partners into different categories, so the counts aren't directly comparable."
  },
  {
    title: "Is auto really an open category?",
    detail: "Finalist 2 shows 0 auto partners, but its notes mention a multi-year Illinois Ford Dealers deal whose status is unclear.",
    recs: ["bmw"]
  },
  {
    title: "Crowded category, new pitch",
    detail: "Finalist 1 calls food & beverage a crowded category, then pitches Lettuce Entertain You in it. Worth weighing against existing food partners.",
    recs: ["ley"]
  },
  {
    title: "Different viewership numbers",
    detail: "Finalist 1 cites 1.37M viewers per regular-season game in 2026; Finalist 2 cites ESPN's 1.24M average. They measure different things (all games vs. one network), not an error."
  }
];

const CRITERIA = [
  { key: "cost", label: "Cost", hint: "5 = cheapest for the Sky to run" },
  { key: "revenue", label: "Revenue potential", hint: "5 = most likely to bring in money" },
  { key: "fit", label: "Fit", hint: "5 = best match for the Sky's brand, fans and current partners" },
  { key: "practicality", label: "Practicality", hint: "5 = easiest to actually carry out" }
];

// Gaps each team found in the Sky's current partner lineup.
const TEAM_GAPS = {
  1: {
    approach: "Counted the Sky's current partners by category, then pitched the biggest open gaps tied to Chicago's tourism and music.",
    gaps: ["Hotels (no partner, next to North America's busiest convention center)", "Music / streaming", "Healthcare and real estate also thin"],
    crowded: ["Food & beverage (6)", "Media, telecom & ticketing (5)", "Financial services (4)"]
  },
  2: {
    approach: "Sorted partners into over-, properly and under-represented categories, then matched brands to Chicago's biggest industries.",
    gaps: ["Auto (0)", "Music & entertainment (0)", "Jewelry & accessories (0)", "Transit and technology also thin (1 each)"],
    crowded: ["Food & beverage (4)"]
  },
  3: {
    approach: "Grouped partners by category, then picked brands that match the Sky's mission and values: youth, physical activity and community building.",
    gaps: ["Youth learning", "Injury care", "Community programs"],
    crowded: []
  }
};

// Market and league numbers the teams used to make their case.
const MARKET_FACTS = [
  { stat: "73%", text: "Increase in average WNBA game attendance, 2023 to 2026", team: 1 },
  { stat: "$608M", text: "WNBA sponsor media value in the regular season, up 53.9% year over year", team: 2 },
  { stat: "56.8M", text: "Visitors to Chicago in 2025, spending $21.5B", team: 1 },
  { stat: "40%", text: "Of Sky ticket buyers come from outside Illinois", team: 1 },
  { stat: "71%", text: "Of Sky ticket buyers are new to the WNBA", team: 1 },
  { stat: "No. 4", text: "Chicago's rank among U.S. concert markets (about $367M gross)", team: 2 }
];
