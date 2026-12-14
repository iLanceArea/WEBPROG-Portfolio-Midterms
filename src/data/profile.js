// ---------------------------------------------------------------
//  All portfolio content lives here as arrays/objects.
//  Components render them with .map() (unique `key` on every item).
// ---------------------------------------------------------------

export const profile = {
  name: "Lance Eleria",
  school: "Asia Pacific College, Makati City",
  githubUser: "iLanceArea",
  github: "https://github.com/iLanceArea",
  // Add your email so the contact form can open a ready-to-send message.
  email: "",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  badge: "Open for OJT • Makati City",
  greeting: "Hi, I'm",
  role: "Student Developer",
  slogan: "Code. Compete. Conquer.",
  intro:
    "2nd-year IT student at Asia Pacific College, Makati. I build responsive web apps with React, and I play to win.",
  photo: "", // e.g. "images/myself.jpg" (file must be inside /public)
  resume: "", // e.g. "resume.pdf" (file must be inside /public)
};

export const about = [
  "I am an eager learner with a strong interest in web development and continuously improving my technical skills. I aspire to become a Network Engineer, driven by my curiosity about networking technologies and my passion for learning new things in the field of Information Technology.",
];

export const journey = [
  {
    id: 1,
    org: "Asia Pacific College",
    role: "JPCS – APC Chapter, Assistant Director for Secretariat",
    period: "2025 – Present",
    points: ["Prepares important documents and supports the behind-the-scenes work of JPCS."],
  },
  {
    id: 2,
    org: "National Certificate II Holder",
    role: "Specialized in Computer Systems Servicing",
    period: "2024 – 2028",
    points: ["Configuring routers and modems, fixing cabling. Mostly networking."],
  },
];

export const projects = [
  {
    id: 1,
    title: "APC Shuttle Tracker",
    type: "Mobile App",
    date: "2024",
    description:
      "A mobile app that lets Asia Pacific College students see the real-time location and schedule of campus shuttles. It helps commuters plan their trips and cut down waiting time. I built it to apply my development skills to a practical, everyday problem for my school community.",
    tech: ["React Native", "Firebase"],
    isCompleted: true,
    live: "",
    github: "",
  },
  {
    id: 2,
    title: "Makati Cafeteria Queue App",
    type: "Web App",
    date: "2025",
    description:
      "A web app concept that helps students skip the long cafeteria lines at the Makati campus by queuing digitally and checking wait times. Currently in progress.",
    tech: ["React", "Node.js"],
    isCompleted: false,
    live: "",
    github: "",
  },
  {
    id: 3,
    title: "SoCIT Org Portal",
    type: "Website",
    date: "2025",
    description:
      "A web platform for the School of Computing and Information Technologies (SoCIT) that centralizes student organization information in one place. Students can browse organizations, stay updated on their activities, and connect with the communities they want to join.",
    tech: ["React", "Sass"],
    isCompleted: true,
    live: "",
    github: "",
  },
  {
    id: 4,
    title: "WebProg Developer Portfolio",
    type: "Website",
    date: "2026",
    description:
      "This site: a responsive single page portfolio with persistent dark mode, project filter and search, a details modal, a validated contact form and live GitHub repositories fetched from the public API.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    isCompleted: true,
    live: "",
    github: "",
  },
];

export const skillList = [
  { name: "JavaScript (ES6)", group: "Languages" },
  { name: "SQL", group: "Languages" },
  { name: "React", group: "Frontend" },
  { name: "HTML & CSS", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Sass", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Networking", group: "Networking" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "VS Code", group: "Tools" },
];

export const achievements = [
  {
    id: 1,
    title: "With High Honors",
    category: "Academics",
    year: 2024,
    description: "Included in the upper 10% of the batch.",
  },
  {
    id: 2,
    title: "CSS (Computer Systems Servicing) Champion",
    category: "Tech",
    year: 2024,
    description: "School division tournament showcasing our networking skills.",
  },
  {
    id: 3,
    title: "Tech Husay Vice President",
    category: "Leadership",
    year: 2024,
    description: "Founding member of Tech Husay, which led my school into creating projects.",
  },
];

// Cards with an empty url are hidden automatically.
export const socials = [
  { id: "github", label: "GitHub", cta: "Follow", url: "https://github.com/iLanceArea" },
  {
    id: "linkedin",
    label: "LinkedIn",
    cta: "Connect",
    url: "https://www.linkedin.com/in/lance-eleria-34a433378/",
  },
  { id: "facebook", label: "Facebook", cta: "Message", url: "https://www.facebook.com/share/193xCP66GB/" },
];

export const photos = [
  { id: 1, src: "images/friends.jpg", caption: "Group photo with my closest friends in SHS!" },
  { id: 2, src: "images/myself.jpg", caption: "Just me!" },
  { id: 3, src: "images/Spolarium.jpg", caption: "Trying to be an aesthetic person with the Spoliarium." },
];
