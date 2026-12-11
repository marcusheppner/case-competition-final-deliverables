// Content pulled from the three finalist decks (Chicago Sky x GSCG Case Competition, Fall 2026).
// Everything here is what the teams presented; nothing is new research.
// risk objects: { risk, response } — response is the team's own answer, left out when they gave none.

const TEAMS = {
  1: { label: "Finalist 1", members: "Noah Gaudiano, Matt Parker, Drew Stampfl", slides: "slides/finalist-1.pdf" },
  2: { label: "Finalist 2", members: "Norah White, Bella Jasso", slides: "slides/finalist-2.pdf" },
  3: { label: "Finalist 3", members: "Daphne Van Wey, Ella Firth, Alex Yousoofian", slides: "slides/finalist-3.pdf" }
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
      "Hyatt is headquartered in Chicago and has a property attached to the Sky's arena",
      "Hyatt has no women's basketball partnership anywhere in its portfolio",
      "Chicago had record hotel revenue in 2025, with summer bookings during the Sky's season"
    ],
    stats: [
      { stat: "66M", text: "World of Hyatt loyalty members" },
      { stat: "40%", text: "of Sky ticket buyers come from outside Illinois" },
      { stat: "4 min", text: "indoor skybridge walk from the hotel to Wintrust Arena" },
      { stat: "3M", text: "visitors a year at McCormick Place, next door to the arena" }
    ],
    partnerRisks: [
      { risk: "Has to drive enough bookings, revenue and exposure to justify the cost", response: "40% of Sky ticket buyers come from out of state, so they need rooms." },
      { risk: "Fan engagement and package demand rise and fall with how the team plays", response: "A young core plus two 2027 first-round picks points to growth, and the convention center next door offsets the off-season." }
    ],
    activations: [
      "Game-day packages pairing rooms with tickets and VIP access",
      "\"Sky Stay\" co-branded room keys",
      "Court and courtside signage, plus game-day social posts",
      "Player appearances, fan events and co-branded campaigns"
    ],
    activationRisks: [
      { risk: "Big conventions near Wintrust could limit Hyatt's game-night rooms", response: "A full hotel still puts Hyatt in the black." }
    ],
    examples: []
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
      "Chicago is a music city and the birthplace of house music"
    ],
    stats: [
      { stat: "No. 3", text: "Chicago's rank among U.S. markets, the next step after New York" },
      { stat: "71%", text: "of Sky ticket buyers are new to the WNBA" }
    ],
    partnerRisks: [
      { risk: "Limited track record: the Liberty is Spotify's only team deal", response: "That deal is the model the team points to." },
      { risk: "Careful spending: a second team has to add something New York doesn't", response: "The Chicago music angle is what Chicago adds." },
      { risk: "Young roster still on the rise", response: "Lead with the market and the team's growth." }
    ],
    activations: [
      "Spotify branding on signage, screens and the court at Wintrust Arena",
      "Player-curated Sky playlists featuring Chicago artists",
      "A Chicago house music night at one home game",
      "\"Sky Sounds\" merch"
    ],
    activationRisks: [],
    examples: ["Spotify x NY Liberty (2026)"]
  },
  {
    id: "ley",
    brand: "Lettuce Entertain You",
    team: 1,
    category: "Hospitality & dining",
    gap: "Restaurant group (no similar current partner)",
    summary: "Chicago restaurant group with 65 local concepts, positioned as the Sky's official restaurant partner.",
    why: [
      "The largest privately held restaurant group in the country",
      "Games turn into business: full-day outings drive restaurant traffic",
      "LEY can cross-promote the Sky across its whole restaurant network",
      "Builds long-term customers for LEY"
    ],
    stats: [
      { stat: "$541.2M", text: "LEY revenue in 2025" },
      { stat: "65", text: "LEY restaurants and concepts in the Chicago area" },
      { stat: "1.9M", text: "Sky followers across all platforms" },
      { stat: "9,073", text: "Sky fans per game in 2025" }
    ],
    partnerRisks: [],
    activations: [
      "\"Official Restaurant Partner of the Chicago Sky\"",
      "On- and off-court LEY promotions",
      "Sky promotions inside LEY restaurants (table tents, social posts)",
      "Full-day experience packages: dinner plus the game"
    ],
    activationRisks: [],
    examples: [
      "Ravens x Atlas Restaurant Group (Purple Friday kickoff party)",
      "Sounders FC x Consolidated Restaurant Group (fan promotions)",
      "Savannah Bananas x Heartland Restaurant Group (fan experiences, in-game promotions)"
    ]
  },
  {
    id: "bmw",
    brand: "BMW",
    team: 2,
    category: "Auto",
    gap: "Auto (no current auto partner found)",
    summary: "Luxury auto partner tied to youth development, modeled on BMW's Evans Scholars program.",
    why: [
      "Transportation is the Chicago area's second most important industry",
      "BMW's values line up with the Sky's: luxury, community, impact",
      "BMW's dedication to youth programs and its transparency rating fit the Sky Foundation"
    ],
    stats: [
      { stat: "1,260", text: "Evans Scholars at 27 universities, backed by BMW" },
      { stat: "300K+", text: "transportation jobs in the Chicago area" },
      { stat: "4", text: "WNBA teams CarMax has partnered with since 2020, a comparable auto sponsor" },
      { stat: "2 in 5", text: "attend sports theme nights, per research the team cited" }
    ],
    partnerRisks: [
      { risk: "Unclear whether the Sky's earlier Illinois Ford Dealers deal is still active; Progressive's newer deal replaced the Ford logo on the court" }
    ],
    activations: [
      "A BMW-sponsored \"Driven to Dream\" theme night",
      "A youth program modeled on BMW's Evans Scholars golf program",
      "Players driving BMW vehicles"
    ],
    activationRisks: [],
    examples: ["CarMax x WNBA and four WNBA teams"]
  },
  {
    id: "kendra",
    brand: "Kendra Scott",
    team: 2,
    category: "Fashion & jewelry",
    gap: "Jewelry / fashion and women-owned business",
    summary: "Women-owned jewelry brand focused on affordability and women's and youth empowerment.",
    why: [
      "Women-owned business, founded in 2002; the Sky has few women-owned sponsors",
      "Brand values: affordability, women and youth empowerment, giving back",
      "Chicago has an established jewelry market (Jeweler's Row)",
      "Jewelry is Chicago's 8th most important industry"
    ],
    stats: [
      { stat: "45%", text: "sales boost for a similar jewelry brand after a women's sports program" },
      { stat: "$70M", text: "donated by Kendra Scott since 2010" }
    ],
    partnerRisks: [
      { risk: "Lack of women-owned business sponsors", response: "Kendra Scott focuses on women in business." },
      { risk: "Competition from current sports sponsors", response: "Kendra Scott is marketed to the many female WNBA fans." }
    ],
    activations: [
      "\"Styled by Kendra Scott\" player tunnel fits",
      "Women's entrepreneurship events",
      "Jewelry-making workshops for kids near or at the arena on game days"
    ],
    activationRisks: [],
    examples: ["Gorjana's women's sports ambassador program"]
  },
  {
    id: "umg",
    brand: "Universal Music Group",
    team: 2,
    category: "Music",
    gap: "Music (building on the existing REPUBLIC Collective partnership)",
    summary: "Major label partner that expands the Sky's 2025 REPUBLIC Collective music partnership.",
    why: [
      "Builds on the industry-first REPUBLIC Collective x Sky partnership from September 2025",
      "Alignment themes: connection, representation, creativity",
      "Chicago's music history and big local streaming audiences"
    ],
    stats: [
      { stat: "No. 4", text: "Chicago's rank among U.S. concert markets ($367M gross)" },
      { stat: "+21.85%", text: "growth in Chicago concert ticket sales" },
      { stat: "3 years", text: "in a row the Aces and Wings sold out season ticket memberships" }
    ],
    partnerRisks: [
      { risk: "Building a meaningful connection to Chicago", response: "Lean into the DJ Ca$h era and artist collaborations." },
      { risk: "Artist controversies could reflect on the Sky", response: "A YouGov survey found 46% of consumers don't change their habits when a celebrity becomes controversial, and 20% engage more." }
    ],
    activations: [
      "Courtside seat sections for UMG artists",
      "Package deals bundling albums with season tickets",
      "Focus on local Chicago artists"
    ],
    activationRisks: [
      { risk: "Music rights negotiations", response: "Focusing on local artists avoids them." }
    ],
    examples: ["Aces and Wings premium packages selling out"]
  },
  {
    id: "kumon",
    brand: "Kumon",
    team: 3,
    category: "Youth & education",
    gap: "Youth learning",
    summary: "Learning-center partner that rewards kids' schoolwork with Sky game tickets.",
    why: [
      "Fits the Sky's youth value",
      "Already has a pro sports partnership to point to"
    ],
    stats: [
      { stat: "100+", text: "Kumon centers" },
      { stat: "254,000+", text: "U.S. Kumon students" },
      { stat: "1st", text: "\"Official Learning Center\" of the NY Rangers" },
      { text: "Youth is one of three categories Finalist 3 found under-represented in the Sky's current partner lineup" }
    ],
    partnerRisks: [
      { risk: "Centers are individually owned and operated" },
      { risk: "Budget isn't disclosed" }
    ],
    activations: [
      "\"Sky-High Raffle\": kids earn one raffle ticket for every 10 math assignments or every book read",
      "Five winners drawn for Sky game tickets"
    ],
    activationRisks: [],
    examples: ["Kumon x NY Rangers"]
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
    stats: [
      { text: "Fitness is one of three categories Finalist 3 found under-represented in the Sky's current partner lineup" },
      { text: "Finalist 3 counts healthcare as over-represented, but none of those partners covers injury care" }
    ],
    partnerRisks: [
      { risk: "Athletico already has many partnerships" }
    ],
    activations: [
      "\"SkyHigh Recovery\" exclusive recovery zone at Sky Town",
      "In-game treatment at Wintrust Arena",
      "Player wellness and performance support"
    ],
    activationRisks: [],
    examples: []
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
    stats: [
      { text: "Community is one of three categories Finalist 3 found under-represented in the Sky's current partner lineup" },
      { text: "Ties directly to the Sky's mission: \"Enrich the lives of the Chicagoland community\"" },
      { text: "Camps can grow over time: more camp types, more participants, Sky players on site" }
    ],
    partnerRisks: [
      { risk: "Limited resources and capacity" }
    ],
    activations: [
      "Youth cricket day camp at Warren Park with Sky players",
      "More camp types and more participants over time"
    ],
    activationRisks: [],
    examples: []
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

const CRITERIA = [
  { key: "fit", label: "Brand fit", short: "Brand fit", question: "Does this partner match who the Sky is: its values, mission and image?" },
  { key: "need", label: "Category need", short: "Category need", question: "Does this partner fill a sponsor category the Sky is actually missing or light in?" },
  { key: "fan", label: "Fan appeal", short: "Fan appeal", question: "Would Sky fans and the wider Chicago audience notice, care about and take part in this?" },
  { key: "value", label: "Value proposition", short: "Value prop.", question: "Is there a strong deal for both sides: real value for the partner, and meaningful sponsor money or ticket sales for the Sky?" },
  { key: "feasibility", label: "Feasibility", short: "Feasibility", question: "Can the Sky actually make this happen, given budget, staff, timing and current contracts?" }
];
