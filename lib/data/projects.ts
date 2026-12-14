export type ProjectCategory =
  | "Website Development"
  | "E-commerce"
  | "SEO & Digital Marketing"
  | "Full-Stack Development"
  | "Machine Learning";

export interface FeaturedProject {
  slug: string;
  title: string;
  shortTitle: string;
  highlightRole: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  description: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyHref: string;
  status: "Completed" | "Source Pending" | "Audited & Implemented";
  disclaimer?: string;
  isSourceAvailable: boolean;
  missingNotice?: string;
  screenshots: {
    label: string;
    src?: string;
    alt: string;
    caption: string;
  }[];
}

export interface AdditionalProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  categories: ProjectCategory[];
  status: "Completed" | "In Progress" | "Concept";
  note: string;
  accentLabel: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "smilecare-dental",
    title: "SmileCare Dental Clinic — Modern Dental Website",
    shortTitle: "SmileCare Dental Clinic",
    highlightRole: "Website Development",
    category: "Website Development",
    categories: ["Website Development", "Full-Stack Development"],
    description:
      "Designed and developed a modern, responsive dental clinic website featuring treatment pages, specialist profile sections, interactive appointment UI and a professional user experience.",
    technologies: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    features: [
      "Premium homepage with hero banner and clinic overview",
      "Responsive navigation bar with mobile menu",
      "Dedicated dental treatment pages",
      "Doctor profile cards and specialist sections",
      "Interactive appointment form demonstration",
      "Contact page with clinic map component",
      "FAQ accordion for patient questions",
      "Next.js Image optimization (AVIF/WebP)",
    ],
    liveUrl: "https://smilecare-website-vw8d.vercel.app/",
    githubUrl: "https://github.com/SHAKTHI-46/smilecare-website",
    caseStudyHref: "/projects/smilecare-dental",
    status: "Completed",
    disclaimer:
      "This is a fictional dental clinic website developed for portfolio demonstration. All clinic information, doctors, contact details, reviews, ratings, certifications and pricing are illustrative sample data.",
    isSourceAvailable: true,
    screenshots: [
      {
        label: "Homepage",
        src: "/projects/smilecare/hero-clinic.jpg",
        alt: "SmileCare Dental Clinic modern reception and clinic hero visual",
        caption: "Homepage hero & clinic introduction",
      },
      {
        label: "Treatments",
        src: "/projects/smilecare/treatment-cleaning.jpg",
        alt: "SmileCare dental cleaning and preventive care treatment visual",
        caption: "Dental treatments showcase",
      },
      {
        label: "Doctors",
        src: "/projects/smilecare/doctor-ananya.jpg",
        alt: "SmileCare specialist dentist profile card visual",
        caption: "Specialist doctor profile cards",
      },
      {
        label: "Contact & Reception",
        src: "/projects/smilecare/about-reception.jpg",
        alt: "SmileCare clinic reception and contact section visual",
        caption: "About, reception & appointment flow",
      },
      {
        label: "Paediatric Care",
        src: "/projects/smilecare/treatment-paediatric.jpg",
        alt: "SmileCare paediatric dentistry treatment card visual",
        caption: "Responsive mobile & treatment cards",
      },
    ],
  },
  {
    slug: "chicout",
    title: "CHICOUT — Premium Fashion & Clothing Brand Website",
    shortTitle: "CHICOUT Clothing Brand",
    highlightRole: "E-commerce & Fashion UI",
    category: "E-commerce",
    categories: ["E-commerce", "Website Development"],
    description:
      "Designed and developed a visually engaging clothing brand website for CHICOUT ('Wear Your Own Story'), a menswear and streetwear label in Coimbatore, focused on editorial fashion presentation, collections, and shopping experience.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript", "Vercel"],
    features: [
      "Fashion-focused hero section ('Wear Your Own Story')",
      "Brand storytelling & Coimbatore storefront showcase",
      "Clothing collections (printed shirts, linen shirts, graphic tees, hoodies, denim)",
      "Product detail imagery & collection cards",
      "Shopping cart interface & responsive navigation",
      "Mobile-responsive editorial layout with custom display typography",
    ],
    liveUrl: "https://website-01-opal.vercel.app/",
    caseStudyHref: "/projects/chicout",
    status: "Completed",
    isSourceAvailable: true,
    screenshots: [
      {
        label: "Desktop Homepage Hero",
        src: "/projects/chicout/hero_models_story.jpg",
        alt: "CHICOUT Wear Your Own Story fashion hero visual",
        caption: "Editorial hero & brand storytelling",
      },
      {
        label: "Streetwear Collection",
        src: "/projects/chicout/graphic_streetwear_shirts.jpg",
        alt: "CHICOUT graphic streetwear shirts collection",
        caption: "Graphic streetwear & printed shirts",
      },
      {
        label: "Hoodies & Tees",
        src: "/projects/chicout/groovy_hoodie_star_tee.jpg",
        alt: "CHICOUT hoodies and graphic tees product visual",
        caption: "Hoodies, graphic tees & product details",
      },
      {
        label: "Store Interior",
        src: "/projects/chicout/store_interior_wide.jpg",
        alt: "CHICOUT Coimbatore physical store interior showcase",
        caption: "Storefront & in-store brand presentation",
      },
    ],
  },
  {
    slug: "smilecare-seo-audit",
    title: "SmileCare Dental Website — Technical SEO Audit and Optimization",
    shortTitle: "SmileCare SEO Audit",
    highlightRole: "SEO & Digital Marketing",
    category: "SEO & Digital Marketing",
    categories: ["SEO & Digital Marketing", "Website Development"],
    description:
      "Performed a technical and on-page SEO audit of a Next.js dental clinic portfolio website, identifying optimization opportunities and implementing improvements to metadata, sitemap configuration, robots.txt, canonical URLs, structured data and image SEO.",
    technologies: [
      "Next.js Metadata API",
      "XML Sitemap",
      "robots.txt",
      "JSON-LD Schema",
      "Canonical URLs",
      "Next.js Image",
    ],
    features: [
      "Initial source-code audit identifying 7 technical & on-page SEO gaps",
      "Implemented app/sitemap.ts covering all 5 routes",
      "Implemented app/robots.ts with sitemap reference",
      "Configured metadataBase, title template, and per-route canonical URLs",
      "Replaced fictional Dentist schema with portfolio-safe WebSite/WebPage JSON-LD",
      "Configured AVIF/WebP image optimization and font loading via next/font",
    ],
    liveUrl: "https://smilecare-website-vw8d.vercel.app/",
    githubUrl: "https://github.com/SHAKTHI-46/smilecare-website",
    caseStudyHref: "/projects/smilecare-seo-audit",
    status: "Audited & Implemented",
    disclaimer:
      "Code-level technical SEO changes have been verified in the SmileCare source repository. Live Core Web Vitals, Lighthouse scores, and Search Console indexing metrics are awaiting live validation.",
    isSourceAvailable: true,
    screenshots: [
      {
        label: "Audit Overview",
        src: "/projects/smilecare/about-reception.jpg",
        alt: "SmileCare Dental website audited for technical and on-page SEO",
        caption: "5 routes audited in Next.js App Router source",
      },
    ],
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: "grocerpulse-ai",
    title: "GrocerPulse AI",
    description:
      "A multi-module grocery and delivery platform featuring customer mobile, delivery partner mobile, vendor dashboard, partner onboarding, and super-admin workflows.",
    technologies: ["React Native", "Expo", "TypeScript", "Backend APIs"],
    categories: ["Full-Stack Development"],
    status: "In Progress",
    note: "Multi-app architecture inspected in workspace (customer-mobile, delivery-partner-mobile, vendor-dashboard, super-admin).",
    accentLabel: "Multi-App Platform",
  },
  {
    id: "ev-charger-locator",
    title: "EV Charger Locator",
    description:
      "A location-based EV charging station discovery platform designed to help drivers find nearby charging points with map-based filtering.",
    technologies: ["React", "Firebase", "Google Maps API"],
    categories: ["Full-Stack Development"],
    status: "Concept",
    note: "Architecture & UI concept; no fabricated live demo link.",
    accentLabel: "Location Discovery",
  },
  {
    id: "driver-drowsiness-detection",
    title: "Driver Drowsiness Detection",
    description:
      "A computer vision project exploring real-time driver fatigue detection using facial landmark tracking and alert triggers.",
    technologies: ["Python", "OpenCV", "Flask"],
    categories: ["Machine Learning"],
    status: "Completed",
    note: "Computer vision exploration project.",
    accentLabel: "Computer Vision",
  },
  {
    id: "taxi-fare-prediction",
    title: "Taxi Fare Prediction",
    description:
      "A machine learning project for taxi fare estimation using regression modeling and feature engineering on trip datasets.",
    technologies: ["Python", "Pandas", "Scikit-learn"],
    categories: ["Machine Learning"],
    status: "Completed",
    note: "Data science & regression modeling project.",
    accentLabel: "Regression ML",
  },
  {
    id: "smart-resume-analyzer",
    title: "Smart Resume Analyzer",
    description:
      "An AI-assisted resume analysis project designed to review resume structure and surface practical formatting and keyword feedback.",
    technologies: ["HTML", "JavaScript", "AI API"],
    categories: ["Full-Stack Development"],
    status: "In Progress",
    note: "Frontend + AI API integration project.",
    accentLabel: "AI Assistant",
  },
];

export const PROJECT_FILTERS: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "Website Development",
  "E-commerce",
  "SEO & Digital Marketing",
  "Full-Stack Development",
  "Machine Learning",
];
