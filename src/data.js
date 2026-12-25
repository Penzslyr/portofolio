// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Effendi Prakoso",
  email: "fendi.prakoso048@gmail.com",
  phone: "+6282143941519",
  phoneLabel: "+62 821 4394 1519",
  github: "https://github.com/Penzslyr",
  linkedin: "https://www.linkedin.com/in/effendi-prakoso/",
  cv: "/Effendi-Prakoso-CV.pdf",
};

export const certifications = [
  {
    name: "Back-End Developer, ABAP Cloud",
    date: "Issued Nov 2025, valid to Nov 2027",
  },
  {
    name: "SAP Generative AI Developer",
    date: "Issued Dec 2026, valid to Dec 2027",
  },
  { name: "Integration Developer", date: "Issued 2026" },
];

export const experience = [
  {
    role: "Associate SAP Consulting",
    place: "PwC South East Asia Consulting",
    type: "Full-time",
    dates: "Sep 2025 – Present",
    current: true,
    points: [
      "ABAP development on SAP S/4HANA implementation and application management (AMS) projects.",
      "Custom reports, interfaces, enhancements and forms, from technical design through testing and transport.",
    ],
  },
  {
    role: "React Native Developer",
    place: "Berijalan",
    type: "Freelance",
    dates: "Aug 2023 – Feb 2024",
    points: [
      "Fixed bugs and built features and UI components for an internal React Native project.",
      "Helped migrate existing React Native applications, with work tracked in Jira.",
    ],
  },
  {
    role: "Generasi Gigih Fullstack Engineer",
    place: "GoTo Impact Foundation",
    type: "Apprenticeship",
    dates: "Jun 2023 – Oct 2023",
    points: [
      "Full-stack training on MongoDB, Express, React and Node.js, alongside professional English.",
      "Built a Tokopedia Play clone, front end and API, as the midterm project.",
    ],
  },
  {
    role: "Bootcamp Technocenter, Batch 6",
    place: "Berijalan",
    type: "Internship",
    dates: "Feb 2023 – Jun 2023",
    points: [
      "Worked on the front end of an employee assessment platform in OutSystems.",
      "Trained in TOADS, Scrum and React Native.",
    ],
  },
  {
    role: "Independent Study, React and React Native",
    place: "Hacktiv8 Indonesia",
    type: "Study program",
    dates: "Aug 2022 – Dec 2022",
    points: [
      "Built four projects in a team of three: a news site, an online store, a hotel booking app and a movie search.",
    ],
  },
  {
    role: "Bachelor’s degree, Informatics",
    place: "Universitas Atma Jaya Yogyakarta",
    type: "GPA 3.58 / 4.00",
    dates: "Aug 2019 – Nov 2024",
    points: [],
  },
];

export const skills = [
  {
    group: "SAP",
    items: ["ABAP", "ABAP Cloud", "SAP S/4HANA", "SAP Fiori", "SAPUI5"],
  },
  {
    group: "Web and mobile",
    items: ["React", "React Native", "JavaScript", "TypeScript", "Redux"],
  },
  {
    group: "Back end and data",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "MySQL", "Laravel"],
  },
  { group: "Ways of working", items: ["Git", "Scrum", "Jira"] },
];

