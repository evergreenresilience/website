// ============================================================
// EVERGREEN RESILIENCE INSTITUTE — SITE DATA
// ============================================================
// Edit THIS file to update your website content.
// Content fields marked with (markdown) support full markdown:
//   **bold**, *italic*, # Heading, - lists, 1. numbered lists
// You never need to touch App.jsx for content changes.
// ============================================================

// --- SITE INFO ---
export const siteInfo = {
  name: "Evergreen Resilience Institute (ERI)",
  tagline: "Where frontier science meets community resilience",
  location: "Calgary, Alberta, Canada",
  type: "Independent Research Foundation",
  affiliations: ["NASA Jet Propulsion Laboratory Alumni", "National Center for Atmospheric Research Alumni", "World Bank"],
  // logo: "/images/logo.svg",
};

// --- UI STRINGS ---
// All section labels, headings, buttons, and blurbs that appear in the site.
// Edit here — never touch App.jsx for text changes.
export const ui = {
  hero: {
    badge:
      "An independent not-for-profit think tank\u00a0\u00a0|\u00a0\u00a0Registered under the Canada Not-for-profit Corporations Act\u00a0\u00a0|\u00a0\u00a0Established April 2026",
    // h1 is split: accentWord is highlighted in green, rest is plain
    h1AccentWord: "Where",
    h1Rest: "frontier science meets community resilience",
    descLine1:
      "Advancing Earth observation and building climate resilience through community engagement,",
    descLine2: "based out of Evergreen neighborhood, Calgary, Canada",
    btnPrimary: "Our Research",
    btnSecondary: "Collaborate",
  },
  about: {
    sectionLabel: "About Us",
  },
  research: {
    sectionLabel: "Research Focus",
    headingAccent: "Where",
    headingRest: "frontier science meets community resilience",
  },
  team: {
    sectionLabel: "Our Team",
    headingAccent: "Researchers",
    headingRest: "building resilience",
    pubsButton: "Selected recent publications \u2193",
  },
  publications: {
    sectionLabel: "Selected Publications",
    headingAccent: "Selected",
    headingRest: "recent research from the founders",
    blurb:
      "Selected from 40+ combined publications. Full lists on Google Scholar:",
  },
  contact: {
    sectionLabel: "Get in Touch",
    heading: "Collaborate with us",
    blurb:
      "We welcome collaborations with researchers, communities, funding agencies, and organizations working on climate resilience, water systems, and food security.",
  },
  footer: {
    tagline: "Open Science for Climate Resilience",
  },
};

// --- ABOUT --- (markdown supported)
export const about = {
  paragraph1: `
The Evergreen Resilience Institute is an independent, not-for-profit research institution based in Calgary, Alberta. We investigate:

- how complex global environmental systems change;
- what causes them to change;
- the implications for local communities and ecosystems; and
- how to make local systems resilient to these changes

We use varied approaches, including leveraging the field observation networks using **remote sensing**, **climate modeling** and **AI/ML workflows**, as well as social science techniques such as narrative analysis, interviews, surveys, stakeholder consultations, and policy labs.
  `,

  paragraph2: `
Founded by earth system science and environmental social science researchers with experience at **NASA Jet Propulsion Laboratory**,  **National Center for Atmospheric Research**,  **University of Colorado Boulder**, **Arizona State University**, and the **World Bank**, we bridge the gap between state-of-the-art Earth system science and local action — from global continental drying studies published in *Science Advances* to a community digital twin of the Bow River Basin.
  `,

  values: [
    { label: "Open Science", desc: "All research freely accessible" },
    {
      label: "Sovereign AI-Driven",
      desc: "Water-efficient AI tools meet Earth observation",
    },
    { label: "Community-Rooted", desc: "Global methods, local impact" },
  ],
};

