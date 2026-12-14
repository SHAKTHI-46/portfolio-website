import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import type { FeaturedProject } from "@/lib/data/projects";

export function ProjectCard({
  project,
  large = false,
}: {
  project: FeaturedProject;
  large?: boolean;
}) {
  const heroShot = project.screenshots[0];

  return (
    <article className="agency-card group flex h-full flex-col overflow-hidden rounded-3xl">
      {/* Large editorial visual */}
      <Link
        href={project.caseStudyHref}
        className={`relative block w-full overflow-hidden border-b border-[#E5E5E5] bg-neutral-100 ${
          large ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        {heroShot?.src && (
          <Image
            src={heroShot.src}
            alt={heroShot.alt}
            fill
            sizes={large ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#171717] backdrop-blur-sm">
            {project.highlightRole}
          </span>
        </div>
        <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171717] shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#4353FF] group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#171717]">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#686868]">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[#E5E5E5] bg-[#F7F6F2] px-3 py-1 text-xs font-medium text-[#171717]"
              >
                {tech}
              </li>
            ))}
          </ul>

          {project.disclaimer && (
            <p className="mt-4 rounded-xl border border-[#E5E5E5] bg-[#F7F6F2] p-3 text-xs leading-relaxed text-[#686868]">
              {project.disclaimer}
            </p>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E5E5E5] pt-5">
          <Link
            href={project.caseStudyHref}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#171717] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4353FF]"
          >
            View Project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717]"
            >
              Live Website
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717]"
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
