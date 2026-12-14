import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Info } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import type { ReactNode } from "react";
import { FEATURED_PROJECTS } from "@/lib/data/projects";

interface CaseStudyLayoutProps {
  currentSlug: string;
  badge: string;
  title: string;
  subtitle: string;
  role: string;
  status: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  disclaimer?: string;
  children: ReactNode;
}

export function CaseStudyLayout({
  currentSlug,
  badge,
  title,
  subtitle,
  role,
  status,
  technologies,
  liveUrl,
  githubUrl,
  disclaimer,
  children,
}: CaseStudyLayoutProps) {
  const related = FEATURED_PROJECTS.filter((p) => p.slug !== currentSlug);

  return (
    <div className="bg-[#F7F6F2] pt-24 pb-20 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="no-print mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] transition-colors hover:text-[#4F46E5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Projects
          </Link>
        </div>

        {/* Hero */}
        <header className="border-b border-[#E2E8F0] pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
              {badge}
            </span>
            <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#64748B]">
              {status}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4353FF] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3242EE]"
              >
                Live Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#4F46E5] hover:bg-indigo-50/50"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                GitHub Repository
              </a>
            )}
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4F46E5] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-indigo-50"
            >
              Discuss a Similar Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="studio-card mt-8 grid gap-4 rounded-2xl p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">My Role</p>
              <p className="mt-1 text-sm font-semibold text-[#111827]">{role}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Technologies
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#111827]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {disclaimer && (
            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm text-[#111827]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden="true" />
              <p>{disclaimer}</p>
            </div>
          )}
        </header>

        {/* Main Case Study Content */}
        <div className="mt-12 space-y-14">{children}</div>

        {/* Related Projects */}
        <section className="no-print mt-20 border-t border-[#E2E8F0] pt-12">
          <h2 className="text-2xl font-bold text-[#111827]">Related Case Studies</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={item.caseStudyHref}
                className="studio-card group flex flex-col justify-between rounded-2xl p-6 transition-all hover:-translate-y-0.5"
              >
                <div>
                  <span className="text-xs font-semibold text-[#06B6D4]">{item.highlightRole}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#111827] group-hover:text-[#4F46E5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">{item.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5]">
                  Read Case Study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom Contact CTA */}
        <section className="no-print mt-14 rounded-3xl border border-[#E5E5E5] bg-white p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-[#171717] sm:text-3xl">
            Want a Website or SEO Audit Built With This Level of Care?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#686868] sm:text-base">
            Share your business goals and timeline, and I&apos;ll help you plan a clear,
            conversion-focused solution.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4353FF] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3242EE]"
            >
              Let&apos;s Work Together
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