// The two projects told in full, with the reasons behind them.
export const stories = [
  {
    title: "SAP S/4HANA Skill Tree",
    year: "2026",
    summary:
      "An interactive map of how SAP S/4HANA runs a business end to end. Open any step to see its transaction, tables, journal entry, and the CDS views, APIs and BAdIs a developer would use to extend it.",
    facts: [
      { value: "4", label: "value streams" },
      { value: "29", label: "process steps" },
      { value: "7", label: "FI/CO simulators" },
    ],
    reasons: [
      {
        title: "The problem",
        text: "I write ABAP, and I wanted to understand the business process around the code. I built this for myself, as a way to learn it.",
      },
      {
        title: "Why a map",
        text: "One purchase passes through purchasing, the warehouse and finance. On a map I can follow it from the first request to the payment, and see what the business does and what gets posted at each step.",
      },
      {
        title: "The hard part",
        text: "Getting the SAP details right, because a wrong entry would teach me the wrong thing. Automated tests check that debit equals credit in every simulator scenario, and object names I could not confirm were left out.",
      },
    ],
    stack: "React, TypeScript, Vite, Tailwind CSS",
    live: "https://sap-skill-tree.vercel.app",
    image: "/skill-tree.webp",
    imageAlt:
      "SAP S/4HANA Skill Tree with the Goods Receipt step open, showing its transaction, documents and checks.",
  },
  {
    title: "Tengahin",
    year: "2026",
    summary:
      "Meet in the middle: friends share a rough location in a lobby, then vote on a cafe or restaurant that is a fair trip for everyone.",
    reasons: [
      {
        title: "The problem",
        text: "I wanted to hang out with friends, but we live far apart and nobody could tell where the middle was.",
      },
      {
        title: "Why not the average",
        text: "An average drifts towards whichever side has more people. Tengahin takes the centre of the smallest circle that holds everyone, then ranks places mainly by the longest trip anyone has to make.",
      },
      {
        title: "The hard part",
        text: "Using people’s locations without holding on to them. The phone rounds each one to a grid of about 500 metres before sending it, and every lobby is deleted within 24 hours.",
      },
    ],
    stack: "React, TypeScript, Leaflet, Redis",
    credit: "Map data © OpenStreetMap contributors.",
    live: "https://tengahin-psi.vercel.app",
    image: "/tengahin.webp",
    imageAlt:
      "Tengahin with four friends on a map of Yogyakarta. Three start in the north and one in the south, and the top place is 7.8 to 9.4 km from each of them.",
  },
];

// Leave out `code` for private repositories: visitors would only get a 404.
export const projects = [
  {
    title: "Pamper Rush",
    year: "2026",
    text: "A cozy salon time management game for iPhone, playable in Safari. In progress.",
    stack: "TypeScript, Phaser, Vite",
  },
  {
    title: "Task API",
    year: "2025",
    text: "REST API for personal tasks, with registration, login and JWT-protected routes.",
    stack: "TypeScript, Express, Prisma, PostgreSQL",
    code: "https://github.com/Penzslyr/TaskApi-express",
  },
  {
    title: "AI Playlist Generator",
    year: "2025",
    text: "Suggests ten songs for your mood, activity and vibe using a DeepSeek model running locally, and connects to Spotify.",
    stack: "React, DeepSeek, LM Studio, Spotify API",
    code: "https://github.com/Penzslyr/ai-playlist-generator",
  },
  {
    title: "Angkringan Bonsuwong",
    year: "2024",
    text: "Ordering app for a Yogyakarta food stall, with promos and order history.",
    stack: "React, Material UI, Express, MongoDB",
    code: "https://github.com/Penzslyr/customer-fe",
  },
  {
    title: "Tokopedia Play Clone",
    year: "2023",
    text: "Video shopping page with embedded videos, product lists and viewer comments.",
    stack: "React, Chakra UI, Express, MongoDB",
    code: "https://github.com/Penzslyr/tokopediaplayclone-fe",
  },
  {
    title: "Movie Search",
    year: "2022",
    text: "Search films and open their details. Built in a team of three.",
    stack: "React, Redux Toolkit, Tailwind, OMDb API",
    code: "https://github.com/Penzslyr/SIB_React_005_FP4",
    live: "https://sib-react-005-fp-4.vercel.app",
  },
  {
    title: "Hotel Booking App",
    year: "2022",
    text: "Mobile app to search hotels, save favourites and review bookings. Built in a team of three.",
    stack: "React Native, Expo, Redux Toolkit, NativeWind",
    code: "https://github.com/Penzslyr/SIB_React_005_FP3",
  },
  {
    title: "Online Store",
    year: "2022",
    text: "Shop with a cart that respects stock, plus an admin view for stock updates and sales recap. Built in a team of three.",
    stack: "React, Redux Toolkit, Tailwind, Fake Store API",
    code: "https://github.com/Penzslyr/SIB_React_005_FP2",
  },
  {
    title: "News Site",
    year: "2022",
    text: "Browse news by topic, search by keyword and save articles for later. Built in a team of three.",
    stack: "React, Redux Toolkit, Chakra UI, News API",
    code: "https://github.com/Penzslyr/SIB_React_005_FP1",
  },
  {
    title: "AJR Revolution",
    year: "2022",
    text: "Admin system for assets, drivers, staff schedules and promos, with a companion Android app. University project.",
    stack: "Laravel, PHP, Java for Android",
  },
];