// --- RESEARCH AREAS --- (desc fields support markdown)
export const researchAreas = [
  {
    num: "01",
    title: "Local-to-Global Water Cycle Change",
    desc: `
Quantifying how climate change and human activity are altering freshwater availability. Using multiple satellite missions to track:

- Groundwater depletion
- Water supply and demand changes
- Climate risks to society and ecosystems
    `,
    tags: ["Remote Sensing", "Tipping Points", "Extremes", "Vulnerability"],
  },
  {
    num: "02",
    title: "Sovereign AI for Earth Observation",
    desc: `
Developing free, open, local, and private AI/ML workflows with minimal water footprint to:

- Provide openly accessible, near-real-time data via digital twins
- Detecting emerging drought signals
- Building predictive tools for freshwater availability
    `,
    tags: ["AI-Native models", "Data-fusion", "Digital Twins", "Prediction"],
  },
  {
    num: "03",
    title: "Water & Food Policy",
    desc: `
Investigating the governance and policy dimensions of water and food systems — from agricultural water sustainability and digital agriculture adoption in Alberta to stakeholder engagement in climate adaptation and the food-energy-water nexus.
    `,
    tags: [
      "Water Governance",
      "Food Systems",
      "Policy Narratives",
      "Digital Agriculture",
    ],
  },

  {
    num: "04",
    title: "Community Engagement",
    desc: `
Translating science into local action through:

- Public engagement and connecting communities to the climate science shaping their landscapes
- Nature journaling workshops
- Providing tools to reduce water, food, and energy dependence
    `,
    tags: ["Nature Journaling", "Science Communication", "Food Security"],
  },
];

// --- TEAM --- (bio fields support markdown)
export const team = [
  {
    name: "Hrishikesh A. Chandanpurkar, PhD",
    aka: "Hrishi",
    role: "Founder & Director of Science",
    bio: `
Earth system scientist studying global water cycle changes at multiple scales. PhD in Earth System Science from **University of California, Irvine**.

He has conducted research at/for **The World Bank**, **NASA Jet Propulsion Laboratory**, **National Center for Atmospheric Research**, **Colorado Center for Astrodynamics Research**, **Global Institute for Water Security**, and **Arizona State University** among others. His work has been published in journals such as *Science Advances*, *Nature*, *PNAS*, *Geophysical Research Letters*, and other leading journals. He has served as a reviewer for multiple NASA ROSES panels. He is a member of the **Bow River Basin Council Science Committee**.
    `,
    expertise: [
      "Remote Sensing",
      "GRACE/GRACE-FO",
      "Climate Modeling",
      "Hydrology",
      "AI/ML",
      "Python",
    ],
    links: {
      scholar: "https://scholar.google.com/citations?user=jlwo8s8AAAAJ&hl=en",
      github: "https://github.com/hrishikeshac",
    },
    initial: "H",
    photo: "/images/hrishi_photo.jpg",
  },
  {
    name: "Juhi Huda, PhD",
    role: "Founder & Director of Policy & Engagement",
    bio: `
Environmental social scientist studying how policy, governance, and communication intersect to shape environmental and agricultural outcomes. PhD in Environmental Studies from **University of Colorado, Boulder**.

She has conducted research at **NASA Jet Propulsion Laboratory**, **International Centre for Integrated Mountain Development (ICIMOD, Nepal)**, **Great Basin Institute**,  **FLAME University (India)**, and **University of Calgary** among others. Her work has been published in Review of Policy Research, Politics & Policy, and Journal of Rural Studies among others. She is a member of the **Bow River Basin Council Legislation and Policy Committee**.
    `,
    expertise: [
      "Water Policy",
      "Food Systems Governance",
      "Science Communication",
      "Narrative Policy",
      "Digital Agriculture",
    ],
    links: {
      scholar:
        "https://scholar.google.com/citations?user=s4FyAlQAAAAJ&hl=en&oi=ao",
    },
    initial: "J",
    photo: "/images/juhi_photo.jpg",
  },
];

