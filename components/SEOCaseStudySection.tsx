import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SEO_PILLARS = [
  {
    title: "Technical SEO Improvements",
    detail:
      "Audited the Next.js 14 App Router source tree, configured metadataBase, and verified clean route crawlability across all 5 public pages.",
  },
  {
    title: "On-Page SEO & Metadata",
    detail:
      "Implemented a consistent title.template ('%s | SmileCare'), unique route descriptions, Open Graph tags, and per-page alternates.canonical.",
  },
  {
    title: "Sitemap & robots.txt",
    detail:
      "Created app/sitemap.ts covering /, /about, /treatments, /doctors, and /contact plus app/robots.ts referencing sitemap.xml.",
  },
  {
    title: "Portfolio-Safe Structured Data",
    detail:
      "Replaced misleading fictional Dentist LocalBusiness schema with accurate WebSite and WebPage JSON-LD—no fabricated reviews or ratings.",
  },
];

export function SEOCaseStudySection() {
  return (
    <section
      id="seo-case-study"
      className="border-b border-[#E5E5E5] bg-[#F7F6F2] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="agency-card overflow-hidden rounded-3xl p-8 sm:p-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F7F6F2] px-3 py-1 text-xs font-semibold text-[#FF7043]">
                  Dedicated SEO Case Study
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl">
                  SmileCare Dental — Technical SEO Audit &amp; Implementation
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
                  A transparent source-code and on-page SEO audit of a Next.js 14 dental clinic
                  portfolio website. Six code-level improvements were implemented across 5 routes;
                  live Lighthouse and Search Console metrics are honestly marked as awaiting live
                  validation.
                </p>

                <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[#E5E5E5] py-5">
                  <div>
                    <p className="font-display text-2xl font-extrabold text-[#171717]">5</p>
                    <p className="text-xs text-[#686868]">Routes Audited</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-[#4353FF]">7</p>
                    <p className="text-xs text-[#686868]">Issues Found</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-[#171717]">6/7</p>
                    <p className="text-xs text-[#686868]">Fixed in Code</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/projects/smilecare-seo-audit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4353FF] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3242EE]"
                  >
                    Read Full SEO Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/projects/smilecare-seo-audit#full-seo-report"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#171717]"
                  >
                    <FileText className="h-4 w-4 text-[#4353FF]" aria-hidden="true" />
                    View &amp; Download PDF
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {SEO_PILLARS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E5E5E5] bg-[#F7F6F2] p-6"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#171717]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#4353FF]"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#686868]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
