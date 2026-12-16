export const profile = {
  name: "Nita Subedi",
  role: "Computer Engineer",
  company: "Lemon Tech Nepal",
  email: "nitusubedi000@gmail.com",
  location: "Kathmandu, Nepal",
  location1: "Lalitpur, Nepal",
  availability: "Available for freelance & collaborations",
  timezone: "Asia/Kathmandu",
  lead: "Computer engineer and web developer at Lemon Tech Nepal, turning ideas into fast, clean and beautiful websites and web apps.",
  about: [
    "I'm a computer engineer turned web developer, currently building websites at Lemon Tech Nepal in Lalitpur. I enjoy the whole journey from a rough idea to a polished, working product: clean React interfaces, WordPress sites that clients can manage easily, and solid logic underneath.",
    "My engineering background keeps me curious about how things work beyond the browser, from databases and algorithms to AI and machine learning. I love learning new tools and turning small ideas into real projects.",
  ],
  stats: [
    { n: 1, label: "Years of experience" },
    { n: 8, label: "Projects delivered" },
  ],
  focus: [
    {
      icon: "🌐",
      title: "Frontend",
      text: "Responsive, fast interfaces with React.js, JavaScript, HTML and CSS.",
    },
    {
      icon: "🧩",
      title: "WordPress",
      text: "Custom sites and themes that clients can easily manage themselves.",
    },
    {
      icon: "⚙️",
      title: "Backend & Data",
      text: "APIs and SQL databases that keep everything reliable.",
    },
    {
      icon: "🤖",
      title: "AI & Learning",
      text: "Exploring Python and AI/ML to build smarter products.",
    },
  ],
};

export const projects = [
  {
    title: "Hotel Ved Palace",
    cat: "client",
    featured: true,
    accent: "b",
    mark: "Ved",
    host: "hotelvedpalace.com",
    desc: "Website for a hotel in Kanchanpur, Nepal. Built in Elementor with custom premium sections, including one for investment opportunities.",
    tech: ["WordPress", "Elementor", "Custom CSS"],
    live: "https://hotelvedpalace.com/",
  },
  {
    title: "Artha Siddhi Fund",
    cat: "client",
    featured: true,
    accent: "a",
    mark: "Artha",
    host: "arthasiddhifund.com",
    desc: "Website for an investment fund, built on a custom WordPress theme with content managed through ACF fields.",
    tech: ["WordPress", "PHP", "ACF", "Custom theme"],
    live: "https://arthasiddhifund.com/",
  },
  {
    title: "Hotel Management Website",
    cat: "intern",
    accent: "c",
    mark: "Rooms",
    desc: "Dynamic hotel website with room listings, booking pages, payment gateway integration and customer inquiry forms.",
    tech: ["WordPress", "Booking", "Payments"],
  },
  {
    title: "Consultancy Website",
    cat: "intern",
    accent: "a",
    mark: "Consult",
    desc: "Laravel-based consultancy website. I built and maintained pages, fixed bugs and suggested UI/UX improvements.",
    tech: ["Laravel", "UI/UX"],
  },
  {
    title: "Blog Hub",
    cat: "personal",
    accent: "c",
    mark: "Blog",
    desc: "My final-year engineering project: a blogging platform.",
    tech: [], // add the stack here, e.g. ["React", "Node", "MongoDB"]
    code: "https://github.com/Nitasubedi/blogHub",
  },
];

export const skills = [
  { name: "HTML & CSS", level: 92 },
  { name: "WordPress", level: 90 },
  { name: "React / JavaScript", level: 85 },
  { name: "Python / AI", level: 82 },
  { name: "Git & GitHub", level: 80 },
  { name: "REST APIs", level: 78 },
  { name: "SQL / Databases", level: 75 },
];

export const toolbox = [
  {
    title: "Frontend",
    color: "var(--b)",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind"],
  },
  { title: "CMS & Design", color: "var(--c)", items: ["WordPress", "Figma"] },
  {
    title: "Backend & Data",
    color: "var(--a)",
    items: ["REST APIs", "SQL", "Python"],
  },
  {
    title: "Workflow",
    color: "var(--b)",
    items: ["Git & GitHub", "VS Code", "Responsive design"],
  },
];

export const learning = ["Next.js", "TypeScript"];
export const softSkills = ["Problem solving", "Teamwork", "Fast learner"];

export const ticker = [
  "C++",
  "Javascript",
  "Python",
  "React.js",
  "WordPress",
  "AI/ML",
  "GitHub",
  "SQL",
];

// Replace your existing `journey` export in data.js with this one.
export const journey = [
  {
    year: "2025",
    kind: "work",
    current: true,
    when: "Dec 2025 – Present",
    title: "Web Developer, Lemon Tech Nepal",
    text: "Build and maintain client websites in WordPress, from custom PHP themes to Elementor builds. Own the full cycle: design mockups, responsive development, plugin integration (forms, bookings), and SEO and speed optimization. Live work includes Hotel Ved Palace and Artha Siddhi Fund.",
    tags: ["WordPress", "PHP", "Elementor", "SEO"],
  },
  {
    year: "2025",
    kind: "work",
    when: "Feb 2025 – June 2025",
    title: "Web Development Intern, SkillPrompt Pvt. Ltd.",
    text: "Helped build a hotel management website on WordPress, with responsive room listings, booking pages, payment gateway integration and customer inquiry forms, all optimized for mobile and SEO.",
    tags: ["WordPress", "Booking system", "Payments"],
  },
  {
    year: "2024",
    kind: "work",
    when: "June 2024 – Nov 2024",
    title: "Web Development Intern, NCT SOFT Pvt. Ltd.",
    text: "Worked with the development team on a Laravel-based consultancy website: built and maintained pages, fixed bugs, and suggested UI/UX improvements.",
    tags: ["Laravel", "UI/UX"],
  },
  {
    year: "2024",
    kind: "edu",
    when: "2018 – 2024",
    title: "B.E. Computer, Lumbini Engineering College",
    text: "Pokhara University. Studied computer engineering with a focus on software development. Final project: Blog Hub, a blogging platform.",
  },
];

export const socials = [
  {
    label: "GitHub",
    handle: "Nitasubedi",
    url: "https://github.com/Nitasubedi",
    icon: "github",
  },
  {
    label: "LinkedIn",
    handle: "Nita Subedi",
    url: "https://www.linkedin.com/in/nita-subedi/",
    icon: "linkedin",
  },
];