// --- PUBLICATIONS ---
// highlight: true  →  shown in accent color with "Featured" badge
// To add a new paper, copy one block and fill in the fields.
export const publications = [
  {
    year: "2026",
    authors: "Mohajer, B., Famiglietti, J.S., Chandanpurkar, H.A., et al.",
    title:
      "Key natural influences on groundwater storage changes in Central and Southern Arizona",
    journal: "Nature Scientific Reports",
    highlight: true,
    doi: "https://doi.org/10.1038/s41598-026-44132-0",
  },
  {
    year: "2026",
    authors: "Ishaque, H., Huda, J., & Lhermie, G.",
    title:
      "Beyond cost-benefit: Governance, trust, and support in the adoption of digital agriculture technologies in Alberta, Canada",
    journal: "Journal of Rural Studies, 122, 103996",
    highlight: true,
    doi: "https://doi.org/10.1016/j.jrurstud.2025.103996",
  },
  {
    year: "2025",
    authors:
      "Chandanpurkar, H.A., Famiglietti, J.S., Gopalan, K., Wiese, D.N., Wada, Y., Kakinuma, K., Reager, J.T., Zhang, F.",
    title:
      "Unprecedented continental drying, shrinking freshwater availability, and increasing land contributions to sea level rise",
    journal: "Science Advances, 11, eadx0298",
    highlight: true,
    doi: "https://doi.org/10.1126/sciadv.adx0298",
  },
  {
    year: "2025",
    authors: "Zhang, F., Borja-Vega, C., Chandanpurkar, H.A., et al.",
    title: "Continental Drying: A Threat to Our Common Future",
    journal: "World Bank Policy Report",
    highlight: true,
    doi: "https://www.worldbank.org/continentaldrying",
  },
  {
    year: "2025",
    authors: "Mambo, T., Nelson, F., Huda, J., Lhermie, G.",
    title:
      "Identifying gaps and opportunities to promote regenerative agriculture in Alberta, Canada",
    journal: "Journal of Rural Studies, 119, 103748",
    highlight: true,
    doi: "https://doi.org/10.1016/j.jrurstud.2025.103748",
  },
  {
    year: "2024",
    authors: "Rohde, M., ... Chandanpurkar, H.A., ... et al.",
    title:
      "Groundwater-dependent ecosystem map exposes global dryland protection needs",
    journal: "Nature, 632, 101–107",
    highlight: true,
    doi: "https://doi.org/10.1038/s41586-024-07702-8",
  },
];

