import { TECH_STACK } from "@/lib/data/site";
import { Reveal } from "@/components/Reveal";

export function TechStackSection() {
  return (
    <section className="border-b border-[#E5E5E5] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4353FF]">
              Capabilities
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl">
              Technology Stack &amp; Digital Marketing Tools
            </h2>
            <p className="mt-3 text-base text-[#686868]">
              Technologies and marketing tools I work with to design, build, deploy, and audit
              modern web applications.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.04}>
              <div className="agency-card h-full rounded-3xl p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4353FF]">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#E5E5E5] bg-[#F7F6F2] px-3 py-1.5 text-xs font-medium text-[#171717]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
