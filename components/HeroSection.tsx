"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data/site";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E5E5E5] bg-[#F7F6F2] pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Editorial headline & conversion CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171717]">
                <span className="h-2 w-2 rounded-full bg-[#FF7043]" aria-hidden="true" />
                {SITE_CONFIG.availability}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#686868]">
                Freelance Web Developer · SEO Specialist · Digital Marketer
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#171717] sm:text-6xl lg:text-[64px] lg:leading-[1.04]">
              I Build <span className="text-[#4353FF]">Digital Experiences</span> That Turn Ideas
              Into <span className="text-[#4353FF]">Customers.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#686868] sm:text-lg">
              I help businesses build high-performing websites, improve search visibility and
              create digital experiences that convert visitors into customers.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#4353FF] px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3242EE] hover:shadow-lg hover:shadow-[#4353FF]/25"
              >
                View My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#171717] bg-transparent px-7 py-3 text-sm font-semibold text-[#171717] transition-all hover:-translate-y-0.5 hover:bg-[#171717] hover:text-white"
              >
                Let&apos;s Work Together
              </Link>
            </div>

            {/* Editorial role & target market strip */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-7 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#686868]">
                  Discipline
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                  Next.js &amp; E-commerce
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#686868]">
                  Growth Focus
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                  Technical &amp; On-Page SEO
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#686868]">
                  Working With
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                  Startups &amp; Global SMBs
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial portrait photograph + overlapping project preview */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main portrait frame */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white shadow-xl shadow-black/5">
                <Image
                  src="/profile.jpg"
                  alt="Shakthi Gopi Kumar — Freelance Web Developer and SEO Specialist"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Floating editorial project preview card */}
              <Link
                href="/projects/smilecare-dental"
                className="group absolute -bottom-6 -left-3 hidden w-64 rounded-2xl border border-[#E5E5E5] bg-white p-3 shadow-xl shadow-black/10 transition-transform duration-300 hover:-translate-y-1 sm:block lg:-left-8"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-neutral-100">
                  <Image
                    src="/projects/smilecare/hero-clinic.jpg"
                    alt="SmileCare Dental Clinic website preview"
                    fill
                    sizes="240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#FF7043]">
                      Featured Build
                    </p>
                    <p className="text-xs font-bold text-[#171717]">SmileCare Dental</p>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F6F2] text-[#171717] transition-colors group-hover:bg-[#4353FF] group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
