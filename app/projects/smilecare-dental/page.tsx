import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { FEATURED_PROJECTS } from "@/lib/data/projects";

const project = FEATURED_PROJECTS.find((p) => p.slug === "smilecare-dental")!;

export const metadata: Metadata = {
  title: "SmileCare Dental Clinic Case Study",
  description:
    "Case study of the SmileCare Dental Clinic Next.js 14 website featuring treatment pages, specialist profiles, interactive appointment UI, and responsive design.",
  alternates: {
    canonical: "/projects/smilecare-dental",
  },
  openGraph: {
    title: "SmileCare Dental Clinic Case Study | Shakthi Gopi Kumar",
    description:
      "Modern dental clinic portfolio demonstration built with Next.js 14, React, TypeScript, and Tailwind CSS.",
    url: "/projects/smilecare-dental",
  },
};

export default function SmileCareDentalCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug={project.slug}
      badge="Website Development"
      title={project.title}
      subtitle={project.description}
      role="UI/UX Design, Next.js Frontend Development & Technical SEO Implementation"
      status={project.status}
      technologies={project.technologies}
      liveUrl={project.liveUrl}
      githubUrl={project.githubUrl}
      disclaimer={project.disclaimer}
    >
      {/* Overview & Objectives */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Project Overview</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            SmileCare Dental Clinic was built to demonstrate how a modern local healthcare or
            dental practice website can present treatments clearly, build visitor trust through
            specialist profiles, and simplify appointment requests on both desktop and mobile.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            The site uses the Next.js 14 App Router with dedicated routes for Home (`/`), About
            (`/about`), Treatments (`/treatments`), Doctors (`/doctors`), and Contact (`/contact`).
          </p>
        </div>

        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Project Objectives</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#64748B]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Design a calm, trustworthy healthcare aesthetic with clear visual hierarchy.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Organize dental treatments and doctor profiles into scannable, reusable cards.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Provide an interactive appointment request UI and FAQ accordion without clutter.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Deliver fast image loading and responsive layouts across all screen sizes.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Challenges & Implementation */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Challenges Addressed</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#64748B]">
            <li>
              <strong className="text-[#111827]">Information Density:</strong> Healthcare sites
              often overwhelm visitors with medical jargon. Treatments were grouped into clean
              cards with concise summaries.
            </li>
            <li>
              <strong className="text-[#111827]">Mobile Booking Ergonomics:</strong> Ensuring the
              navigation drawer, appointment form, and FAQ accordion remain effortless to tap on
              small viewports.
            </li>
            <li>
              <strong className="text-[#111827]">Portfolio Honesty:</strong> Keeping fictional
              clinic data clearly framed as a demonstration rather than misleading search engines
              with fake Dentist LocalBusiness schema.
            </li>
          </ul>
        </div>

        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Implementation Details</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#64748B]">
            <li>
              <strong className="text-[#111827]">Modular Components:</strong> Built reusable{" "}
              <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
                TreatmentCard
              </code>
              ,{" "}
              <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
                DoctorCard
              </code>
              ,{" "}
              <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
                AppointmentForm
              </code>
              , and{" "}
              <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
                FaqAccordion
              </code>{" "}
              components.
            </li>
            <li>
              <strong className="text-[#111827]">Image &amp; Font Optimization:</strong> Configured{" "}
              <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
                next/image
              </code>{" "}
              with AVIF/WebP formats and{" "}
              <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
                next/font/google
              </code>{" "}
              for Playfair Display and Inter.
            </li>
          </ul>
        </div>
      </section>

      {/* Key Features */}
      <section className="studio-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#111827]">Implemented Features</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-[#111827]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Screenshots Gallery */}
      <section>
        <h2 className="text-2xl font-bold text-[#111827]">
          Visual Showcase (Homepage, Treatments, Doctors, Contact &amp; Mobile)
        </h2>
        <p className="mt-2 text-sm text-[#64748B]">
          Actual visual assets from the SmileCare Dental Clinic repository across desktop and
          mobile sections.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {project.screenshots.map((shot) => (
            <figure key={shot.label} className="studio-card overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                {shot.src && (
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                )}
              </div>
              <figcaption className="border-t border-[#E2E8F0] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                  {shot.label}
                </p>
                <p className="mt-1 text-sm text-[#111827]">{shot.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Validation & Lessons Learned */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Results &amp; Validation Evidence</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            The application is live on Vercel and its source code was subsequently audited for
            technical SEO readiness—resulting in implemented{" "}
            <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
              sitemap.ts
            </code>
            ,{" "}
            <code className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
              robots.ts
            </code>
            , per-route canonicals, and portfolio-safe JSON-LD. Because this is a demonstration
            site, no real patient bookings or live traffic claims are made.
          </p>
        </div>

        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Lessons Learned</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            Building SmileCare reinforced the value of pairing clean UI design with technical SEO
            architecture from day one—especially ensuring that demonstration projects use accurate
            WebSite/WebPage schema instead of fictional LocalBusiness markup.
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
