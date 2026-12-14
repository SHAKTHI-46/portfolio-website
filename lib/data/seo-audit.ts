export type AuditStatus =
  | "Identified"
  | "Implemented"
  | "Validated"
  | "Pending"
  | "Not tested";

export interface BeforeAfterRow {
  element: string;
  initialStatus: string;
  initialTag: AuditStatus;
  workPerformed: string;
  finalStatus: string;
  finalTag: AuditStatus;
}

export interface MetricCardItem {
  label: string;
  value: string;
  category: "Lighthouse Lab" | "Core Web Vitals (CrUX)" | "Audit Summary";
  note: string;
}

export const SEO_AUDIT_DATA = {
  projectTitle: "SmileCare Dental Website — Technical SEO Audit and Optimization",
  websiteUrl: "https://smilecare-website-vw8d.vercel.app/",
  githubUrl: "https://github.com/SHAKTHI-46/smilecare-website",
  technology: "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Vercel",
  auditDate: "Source-code inspection verified December 2025",
  overview:
    "A structured technical and on-page SEO audit of the SmileCare Dental Clinic portfolio website. The engagement focused on inspecting the Next.js App Router source tree, identifying crawlability, metadata, canonical, and structured-data gaps, implementing code-level fixes, and documenting what remains for live Search Console and PageSpeed validation.",
  objectives: [
    "Ensure search engines can cleanly discover and crawl all public routes via sitemap.xml and robots.txt.",
    "Establish consistent title templates, meta descriptions, Open Graph tags, and canonical URLs across all 5 routes.",
    "Eliminate misleading fictional medical business schema (Dentist / LocalBusiness) and replace it with portfolio-safe WebSite/WebPage JSON-LD.",
    "Verify Next.js image optimization, font loading, heading hierarchy, and mobile responsiveness.",
    "Document a transparent, verifiable boundary between source-code implementation and live production measurement.",
  ],
  methodology: [
    "1. Source-Tree Inspection: Audited app/layout.tsx, all route page.tsx files, next.config.mjs, and UI components.",
    "2. Technical & Schema Review: Checked for sitemap, robots.txt, metadataBase, canonicals, and JSON-LD compliance.",
    "3. Code Implementation: Verified implementation of app/sitemap.ts, app/robots.ts, per-route Metadata exports, and portfolio-safe schema.",
    "4. Live Validation Scoping: Separated verified code changes from live metrics that require PageSpeed Insights, Rich Results Test, and Google Search Console.",
  ],
  initialFindings: [
    "XML sitemap configuration was not found in the inspected initial source tree.",
    "robots.txt configuration was not found in the inspected initial source tree.",
    "Page-specific canonical URL configuration required review across sub-routes.",
    "Metadata wording and title consistency needed improvement across pages.",
    "Existing JSON-LD used Dentist structured data containing fictional business information.",
    "Image optimization and descriptive alt text needed review across clinic and treatment visuals.",
    "Performance and indexing status required live validation via Lighthouse and Search Console.",
  ],
  implementedDetails: {
    technical: [
      "XML Sitemap: Implemented app/sitemap.ts listing /, /about, /treatments, /doctors, and /contact with priorities and changeFrequency.",
      "robots.txt: Implemented app/robots.ts allowing userAgent '*' on '/' and referencing https://smilecare-website-vw8d.vercel.app/sitemap.xml.",
      "Metadata Base URL: Configured metadataBase: new URL('https://smilecare-website-vw8d.vercel.app') in app/layout.tsx.",
      "Canonical URLs: Added alternates.canonical on every route (/, /about, /treatments, /doctors, /contact).",
      "Crawlability & URL Structure: Clean, semantic App Router paths without query-string route duplication.",
    ],
    onPage: [
      "Page Titles: Configured title.template ('%s | SmileCare') and unique per-route page titles.",
      "Meta Descriptions: Added unique, descriptive metadata descriptions for Homepage, About, Treatments, Doctors, and Contact.",
      "Heading Hierarchy & Content Structure: Structured semantic landmarks (<header>, <main>, <footer>) and sequential headings.",
      "Image Alt Text & Internal Linking: Reviewed alt attributes on clinic/doctor/treatment images and cross-linked treatments, doctors, and contact routes.",
    ],
    structuredData: [
      "Replaced misleading fictional Dentist / LocalBusiness structured data with portfolio-safe WebSite + WebPage JSON-LD in app/layout.tsx.",
      "Explicitly avoided fake review, aggregateRating, or medical clinic schema.",
    ],
    performanceAndMobile: [
      "Configured next.config.mjs with images: { unoptimized: false, formats: ['image/avif', 'image/webp'] }.",
      "Used next/image across Homepage, About, TreatmentCard, and DoctorCard components.",
      "Used next/font/google (Playfair Display & Inter) with display: 'swap' to reduce layout shift.",
      "Responsive Tailwind CSS layouts, mobile navigation drawer, and accessible touch targets.",
    ],
  },
  beforeAfterTable: [
    {
      element: "Sitemap",
      initialStatus: "Not found in initial source audit",
      initialTag: "Identified",
      workPerformed: "Created app/sitemap.ts covering 5 routes (/, /about, /treatments, /doctors, /contact)",
      finalStatus: "Implemented in source; Search Console submission pending",
      finalTag: "Implemented",
    },
    {
      element: "robots.txt",
      initialStatus: "Not found in initial source audit",
      initialTag: "Identified",
      workPerformed: "Created app/robots.ts allowing '/' and pointing to sitemap.xml",
      finalStatus: "Implemented in source; live crawl check pending",
      finalTag: "Implemented",
    },
    {
      element: "Metadata",
      initialStatus: "Title & OG consistency needed review",
      initialTag: "Identified",
      workPerformed: "Configured metadataBase, OpenGraph, and per-route Metadata exports",
      finalStatus: "Implemented in source; live SERP/OG check pending",
      finalTag: "Implemented",
    },
    {
      element: "Canonical URLs",
      initialStatus: "Page-specific canonicals missing/unverified",
      initialTag: "Identified",
      workPerformed: "Added alternates.canonical on all 5 App Router pages",
      finalStatus: "Implemented in source; live URL inspection pending",
      finalTag: "Implemented",
    },
    {
      element: "Page Titles",
      initialStatus: "Title consistency needed improvement",
      initialTag: "Identified",
      workPerformed: "Added title.template ('%s | SmileCare') and unique route titles",
      finalStatus: "Implemented in source",
      finalTag: "Implemented",
    },
    {
      element: "Meta Descriptions",
      initialStatus: "Initial review required unique copy",
      initialTag: "Identified",
      workPerformed: "Added unique descriptions tailored to each route",
      finalStatus: "Implemented in source",
      finalTag: "Implemented",
    },
    {
      element: "Structured Data",
      initialStatus: "Dentist demo schema with fictional business data",
      initialTag: "Identified",
      workPerformed: "Replaced with portfolio-safe WebSite + WebPage JSON-LD; no fake reviews",
      finalStatus: "Implemented in source; Rich Results Test pending",
      finalTag: "Implemented",
    },
    {
      element: "Image SEO",
      initialStatus: "Optimization & alt text needed review",
      initialTag: "Identified",
      workPerformed: "Configured AVIF/WebP in next.config.mjs and next/image components",
      finalStatus: "Implemented in source; live CWV check pending",
      finalTag: "Implemented",
    },
    {
      element: "Internal Links",
      initialStatus: "Initial navigation & cross-link review",
      initialTag: "Identified",
      workPerformed: "Verified Navbar, Footer, and treatment/doctor page cross-links",
      finalStatus: "Implemented in source",
      finalTag: "Implemented",
    },
    {
      element: "Performance",
      initialStatus: "Not measured initially",
      initialTag: "Not tested",
      workPerformed: "Configured next/font swap and Next/Image AVIF/WebP delivery",
      finalStatus: "Awaiting live PageSpeed Insights validation",
      finalTag: "Pending",
    },
  ] as BeforeAfterRow[],
  metricsDashboard: [
    {
      label: "Performance Score",
      value: "Awaiting live validation",
      category: "Lighthouse Lab",
      note: "Requires live PageSpeed Insights / Lighthouse run on deployed URL",
    },
    {
      label: "Accessibility Score",
      value: "Awaiting live validation",
      category: "Lighthouse Lab",
      note: "Requires live Lighthouse accessibility audit",
    },
    {
      label: "Best Practices Score",
      value: "Awaiting live validation",
      category: "Lighthouse Lab",
      note: "Requires live Lighthouse best-practices audit",
    },
    {
      label: "SEO Score",
      value: "Awaiting live validation",
      category: "Lighthouse Lab",
      note: "Technical SEO code changes implemented; live score not yet recorded",
    },
    {
      label: "LCP (Largest Contentful Paint)",
      value: "Not measured yet",
      category: "Core Web Vitals (CrUX)",
      note: "Real-user CrUX field data requires sufficient live traffic",
    },
    {
      label: "INP (Interaction to Next Paint)",
      value: "Not measured yet",
      category: "Core Web Vitals (CrUX)",
      note: "Real-user CrUX field data requires sufficient live traffic",
    },
    {
      label: "CLS (Cumulative Layout Shift)",
      value: "Not measured yet",
      category: "Core Web Vitals (CrUX)",
      note: "Font swap & image dimensions configured; awaiting live measurement",
    },
    {
      label: "Pages Audited",
      value: "5",
      category: "Audit Summary",
      note: "/, /about, /treatments, /doctors, /contact",
    },
    {
      label: "Issues Identified",
      value: "7",
      category: "Audit Summary",
      note: "Identified during initial source-code & structure audit",
    },
    {
      label: "Issues Resolved (Code)",
      value: "6 of 7",
      category: "Audit Summary",
      note: "6 code-level items implemented; 1 live validation item pending",
    },
  ] as MetricCardItem[],
  tools: [
    {
      name: "Browser Developer Tools",
      status: "Used",
      purpose: "Inspecting DOM structure, meta tags, responsive breakpoints, and console output.",
    },
    {
      name: "Google PageSpeed Insights",
      status: "Recommended / Pending Live Run",
      purpose: "Measuring Lighthouse lab scores and Core Web Vitals on the deployed Vercel URL.",
    },
    {
      name: "Google Search Console",
      status: "Recommended / Pending Live Run",
      purpose: "Submitting sitemap.xml, inspecting canonical indexing, and monitoring crawl errors.",
    },
    {
      name: "Google Rich Results Test",
      status: "Recommended / Pending Live Run",
      purpose: "Validating the updated WebSite / WebPage JSON-LD structured data.",
    },
    {
      name: "Google Analytics",
      status: "Recommended",
      purpose: "Tracking visitor behavior and conversion events once connected to a live property.",
    },
    {
      name: "Google Keyword Planner",
      status: "Recommended",
      purpose: "Researching search intent and local service keyword opportunities.",
    },
    {
      name: "Screaming Frog SEO Spider",
      status: "Recommended",
      purpose: "Running full site crawls to verify status codes, canonicals, and heading hierarchy.",
    },
  ],
  futureRecommendations: [
    "Run Google PageSpeed Insights on both mobile and desktop for all 5 deployed routes and record baseline Lighthouse scores.",
    "Verify the live deployment in Google Search Console and submit https://smilecare-website-vw8d.vercel.app/sitemap.xml.",
    "Validate the updated WebSite / WebPage JSON-LD in Google Rich Results Test.",
    "Perform a Screaming Frog crawl on the production URL to confirm 200 status codes, canonicals, and zero broken internal links.",
  ],
  skillsDemonstrated: [
    "Technical SEO auditing",
    "Next.js SEO implementation",
    "Metadata optimization",
    "Sitemap and robots configuration",
    "Canonical URL management",
    "Structured data awareness",
    "Image SEO",
    "On-page SEO",
    "Validation methodology",
  ],
};