// --- PROJECTS --- (description fields support markdown)
// Each project maps to a dedicated page at /projects/:slug
export const projects = [
  {
    slug: "global-water-cycle",
    num: "01",
    title: "Global-to-local Water Cycle Monitoring",
    tagline:
      "Tracking freshwater changes using satellite and in situ observations and physics-based and AI/ML models",
    status: "Active",
    leads: ["Hrishi Chandanpurkar"],
    description: `

The water cycle undergoes annual and year-to-year changes naturally. However, humans have been making substantial changes to it indirectly through climate change, and directly through interventions such as dam building, land use changes, and groundwater withdrawals. These changes are quite rapid and have accelerated in recent years, as we showed in our [2025 Science Advances study](https://doi.org/10.1126/sciadv.adx0298). They have tremendous implications on other climate systems such as the sea level, as well as socio-ecological and economic systems, as we showed in the flagship [World Bank report 'Continental Drying'](https://www.worldbank.org/continentaldrying).

However, the current monitoring systems have several challenges, including different spatial and temporal resolutions, discontinuities in data coverage, and lack of integration with other monitoring systems.

**What we're doing:**

We are building a near-real-time, global-to-local water cycle monitoring system that addresses these issues and provides a unified view of freshwater availability across the globe.

**This involves:**
- Investigating satellite observations of critical water cycle variables such as mass changes, precipitation, soil moisture, and snow water equivalent from multiple satellite observations
- Combining these with locally accurate but sparse and discontinuous field observations
- Regularizing and harmonizing these data with physics- and AI/ML- based models to provide a continuous, high-resolution, near-real-time state of the water cycle
- Developing open source and open access reproducible pipelines that any research organization can adopt
- Identifying regions approaching critical freshwater thresholds, particularly in dryland and heavily irrigated basins
- Connecting global-scale drying trends to local water supply and ecosystem vulnerability

    `,
    tags: [
      "Remote Sensing",
      "GRACE/GRACE-FO",
      "Groundwater",
      "Tipping Points",
      "Extremes",
      "AI/ML",
    ],
    // outputs: [
    //   {
    //     label: "Freshwater Stocks Dashboard",
    //     url: "https://freshwaterstocks.org",
    //   },
    // ],
    // relatedPubs: indices into publications array
    relatedPubs: [2, 3, 5],
    photos: [
      {
        src: "/images/agu_chapman_2026.jpg",
        caption:
          "Presenting at the AGU Chapman Conference on Updating Usable Projections of Future Sea Level, Montreal, QC, Canada, 8-11 June 2026",
      },
    ],
  },
  {
    slug: "brain",
    num: "02",
    title: "Bow River AI Network (BRAIN)",
    tagline:
      "A comprehensive decision support system based on cutting edge science, satellites, field observations, and AI.",
    status: "Active",
    leads: ["Hrishi Chandanpurkar", "Juhi Huda"],
    description: `
BRAIN is a decision support system for water resources management in the Bow River basin. It combines ground observations, satellite data and physics-based models using AI/ML, and is shaped by stakeholder input. It estimates hard-to-observe variables such as groundwater at near-real-time scales, supports interactive analysis, and generates "what-if" scenarios.

The intended users are producers, irrigation districts, not-for-profit organizations, insurance and risk-based organizations, and government agencies. Example questions it can address:
- How has the Bow basin responded to previous El Niños?
- What does the summer look like for my farm?
- The Elbow streamgauge just recorded the third-highest daily value in 50 years. How much flooding can Calgary expect if it records a 20% higher value tomorrow?
- How much will food, energy and water demand increase if Alberta's population grows by 50% over three decades?

**The gap:**

Alberta has an extensive observation network: precipitation, streamgauges, wells, reservoir levels, snow pillows and water-use data. These are accurate but describe single points. Satellites give spatially consistent coverage at coarse resolution and with biases. Models project into the future but are limited by our understanding of the processes. Understanding the health of a basin takes several disciplines, and advances in each often stay in their own silo. BRAIN connects field observations, satellites, physics-based models, AI/ML models and water demand data into one picture of the basin's water supply and demand, and how both are changing.

**Local, private AI:**

In addition to AI/ML methods being the glue that holds the whole system together, LLM-based AI is used to provide a retrieval-based chat interface that answers questions from highly curated, human-verified materials on the Bow River Basin, plots interactive visualizations, and performs analysis. The whole system runs on a mini personal computer and needs only a periodic internet connection, so AI use can stay private and offline.
    `,
    tags: [
      "Digital Twins",
      "Bow River",
      "AI-Native",
      "Data Fusion",
      "Community Co-design",
    ],
    outputs: [],
    relatedPubs: [],
    photos: [
      {
        src: "/images/brbc_forum_2026.jpg",
        caption:
          "Presenting the satellite-observed basin state at the Bow River Basin Council Science Forum, 6 May 2026",
      },
    ],
  },
  {
    slug: "food-energy-water",
    num: "03",
    title: "Food-Energy-Water Nexus",
    tagline:
      "Understanding the interconnected governance of food, energy, and water systems in Alberta",
    status: "Active",
    leads: ["Juhi Huda"],
    description: `
Food production, energy generation, and freshwater availability are deeply entangled systems. Decisions in one domain inevitably ripple through others — yet they are typically governed and studied in silos.

**What we're doing:**

We combine quantitative analysis of agricultural and hydrological datasets with qualitative social science: interviews, surveys, stakeholder consultations, and narrative policy analysis. This mixed-methods approach lets us move from "what is changing" to "why, and what can be done about it."

**Example questions we address:**
- How do agricultural, water, and energy policies interact and sometimes come in conflict in Alberta and the broader Canadian Prairies?
- How can we improve agricultural water sustainability in Alberta and the broader Canadian Prairies, and the role of digitalization?
- What is the role of narrative and trust in shaping farmer and stakeholder responses to climate-adaptive governance?
- What are the pathways toward regenerative agriculture that reduce pressure across all three systems simultaneously?

    `,
    tags: [
      "Water Governance",
      "Food Systems",
      "Policy Narratives",
      "Digital Agriculture",
      "Alberta",
    ],
    outputs: [],
    relatedPubs: [1, 4],
    photos: [
      {
        src: "/images/greenhouse_temperature.png",
        caption:
          "Monitoring the energy efficiency of our in-house passive solar greenhouse that seeks to optimize food-energy-water systems",
      },
    ],
  },
  {
    slug: "nature-journaling",
    num: "04",
    title: "Community Engagement",
    tagline:
      "Building climate- and ecological literacy through community engagement",
    status: "Active",
    leads: ["Juhi Huda", "Hrishi Chandanpurkar"],
    description: `
In this digital age, people are increasingly living an isolated lifestyle that is disconnected from the community and their local ecosystems. Socioecological literacy and environmental connection are preconditions for community climate resilience — but current public engagement practices often fail to build lasting relationships between people and the landscapes they depend on.

**What we're doing:**

"We can't know what we can't observe. And we can't protect what we don't know". Based on this, we actively engage with the local communities, including our own Evergreen neighborhood, pursuing various activities.

**This includes:**
- **Nature journaling** is radically accessible — all you need is a notebook and a pencil or a pen. It scales from children to seniors, requires no scientific background, and has been shown to build the kind of slow, attentive relationship with place that is foundational to building community resilience. Nature journaling is not about drawing pretty pictures. But about thinking, wondering, and connecting the dots. Trained by [WildWonder.org](https://www.wildwonder.org/), a leading nature journaling education and training organization led by John Muir Laws, we apply principles such as "I observe", "I wonder", and "It reminds me of".
  - Leading nature journaling workshops in Calgary's Evergreen neighborhood and along the Bow River corridor
  - Documenting how consistent journaling practice changes participants' relationship to local ecosystems and climate change
  - Building a community archive of observations that captures phenological change over time
  - Connecting journaling communities to the broader citizen science and Indigenous land stewardship networks in the region
- Engaging with local non-profit organizations and the city to distill current frontier science on pressing challenges such as climate change and their implications for the local community
- Providing tools to reduce water, food, and energy dependence
- Stewarding local public open spaces such as Fish Creek Provincial Park
- Partnering with Evergreen Community Association to steward and maintain two little free libraries

    `,
    tags: [
      "Science Communication",
      "Community Engagement",
      "Nature Journaling",
      "Citizen Science",
      "Environmental Stewardship",
    ],
    outputs: [],
    relatedPubs: [],
    photos: [
      {
        src: "/images/nature_journal_plein_air.jpg",
        pos: "center 60%",
        caption:
          "In nature journaling, the questions, and the thought process that leads to them, matter more than the answer. Field page, Tuscany, Calgary, August 2026, sketched on site.",
      },
    ],
  },
];

