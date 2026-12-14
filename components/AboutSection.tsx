import { Code2, Compass, SearchCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const EXPERTISE_ROWS = [
  {
    icon: Code2,
    label: "01 / Technical Skills",
    title: "Modern Full-Stack Web Engineering",
    description:
      "Building fast, responsive, and accessible web applications using Next.js, React, TypeScript, Tailwind CSS, Node.js, Python, Firebase, PostgreSQL, and MongoDB.",
  },
  {
    icon: SearchCheck,
    label: "02 / Digital Marketing Expertise",
    title: "Technical & On-Page SEO Execution",
    description:
      "Structuring semantic HTML, XML sitemaps, robots.txt, canonical URLs, metadata, JSON-LD schema, keyword research, and Search Console readiness.",
  },
  {
    icon: Compass,
    label: "03 / Problem-Solving Approach",
    title: "Conversion-First Business Thinking",
    description:
      "Every layout starts with what your visitor needs to understand and trust before booking a call, submitting an enquiry, or purchasing a product.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#E5E5E5] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            {/* Left column: Editorial narrative */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4353FF]">
                About Me
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-5xl sm:leading-[1.1]">
                More Than Code. I Build Digital Solutions.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#686868] sm:text-lg">
                <p>
                  I&apos;m Shakthi, a developer and digital marketing enthusiast passionate about
                  creating modern websites and helping businesses improve their online presence.
                </p>
                <p>
                  I combine web development, UI/UX principles and SEO knowledge to create digital
                  experiences that are visually attractive, technically reliable and focused on
                  business goals.
                </p>
                <p>
                  I enjoy working with entrepreneurs, startups and businesses that want to establish
                  or improve their digital presence.
                </p>
              </div>
            </div>

            {/* Right column: Editorial composition of skills, marketing & approach */}
            <div className="lg:col-span-6">
              <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
                {EXPERTISE_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="py-7 first:pt-2 last:pb-2 sm:py-8">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-[#F7F6F2] text-[#4353FF]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-mono text-xs font-semibold text-[#FF7043]">
                            {row.label}
                          </p>
                          <h3 className="mt-1 text-xl font-bold text-[#171717]">{row.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#686868]">
                            {row.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
