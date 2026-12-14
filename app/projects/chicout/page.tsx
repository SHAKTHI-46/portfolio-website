import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { FEATURED_PROJECTS } from "@/lib/data/projects";

const project = FEATURED_PROJECTS.find((p) => p.slug === "chicout")!;

export const metadata: Metadata = {
  title: "CHICOUT Clothing Brand Case Study",
  description:
    "Case study of the CHICOUT menswear and streetwear brand website built with React, Vite, and Tailwind CSS, deployed on Vercel.",
  alternates: {
    canonical: "/projects/chicout",
  },
  openGraph: {
    title: "CHICOUT Clothing Brand Case Study | Shakthi Gopi Kumar",
    description:
      "Fashion & streetwear e-commerce presentation for CHICOUT — Wear Your Own Story.",
    url: "/projects/chicout",
  },
};

export default function ChicoutCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug={project.slug}
      badge="E-commerce & Fashion"
      title={project.title}
      subtitle={project.description}
      role="Fashion Web Design & Frontend Development"
      status={project.status}
      technologies={project.technologies}
      liveUrl={project.liveUrl}
    >
      {/* Project Overview & Objectives */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Project Overview</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            CHICOUT (&ldquo;Wear Your Own Story&rdquo;) is a menswear and streetwear label based
            in Coimbatore, Tamil Nadu. The website showcases statement printed shirts, plain linen
            shirts, graphic tees, hoodies, and denim alongside the brand&apos;s physical store
            identity.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            Built as a fast client-side React + Vite application styled with Tailwind CSS and
            editorial display fonts (Cinzel, Playfair Display, Syne, and Space Grotesk), deployed
            on Vercel.
          </p>
        </div>

        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Project Objectives</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#64748B]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Present apparel collections with strong editorial typography and visual contrast.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Highlight product categories and detailed garment photography cleanly.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Connect online product discovery with the Coimbatore retail storefront.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
              <span>Deliver responsive browsing and shopping cart interactions across mobile and desktop.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Implemented Features */}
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

      {/* Real Brand & Collection Showcase */}
      <section>
        <h2 className="text-2xl font-bold text-[#111827]">
          Visual Showcase (Hero, Collections &amp; Storefront)
        </h2>
        <p className="mt-2 text-sm text-[#64748B]">
          Real photography and product assets served from the live CHICOUT deployment.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {project.screenshots.map((shot) => (
            <figure key={shot.label} className="studio-card overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                {shot.src && (
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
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

      {/* Results & Lessons Learned */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Deployment &amp; Outcome</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            Deployed live on Vercel at{" "}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#4F46E5] hover:underline"
            >
              website-01-opal.vercel.app
            </a>
            , demonstrating fashion-focused brand storytelling, collection presentation, and
            responsive UI architecture.
          </p>
        </div>

        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Lessons Learned</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            Fashion and apparel websites rely heavily on visual rhythm, generous whitespace, and
            fast-loading product photography—balancing expressive display typography with clean
            mobile navigation.
          </p>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