// --- CONTACT ---
export const contact = {
  emails: [
    { label: "General Inquiries", address: "info@evergreenresilience.org" },
    { label: "Director of Science", address: "hrishi@evergreenresilience.org" },
    {
      label: "Director of Policy & Engagement",
      address: "juhi@evergreenresilience.org",
    },
  ],
  socialLinks: [
    // {
    //   label: "Google Scholar",
    //   url: "https://scholar.google.com/citations?user=jlwo8s8AAAAJ&hl=en",
    // },
    // { label: "GitHub", url: "https://github.com/hrishikeshac" },
    // {
    //   label: "ResearchGate",
    //   url: "https://www.researchgate.net/profile/Hrishikesh-Chandanpurkar",
    // },
  ],
};

// --- HERO PANEL --- (the sliding panel on the landing hero: news, links, projects)
// href starting with "/" is an internal page; otherwise opens in a new tab.
// image optional (the Freshwater Stocks slide uses a water-toned panel instead).
export const heroPanel = [
  {
    tag: "New", kicker: "Freshwater Stocks",
    title: "How are the global freshwater stores changing?",
    text: "A satellite-based dashboard of freshwater storage, from continents down to basins and provinces.",
    video: "/video/freshwaterstocks_tour.mp4", poster: "/images/freshwaterstocks_tour_poster.jpg",
    href: "https://freshwaterstocks.org", cta: "Explore the dashboard",
  },
  {
    tag: "Community", kicker: "Evergreen, Calgary",
    title: "Nature journaling outreach to build resilient communities",
    text: "Observe, wonder, and connect the dots, with a notebook and a pencil.",
    image: "/images/nature_journal_plein_air.jpg", pos: "center 60%",
    href: "/projects/nature-journaling/", cta: "Community engagement",
  },
  {
    tag: "Community", kicker: "Bow River Basin",
    title: "Bow River AI Network (BRAIN)",
    text: "A comprehensive decision support system based on cutting edge science, satellites, field observations, and AI.",
    image: "/images/hero_brbc_forum_2026.jpg", pos: "center 40%",
    href: "/projects/brain/", cta: "BRAIN project",
  },
  {
    tag: "News", kicker: "All of it",
    title: "ERI in the World",
    text: "What ERI has been up to, in one place.",
    image: "/images/hero_wwweek_2026_entrance.jpg", pos: "center 55%",
    href: "/news/", cta: "Read the news",
  },
];

// --- FEATURED: FRESHWATER STOCKS ---
// Facts here come from the Freshwater Stocks pitch (freshwaterstocks/freshwater_stocks_funding_pitch_pi.md).
export const freshwaterStocks = {
  url: "https://freshwaterstocks.org",
  badge: "New from ERI",
  headline: "How are the global freshwater stores changing?",
  blurb:
    "Freshwater Stocks turns satellite observations of water storage into an interactive dashboard. Start at a continent, drill down to a basin or province, read the trend, and export the data.",
  button: "Explore the dashboard",
};

