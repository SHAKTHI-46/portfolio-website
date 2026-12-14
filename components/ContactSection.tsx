import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG } from "@/lib/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#F7F6F2] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Left: Editorial conversion copy & direct Email / LinkedIn / GitHub */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171717]">
                <span className="h-2 w-2 rounded-full bg-[#FF7043]" aria-hidden="true" />
                {SITE_CONFIG.availability}
              </span>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-5xl sm:leading-[1.08]">
                Have a Project in Mind?{" "}
                <span className="text-[#4353FF]">Let&apos;s Build Something Great.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#686868]">
                Whether you need a modern business website, an e-commerce storefront, or a
                technical SEO audit, share your goals below or reach out directly via Email or
                LinkedIn.
              </p>

              <div className="mt-8 space-y-4">
                <div className="agency-card rounded-2xl p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#4353FF]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#686868]">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-sm font-semibold text-[#171717] hover:text-[#4353FF]"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="agency-card rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#4353FF]">
                        <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#686868]">
                          LinkedIn
                        </p>
                        <p className="text-sm font-semibold text-[#171717]">
                          Shakthi Gopi Kumar
                        </p>
                      </div>
                    </div>
                    <a
                      href={SITE_CONFIG.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#171717] bg-white px-4 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
                    >
                      Connect
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="agency-card rounded-2xl p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#171717]">
                      <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#686868]">
                        GitHub
                      </p>
                      <a
                        href={SITE_CONFIG.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#171717] hover:text-[#4353FF]"
                      >
                        github.com/SHAKTHI-46
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Project Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
