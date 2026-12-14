export const SITE_CONFIG = {
  name: "Shakthi Gopi Kumar",
  shortName: "Shakthi",
  role: "Freelance Web Developer | SEO Specialist | Digital Marketing Enthusiast",
  headline: "I Build Digital Experiences That Turn Visitors Into Customers.",
  heroSubheadline:
    "From premium business websites and e-commerce experiences to SEO optimization, I help businesses establish a stronger digital presence.",
  brandSupport:
    "I help businesses build modern websites, create engaging digital experiences and improve their online visibility through practical SEO strategies.",
  availability: "Available for Freelance Projects",
  tagline: "Building meaningful digital experiences, one project at a time.",
  // Placeholder site URL — update to custom domain when deployed
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shakthi-portfolio.vercel.app",
  // Contact details (Email and LinkedIn only)
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "shakthigopikumar@gmail.com",
    linkedinUrl:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/shakthi-gopi-kumar-s-4855422ab/",
    githubUrl: "https://github.com/SHAKTHI-46",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "SEO Case Study", href: "/projects/smilecare-seo-audit", sectionId: "seo-case-study" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;

export const WHY_WORK_WITH_ME = [
  {
    title: "Business-Focused Approach",
    description:
      "Every layout, headline, and call to action is structured around what your visitors need to understand before they enquire, book, or buy.",
    tag: "Conversion & Clarity",
  },
  {
    title: "Modern Web Technologies",
    description:
      "Built with Next.js, React, TypeScript, and Tailwind CSS for fast page transitions, clean maintainable code, and responsive layouts across devices.",
    tag: "Reliable Engineering",
  },
  {
    title: "SEO-Aware Development",
    description:
      "Semantic HTML, metadata architecture, canonical URLs, sitemaps, robots.txt, and image optimization are baked into the build—not bolted on later.",
    tag: "Search Readiness",
  },
  {
    title: "Clear Communication",
    description:
      "Straightforward milestones, transparent progress updates, and honest expectations—without agency jargon or inflated promises.",
    tag: "Direct Collaboration",
  },
] as const;

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We clarify your business goals, target audience, core services or products, and the specific action you want visitors to take.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "I map out the site architecture, page hierarchy, content structure, and technical SEO foundations before writing code.",
  },
  {
    step: "03",
    title: "Design and Development",
    description:
      "I craft a clean, responsive interface and build it with modern frontend architecture, accessible forms, and smooth interactions.",
  },
  {
    step: "04",
    title: "Testing and Optimization",
    description:
      "Every route, breakpoint, link, metadata tag, image asset, and interactive flow is verified across desktop, tablet, and mobile.",
  },
  {
    step: "05",
    title: "Launch and Handover",
    description:
      "The site is deployed cleanly (e.g., on Vercel) with documentation, source access, and practical next steps for ongoing growth.",
  },
] as const;

export const TECH_STACK = [
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Python", "Django", "FastAPI"],
  },
  {
    category: "Database",
    items: ["Firebase", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Figma", "Vercel"],
  },
  {
    category: "Digital Marketing",
    items: [
      "Technical SEO",
      "On-page SEO",
      "Keyword Research",
      "Google Search Console",
      "Google Analytics",
      "Meta Ads Fundamentals",
    ],
  },
] as const;