// --- NEWS ---
// Interactions with media, conferences, community, publications.
// Add new items at the TOP. date: ISO "YYYY-MM-DD" or "YYYY-MM" or "YYYY".
// category: "Conference" | "Community" | "Publication" | "Media" | "Institute"
// Only list things that happened. image/link are optional.
const newsUnsorted = [
  {
    date: "2026-08-26",
    category: "Conference",
    title: "Panelist at Stockholm World Water Week",
    summary:
      "ERI spoke as a panelist at World Water Week, Stockholm, 23-27 August 2026 (theme: Water for People and Progress).",
    image: "/images/wwweek_2026_b.jpg",
    pos: "center 35%",
  },
  {
    date: "2026-08-25",
    category: "Conference",
    title: "At the WISE and Arizona State University booth, Stockholm World Water Week",
    summary:
      "ERI at the Water Innovations for a Sustainable Earth (WISE) exhibit at World Water Week, Stockholm, 23-27 August 2026.",
    image: "/images/wwweek_2026_a.jpg",
  },
  {
    date: "2026-11-15",
    category: "Community",
    title: "Mentoring students at the NASA Space Apps Challenge, Calgary",
    summary:
      "ERI mentored student teams at the NASA Space Apps Challenge, Calgary chapter.",
    image: "/images/nasa_space_apps_calgary_2026.jpg",
    credit: "Thulia Hsu",
  },
  {
    date: "2026-11-12",
    category: "Media",
    title: "Quoted in Bloomberg Opinion on the Colorado River",
    summary:
      "Bloomberg Opinion, \"The Colorado River's Problems Run Too Deep for El Niño to Solve\", quotes ERI's Hrishi Chandanpurkar.",
    link: "https://www.bloomberg.com/opinion/articles/2026-11-12/the-colorado-river-s-problems-run-too-deep-for-el-nino-to-solve",
  },
  {
    date: "2026-09",
    category: "Media",
    title: "Quoted in Live Science on where humans are adding and removing fresh water",
    summary:
      "Live Science, \"'It has become very dire in a lot of places': New map reveals exactly where humans are adding and removing precious fresh water on Earth\", quotes ERI's Hrishi Chandanpurkar.",
    link: "https://www.livescience.com/planet-earth/it-has-become-very-dire-in-a-lot-of-places-new-map-reveals-exactly-where-humans-are-adding-and-removing-precious-fresh-water-on-earth",
  },
  {
    date: "2026-08-29",
    category: "Community",
    title: "Nature journaling outreach to build resilient communities",
    summary:
      "A nature-journaling field page from Tuscany, Calgary: is it a sow thistle or a hawkweed? The questions, and a five- and a two-year-old's contributions, are all on the page.",
    image: "/images/nature_journal_plein_air.jpg",
    pos: "center 60%",
    project: "nature-journaling",
  },
  {
    date: "2026-06-11",
    category: "Conference",
    title: "Presenting at the AGU Chapman Conference on sea level projections",
    summary:
      "Updating Usable Projections of Future Sea Level, Montreal, QC, 8-11 June 2026.",
    image: "/images/hero_agu_chapman_2026.jpg",
    project: "global-water-cycle",
  },
  {
    date: "2026-05-06",
    category: "Community",
    title: "Satellite-observed basin state at the Bow River Basin Council Science Forum",
    summary:
      "Presented the satellite-observed state of the Bow River Basin to the regional watershed community.",
    image: "/images/hero_brbc_forum_2026.jpg",
    project: "brain",
  },
  {
    date: "2026-04",
    category: "Institute",
    title: "ERI is established",
    summary:
      "The Evergreen Resilience Institute is registered as an independent not-for-profit under the Canada Not-for-profit Corporations Act.",
  },
  {
    date: "2026-03-24",
    category: "Publication",
    title: "Key natural influences on groundwater storage changes in Central and Southern Arizona",
    summary: "Nature Scientific Reports.",
    link: "https://doi.org/10.1038/s41598-026-44132-0",
  },
  {
    date: "2025-11-04",
    category: "Publication",
    title: "Continental Drying: A Threat to Our Common Future",
    summary: "World Bank policy report.",
    link: "https://www.worldbank.org/continentaldrying",
  },
  {
    date: "2025-07-25",
    category: "Publication",
    title: "Unprecedented continental drying, shrinking freshwater availability, and increasing land contributions to sea level rise",
    summary: "Science Advances 11, eadx0298.",
    link: "https://doi.org/10.1126/sciadv.adx0298",
  },
];

// Newest first; "YYYY" or "YYYY-MM" dates sort as the start of the period.
const sortKey = (d) => d.padEnd(10, "-00").slice(0, 10).replace(/-$/, "");
export const news = [...newsUnsorted].sort((a, b) => (sortKey(b.date) > sortKey(a.date) ? 1 : sortKey(b.date) < sortKey(a.date) ? -1 : 0));
