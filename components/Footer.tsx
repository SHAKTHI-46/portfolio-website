import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data/site";
import { FEATURED_PROJECTS } from "@/lib/data/projects";

export function Footer() {
  const year = 2026;

  return (
    <footer className="no-print border-t border-[#E5E5E5] bg-[#171717] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/#home"
              className="font-display text-2xl font-extrabold tracking-tight text-white"
            >
              SHAKTHI<span className="text-[#4353FF]">.</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              {SITE_CONFIG.name} — Freelance Web Developer, SEO Specialist, and Digital Marketer
              helping businesses turn ideas into high-converting digital experiences.
            </p>
            <p className="text-xs font-medium text-[#FF7043]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Case Studies
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FEATURED_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={project.caseStudyHref}
                    className="text-sm text-neutral-300 transition-colors hover:text-[#4353FF]"
                  >
                    {project.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#4353FF]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#4353FF]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4 text-neutral-300" aria-hidden="true" />
                  <span>GitHub (SHAKTHI-46)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
