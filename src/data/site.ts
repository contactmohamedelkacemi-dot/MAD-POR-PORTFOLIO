/** Edit personal details, copy, projects, skills, and links here. */
export const site = {
  name: "Mohamed El Kacemi",
  brand: "Mad",
  role: "Full-Stack Web Developer",
  location: "Morocco",
  email: "contact@mohamedelkacemi.dev",
  domain: "mohamedelkacemi.dev",
  url: "https://mohamedelkacemi.dev",
  resume: "/Mohamed_El_Kacemi_Resume.pdf",
  photo: "REPLACE_ME", // Optional: add /portrait.webp and place it in public/.
  availability: "Open to internships",
  intro: "I build web apps, dashboards and APIs that make everyday work easier.",
  signalWords: ["React", "Next.js", "TypeScript", "Laravel", "MySQL", "Python", "REST APIs"],
  about: [
    "I’m Mohamed, a full-stack developer based in Morocco. I design and build useful software across the entire web stack — from the first interface to the database behind it.",
    "I care about clean architecture, security, performance, and the details people actually feel. My favorite work solves a real problem and keeps working after launch."
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/contactmohamedelkacemi-dot" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-el-kacemi-881655367/" },
    { label: "X", href: "https://x.com/med_elka00" },
    { label: "Instagram", href: "https://www.instagram.com/med_elka00" },
    { label: "Discord", href: "https://discord.com/users/763734469592088577" }
  ],
  stack: [
    { group: "Frontend", detail: "From a mobile layout to an application tracker, I build interfaces that keep the next action clear.", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { group: "Backend", detail: "I connect screens to business rules, from verifying applicants to recording stock movements.", items: ["Laravel", "PHP", "Node.js", "Python", "REST APIs"] },
    { group: "Database", detail: "I model the relationships behind a product, like students, classes and attendance records.", items: ["MySQL", "SQLite"] },
    { group: "Tools", detail: "I use design files and version history to keep each change easy to review.", items: ["Git", "GitHub", "Figma"] },
    { group: "Currently learning", detail: "I’m studying how the interface, API and database work together in a full-stack application.", items: ["Full-stack web development"] }
  ],
  projects: [
    {
      number: "01",
      slug: "stagelink",
      views: ["Home", "Offers", "Applications"],
      screens: ["/projects/offres.png", "/projects/candidatures.png"],
      title: "StageLink",
      category: "Internship platform",
      image: "/projects/stagelink.png",
      imageAlt: "StageLink internship platform interface",
      problem: "Students need a clearer route from discovery to a tracked internship application.",
      solution: "A platform connecting students and companies, with guided offers, applications, and verification workflows.",
      features: ["Offer discovery", "Application tracking", "Admin verification"],
      stack: ["React", "Laravel", "PHP", "MySQL"],
      live: "REPLACE_ME", // Add verified public URL when available.
      source: "REPLACE_ME" // Add verified repository URL when available.
    },
    {
      number: "02",
      slug: "stockpro",
      views: ["Dashboard", "Inventory", "Movements"],
      screens: ["/projects/inventaire.png", "/projects/mouvements.png"],
      title: "StockPro",
      category: "Inventory dashboard",
      image: "/projects/stockpro.png",
      imageAlt: "StockPro inventory dashboard interface",
      problem: "Small shops can lose track of quantities and stock movement in spreadsheets.",
      solution: "A focused inventory workspace for products, movements, alerts, and stock value.",
      features: ["Stock movements", "Low-stock alerts", "Inventory overview"],
      stack: ["PHP", "MySQL", "JavaScript"],
      live: "REPLACE_ME",
      source: "REPLACE_ME"
    },
    {
      number: "03",
      slug: "school-admin",
      views: ["Overview", "Students", "Timetable"],
      screens: ["/projects/etudiants.png", "/projects/emploi.png"],
      title: "School Admin",
      category: "Education operations",
      image: "/projects/school-admin.png",
      imageAlt: "School administration platform interface",
      problem: "School teams need one place to coordinate records, schedules, and attendance.",
      solution: "An administration platform for students, teachers, classes, reports, and communication.",
      features: ["Attendance", "Schedules", "Reports"],
      stack: ["Django", "Python", "SQLite"],
      live: "REPLACE_ME",
      source: "REPLACE_ME"
    }
  ],
  services: [
    { title: "Business websites", detail: "Distinctive, fast sites built to explain your value and invite action." },
    { title: "Web applications", detail: "Useful interfaces backed by thoughtful product logic." },
    { title: "Dashboards", detail: "Clear views of complex operations and data." },
    { title: "APIs", detail: "Reliable foundations that connect products and services." },
    { title: "Automation", detail: "Smaller workflows and tools that remove repeat work." },
    { title: "Maintenance", detail: "Performance, fixes, and improvements after launch." }
  ],
  process: [
    { step: "01", title: "Understand", detail: "Clarify the audience, problem, and outcome." },
    { step: "02", title: "Shape", detail: "Map the experience and technical foundation." },
    { step: "03", title: "Build", detail: "Develop, test, and refine in visible iterations." },
    { step: "04", title: "Launch", detail: "Deploy, check the details, and keep improving." }
  ],
  timeline: [
    { period: "2026 — present", type: "Experience", title: "Full-stack development", place: "Personal & academic projects · Morocco", detail: "Building web products with React, PHP, Laravel, Python, and SQL." },
    { period: "2026 — present", type: "Experience", title: "Software development", place: "Personal software projects · Morocco", detail: "Exploring local-first tools, automation, and data workflows." },
    { period: "REPLACE_ME", type: "Education", title: "Digital Development Training", place: "Full Stack Web Development", detail: "My end-of-studies project, StageLink, connects students with internships and short assignments." }
  ]
} as const;
