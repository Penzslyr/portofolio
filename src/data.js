// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Effendi Prakoso",
  email: "fendi.prakoso048@gmail.com",
  phone: "+6282143941519",
  phoneLabel: "+62 821 4394 1519",
  github: "https://github.com/Penzslyr",
  linkedin: "https://www.linkedin.com/in/effendi-prakoso/",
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

export const featured = {
  title: "SAP S/4HANA Skill Tree",
  year: "2026",
  summary:
    "An interactive map of how SAP S/4HANA runs a business end to end. Open any step to see its transaction, tables, journal entry, and the CDS views, APIs and BAdIs a developer would use to extend it.",
  facts: [
    { value: "4", label: "value streams" },
    { value: "29", label: "process steps" },
    { value: "7", label: "FI/CO simulators" },
  ],
  stack: "React, TypeScript, Vite, Tailwind CSS",
  live: "https://sap-skill-tree.vercel.app",
  image: "/skill-tree.webp",
  imageAlt:
    "SAP S/4HANA Skill Tree with the Goods Receipt step open, showing its transaction, documents and checks.",
};

// Leave out `code` for private repositories: visitors would only get a 404.
export const projects = [
  {
    title: "Tengahin",
    year: "2026",
    text: "Meet in the middle: friends share a rough location in a lobby, then vote on a cafe or restaurant that is a fair trip for everyone.",
    stack: "React, TypeScript, Leaflet, Redis",
    live: "https://tengahin-psi.vercel.app",
  },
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
