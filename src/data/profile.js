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
  { id: "certificates", label: "Certificates" },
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
    title: "Rift Notes",
    type: "Website",
    category: "Web",
    course: "WebProg",
    date: "2026",
    description:
      "A personal website of League of Legends articles and a champion \"Rift Oracle\" that suggests a pick for your lane. Built for my Web Programming class to practice layout, navigation and reusable content blocks.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/projects/rift-notes.jpg",
    live: "",
    github: "",
  },
  {
    id: 2,
    title: "IT Portfolio",
    type: "Website",
    category: "Web",
    course: "WebProg",
    date: "2026",
    description:
      "My earlier IT portfolio page, with a profile card and a \"Tools I use\" section for Canva, Figma, Notion and CapCut. A dark themed, card based layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/projects/it-portfolio.jpg",
    live: "",
    github: "",
  },
  {
    id: 3,
    title: "Mini Expense Tracker",
    type: "Web App",
    category: "Web",
    course: "WebProg",
    date: "2026",
    description:
      "A small expense tracker where you add a title, amount and category, filter by category and see the running total. A practice project for forms and state.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/projects/mini-expense-tracker.jpg",
    live: "",
    github: "",
  },
  {
    id: 4,
    title: "Botanical Lore",
    type: "UI Design",
    category: "Design",
    course: "USERDES",
    date: "2026",
    description:
      "A flower encyclopedia and plant identifier concept: \"Find the perfect flower for the people who matter most.\" Designed with clean typography, generous spacing and a soft, friendly palette.",
    tech: ["UI/UX", "Web Design"],
    image: "images/projects/botanical-lore.jpg",
    live: "",
    github: "",
  },
  {
    id: 5,
    title: "Mini Light Lab",
    type: "Lab Activity",
    category: "Embedded",
    course: "PEMBEDS",
    date: "2026",
    description:
      "Embedded systems lab where I wired an LED on a breadboard to a microcontroller and programmed it to turn on and off.",
    tech: ["Arduino", "C++", "Electronics"],
    image: "images/projects/mini-light-lab.jpg",
    live: "",
    github: "",
  },
  {
    id: 6,
    title: "Photo Resistor Lab",
    type: "Lab Activity",
    category: "Embedded",
    course: "PEMBEDS",
    date: "2026",
    description:
      "Lab activity using a photoresistor to read the surrounding light level and react to it through the microcontroller.",
    tech: ["Arduino", "C++", "Sensors"],
    image: "images/projects/photo-resistor-lab.jpg",
    live: "",
    github: "",
  },
  {
    id: 7,
    title: "Servo Motor Lab",
    type: "Lab Activity",
    category: "Embedded",
    course: "PEMBEDS",
    date: "2026",
    description:
      "Lab activity on controlling a servo motor from the microcontroller, using a potentiometer and breadboard wiring.",
    tech: ["Arduino", "C++", "Actuators"],
    image: "images/projects/servo-motor-lab.jpg",
    live: "",
    github: "",
  },
  {
    id: 8,
    title: "Temperature & Humidity Monitor",
    type: "Lab Activity",
    category: "Embedded",
    course: "PEMBEDS",
    date: "2026",
    description:
      "Lab activity that reads a temperature and humidity sensor and shows the values live on an I2C LCD screen.",
    tech: ["Arduino", "C++", "LCD", "Sensors"],
    image: "images/projects/temp-humidity-lab.jpg",
    live: "",
    github: "",
  },
];

// Certificates: `image` is a preview, `file` is the original PDF (both inside /public).
export const certificates = [
  { id: 1, title: "Tech Barangay: AWS x WordPress x Notion", issuer: "AWS Student Builder Group, APC", date: "Nov 14, 2026", type: "Participation", skills: ["AWS", "WordPress", "Notion"], image: "images/certificates/aws-tech-barangay.jpg", file: "certificates/aws-tech-barangay.pdf" },
  { id: 2, title: "Learning Git and GitHub", issuer: "LinkedIn Learning", date: "Dec 4, 2026", type: "Completion", skills: ["Git", "GitHub"], image: "images/certificates/git-github.jpg", file: "certificates/git-github.pdf" },
  { id: 3, title: "HTML, CSS, and JavaScript: Building the Web", issuer: "LinkedIn Learning", date: "Nov 11, 2026", type: "Completion", skills: ["HTML", "CSS", "Web Development"], image: "images/certificates/html-css-js.jpg", file: "certificates/html-css-js.pdf" },
  { id: 4, title: "Programming Foundations: Databases", issuer: "LinkedIn Learning", date: "Nov 13, 2026", type: "Completion", skills: ["Databases", "Database Development"], image: "images/certificates/databases.jpg", file: "certificates/databases.pdf" },
  { id: 5, title: "React Essential Training", issuer: "LinkedIn Learning", date: "Nov 8, 2026", type: "Completion", skills: ["React.js", "Front-End Development"], image: "images/certificates/react-essential.jpg", file: "certificates/react-essential.pdf" },
  { id: 6, title: "Python: Recursion", issuer: "LinkedIn Learning", date: "May 10, 2026", type: "Completion", skills: ["Python", "Programming"], image: "images/certificates/py-recursion.jpg", file: "certificates/py-recursion.pdf" },
  { id: 7, title: "Python Data Structures: Trees", issuer: "LinkedIn Learning", date: "May 14, 2026", type: "Completion", skills: ["Python", "Data Structures"], image: "images/certificates/py-trees.jpg", file: "certificates/py-trees.pdf" },
  { id: 8, title: "Python Data Structures: Stacks, Deques, and Queues", issuer: "LinkedIn Learning", date: "Apr 29, 2026", type: "Completion", skills: ["Python", "Data Structures"], image: "images/certificates/py-stacks-queues.jpg", file: "certificates/py-stacks-queues.pdf" },
  { id: 9, title: "Python Data Structures: Linked Lists", issuer: "LinkedIn Learning", date: "Apr 19, 2026", type: "Completion", skills: ["Python", "Data Structures"], image: "images/certificates/py-linked-lists.jpg", file: "certificates/py-linked-lists.pdf" },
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
