import { WHY_WORK_WITH_ME } from "@/lib/data/site";
import { Reveal } from "@/components/Reveal";

export function WhyWorkWithMeSection() {
  return (
    <section className="border-b border-[#E5E5E5] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4353FF]">
              Value Proposition
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-4xl">
              Why Businesses Choose to Work With Me
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <div className="agency-card flex h-full flex-col rounded-3xl p-6">
                <span className="inline-flex w-fit rounded-full border border-[#E5E5E5] bg-[#F7F6F2] px-3 py-1 text-[11px] font-semibold text-[#FF7043]">
                  {item.tag}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686868]">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
