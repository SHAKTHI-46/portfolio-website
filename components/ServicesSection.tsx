import Link from "next/link";
import { ArrowUpRight, Globe, Megaphone, Search, Settings2, ShoppingBag } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const AGENCY_SERVICES = [
  {
    number: "01",
    title: "Website Development",
    icon: Globe,
    description:
      "Custom, fast-loading business websites, landing pages, and multi-page corporate sites engineered with Next.js, React, and TypeScript.",
    href: "/projects/smilecare-dental",
    cta: "View SmileCare Build",
    featured: true,
  },
  {
    number: "02",
    title: "E-commerce Development",
    icon: ShoppingBag,
    description:
      "Conversion-minded clothing brand websites, product catalogues, product detail pages, and responsive shopping cart experiences.",
    href: "/projects/chicout",
    cta: "View CHICOUT Store",
    featured: true,
  },
  {
    number: "03",
    title: "Search Engine Optimization",
    icon: Search,
    description:
      "On-page SEO, keyword research, meta title & description optimization, internal linking, and local search readiness for growing businesses.",
    href: "/projects/smilecare-seo-audit",
    cta: "See SEO Case Study",
    featured: false,
  },
  {
    number: "04",
    title: "Technical SEO",
    icon: Settings2,
    description:
      "XML sitemaps, robots.txt, canonical URLs, JSON-LD structured data, Next.js image optimization, and full technical site audits.",
    href: "/projects/smilecare-seo-audit",
    cta: "Explore Audit Report",
    featured: false,
  },
  {
    number: "05",
    title: "Digital Marketing",
    icon: Megaphone,
    description:
      "Search Console setup, Google Analytics tracking, Meta Ads fundamentals, and conversion-focused landing page strategy.",
    href: "/#contact",
    cta: "Discuss Strategy",
    featured: false,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-[#E5E5E5] bg-[#F7F6F2] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4353FF]">
                Services
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-5xl">
                Capabilities Designed for Business Growth
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#686868] sm:text-base">
              Combining clean engineering with practical search visibility so your website looks
              distinctive and turns traffic into enquiries.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-6">
          {AGENCY_SERVICES.map((service, index) => {
            const Icon = service.icon;
            const spanClass = service.featured ? "md:col-span-3" : "md:col-span-2";
            return (
              <Reveal key={service.number} delay={index * 0.05} className={spanClass}>
                <article className="agency-card group flex h-full flex-col justify-between rounded-3xl p-8 hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F6F2] text-[#4353FF] transition-colors group-hover:bg-[#4353FF] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#686868]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-2xl font-bold tracking-tight text-[#171717]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#686868]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#E5E5E5] pt-5">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors group-hover:text-[#4353FF]"
                    >
                      {service.cta}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
