export interface ServiceItem {
  id: string;
  title: string;
  iconName: "globe" | "shopping-bag" | "search" | "layout" | "wrench";
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  learnMoreHref: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    iconName: "globe",
    summary:
      "Custom, fast-loading websites engineered to present your business clearly and guide visitors toward enquiries.",
    deliverables: [
      "Business websites",
      "Portfolio websites",
      "Landing pages",
      "Corporate websites",
      "Multi-page websites",
      "Responsive development",
      "Website redesign",
    ],
    ctaLabel: "Discuss Website Build",
    learnMoreHref: "/projects/smilecare-dental",
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    iconName: "shopping-bag",
    summary:
      "Conversion-minded storefronts and product showcases designed for clothing brands and growing online retailers.",
    deliverables: [
      "Clothing brand websites",
      "Online storefronts",
      "Product catalogues",
      "Product pages",
      "Shopping cart interfaces",
      "Responsive shopping experiences",
    ],
    ctaLabel: "Discuss E-commerce",
    learnMoreHref: "/projects/chicout",
  },
  {
    id: "search-engine-optimization",
    title: "Search Engine Optimization",
    iconName: "search",
    summary:
      "Practical technical and on-page SEO improvements that help search engines crawl, understand, and index your pages cleanly.",
    deliverables: [
      "Technical SEO",
      "On-page SEO",
      "Keyword research",
      "Meta title & description optimization",
      "XML sitemap & robots.txt",
      "Canonical URLs & Image SEO",
      "Internal linking, SEO audits & basic local SEO",
    ],
    ctaLabel: "Request an SEO Audit",
    learnMoreHref: "/projects/smilecare-seo-audit",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    iconName: "layout",
    summary:
      "Clean, modern interfaces that reduce friction, improve readability, and turn complex offerings into intuitive user journeys.",
    deliverables: [
      "Website redesign",
      "Landing page design",
      "Responsive UI",
      "Figma-to-frontend implementation",
      "User experience improvements",
    ],
    ctaLabel: "Improve Your UI/UX",
    learnMoreHref: "/#projects",
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    iconName: "wrench",
    summary:
      "Dependable technical upkeep so your existing website stays clean, responsive, up-to-date, and free of layout or code issues.",
    deliverables: [
      "Bug fixing",
      "Content updates",
      "Performance improvements",
      "Technical maintenance",
    ],
    ctaLabel: "Get Maintenance Support",
    learnMoreHref: "/#contact",
  },
];
