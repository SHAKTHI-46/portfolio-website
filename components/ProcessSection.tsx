import { WORK_PROCESS } from "@/lib/data/site";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section className="border-b border-[#E5E5E5] bg-[#F7F6F2] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4353FF]">
              Work Process
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl">
              A Clear Five-Step Delivery Workflow
            </h2>
            <p className="mt-3 text-base text-[#686868]">
              Structured from initial discovery to deployment so you always know what is being
              built and what comes next.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {WORK_PROCESS.map((stage, idx) => (
            <Reveal key={stage.step} delay={idx * 0.05}>
              <li className="agency-card relative flex h-full flex-col rounded-3xl p-6">
                <span className="font-mono text-xs font-bold text-[#4353FF]">
                  STEP {stage.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-[#171717]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686868]">{stage.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
