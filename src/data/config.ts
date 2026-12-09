const config = {
  title: "Mohamed El Kacemi | Full-Stack Web Developer",
  description: {
    long: "Explore the portfolio of Mohamed El Kacemi (Mad), a full-stack web developer from Morocco building interactive web experiences, local-first desktop apps and real products: StageLink, a complete school management system, an e-commerce template, a SOC console and more. Open to internship opportunities. Let's build something useful together!",
    short:
      "Portfolio of Mohamed El Kacemi, a full-stack web developer creating interactive web experiences and local-first apps. Open to internship opportunities.",
  },
  keywords: [
    "Mohamed El Kacemi",
    "Mad",
    "portfolio",
    "full-stack developer",
    "web development",
    "Morocco",
    "React",
    "Next.js",
    "PHP",
    "Laravel",
    "Python",
    "StageLink",
    "ARGUS SOC",
    "PhotosMng",
    "3D animations",
    "interactive websites",
  ],
  author: "Mohamed El Kacemi",
  email: "contact.mohamedelkacemi@gmail.com",
  // NEXT_PUBLIC_SITE_URL overrides this when a custom domain is connected.
  // Fallback is the real deployed origin so canonical/OG/sitemap never
  // point at an unowned domain.
  site: (process.env.NEXT_PUBLIC_SITE_URL || "https://mohamed-el-kacemi.vercel.app").replace(/\/$/, ""),

  // GitHub stars button stays hidden until githubRepo is set to the real repo name.
  githubUsername: "contactmohamedelkacemi-dot",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image-v2.png";
  },
  social: {
    twitter: "https://x.com/med_elka00",
    linkedin: "https://www.linkedin.com/in/mohamed-el-kacemi-881655367/",
    instagram: "https://www.instagram.com/med_elka00",
    discord: "https://discord.com/users/763734469592088577",
    github: "https://github.com/contactmohamedelkacemi-dot",
  },
};
export { config };
