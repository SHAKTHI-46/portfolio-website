import type { Metadata } from "next";
import { CheckCircle2, SearchCheck, Wrench } from "lucide-react";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { SEOAuditDashboard } from "@/components/SEOAuditDashboard";
import { SEOReport } from "@/components/SEOReport";
import { FEATURED_PROJECTS } from "@/lib/data/projects";
import { SEO_AUDIT_DATA, type AuditStatus } from "@/lib/data/seo-audit";

const project = FEATURED_PROJECTS.find((p) => p.slug === "smilecare-seo-audit")!;

export const metadata: Metadata = {
  title: "SmileCare Technical SEO Audit Case Study",
  description:
    "Detailed technical and on-page SEO audit of the SmileCare Dental Next.js website: sitemap, robots.txt, canonicals, metadata, WebSite/WebPage JSON-LD, and image SEO.",
  alternates: {
    canonical: "/projects/smilecare-seo-audit",
  },
  openGraph: {
    title: "SmileCare Technical SEO Audit Case Study | Shakthi Gopi Kumar",
    description:
      "Technical SEO audit, Next.js implementation, before-and-after comparison, and downloadable PDF audit report.",
    url: "/projects/smilecare-seo-audit",
  },
};

function StatusBadge({ status }: { status: AuditStatus }) {
  const styles: Record<AuditStatus, string> = {
    Implemented: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Validated: "bg-cyan-50 text-cyan-700 border-cyan-200",
    Identified: "bg-indigo-50 text-[#4F46E5] border-indigo-200",
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    "Not tested": "bg-slate-100 text-[#64748B] border-[#E2E8F0]",
  };
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function SmileCareSeoAuditPage() {
  return (
    <CaseStudyLayout
      currentSlug={project.slug}
      badge="SEO & Digital Marketing Case Study"
      title={SEO_AUDIT_DATA.projectTitle}
      subtitle={project.description}
      role="Technical SEO Auditor & Next.js SEO Implementation"
      status={project.status}
      technologies={project.technologies}
      liveUrl={SEO_AUDIT_DATA.websiteUrl}
      githubUrl={SEO_AUDIT_DATA.githubUrl}
      disclaimer={project.disclaimer}
    >
      {/* A. Audit Overview, Objectives & Methodology */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Audit Overview &amp; Objectives</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{SEO_AUDIT_DATA.overview}</p>
          <ul className="mt-4 space-y-2 text-sm text-[#111827]">
            {SEO_AUDIT_DATA.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="studio-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-[#111827]">Audit Methodology</h2>
          <p className="mt-3 text-xs font-medium text-[#64748B]">
            Technology Stack: {SEO_AUDIT_DATA.technology}
          </p>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#111827]">
            {SEO_AUDIT_DATA.methodology.map((step) => (
              <li
                key={step}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* B. Initial SEO Findings */}
      <section className="studio-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[#111827]">Initial Source-Code Audit Findings</h2>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
            Source-Code Observations (Distinct from Live Testing)
          </span>
        </div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {SEO_AUDIT_DATA.initialFindings.map((finding, idx) => (
            <li
              key={finding}
              className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm text-[#111827]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-mono text-xs font-bold text-[#4F46E5]">
                {idx + 1}
              </span>
              <span>{finding}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* C. SEO Implementation Verified in Repository */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[#111827]">
            Verified SEO Implementation in SmileCare Source
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Confirmed by inspecting{" "}
            <code className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
              app/layout.tsx
            </code>
            ,{" "}
            <code className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
              app/sitemap.ts
            </code>
            ,{" "}
            <code className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
              app/robots.ts
            </code>
            ,{" "}
            <code className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
              next.config.mjs
            </code>
            , and all 5 route page files.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="studio-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[#4F46E5]">Technical SEO</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              {SEO_AUDIT_DATA.implementedDetails.technical.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="studio-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[#06B6D4]">On-Page SEO</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              {SEO_AUDIT_DATA.implementedDetails.onPage.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="studio-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[#4F46E5]">Structured Data (JSON-LD)</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              {SEO_AUDIT_DATA.implementedDetails.structuredData.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="studio-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[#06B6D4]">
              Performance &amp; Mobile SEO
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              {SEO_AUDIT_DATA.implementedDetails.performanceAndMobile.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* D. Before-and-After Comparison Table */}
      <section className="studio-card overflow-hidden rounded-2xl">
        <div className="border-b border-[#E2E8F0] p-6">
          <h2 className="text-2xl font-bold text-[#111827]">Before-and-After SEO Comparison</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Status tracking across initial source audit, implementation, and live validation.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="visually-hidden">
              SmileCare Dental Website Before-and-After Technical SEO Comparison
            </caption>
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs uppercase tracking-wider text-[#64748B]">
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  SEO Element
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Initial Status
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Work Performed
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Final Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {SEO_AUDIT_DATA.beforeAfterTable.map((row) => (
                <tr key={row.element} className="hover:bg-slate-50/70">
                  <th scope="row" className="px-5 py-4 font-semibold text-[#111827]">
                    {row.element}
                  </th>
                  <td className="px-5 py-4">
                    <div className="mb-1">
                      <StatusBadge status={row.initialTag} />
                    </div>
                    <span className="text-xs text-[#64748B]">{row.initialStatus}</span>
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-[#111827]">
                    {row.workPerformed}
                  </td>
                  <td className="px-5 py-4">
                    <div className="mb-1">
                      <StatusBadge status={row.finalTag} />
                    </div>
                    <span className="text-xs text-[#64748B]">{row.finalStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* E. SEO Metrics Dashboard */}
      <SEOAuditDashboard />

      {/* F. SEO Tools */}
      <section className="studio-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#111827]">SEO Tools &amp; Validation Stack</h2>
        <p className="mt-2 text-sm text-[#64748B]">
          Tools actually used during inspection are distinguished from tools recommended for live
          post-deployment validation.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SEO_AUDIT_DATA.tools.map((tool) => (
            <div
              key={tool.name}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#111827]">{tool.name}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    tool.status === "Used"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-white text-[#64748B] border border-[#E2E8F0]"
                  }`}
                >
                  {tool.status}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">{tool.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* G. Outcome & Practical Skills */}
      <section className="studio-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[#4F46E5]">
          <SearchCheck className="h-5 w-5" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[#111827]">
            Case Study Outcome &amp; Skills Demonstrated
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
          This audit demonstrates end-to-end technical SEO execution inside a modern Next.js
          codebase—from identifying structural crawlability and schema issues to shipping clean
          code fixes and scoping live validation without exaggerating traffic or ranking claims.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {SEO_AUDIT_DATA.skillsDemonstrated.map((skill) => (
            <li
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-[#4F46E5]"
            >
              <Wrench className="h-3 w-3 text-[#06B6D4]" aria-hidden="true" />
              {skill}
            </li>
          ))}
        </ul>
      </section>

      {/* H. Full SEO Audit Report + Download PDF */}
      <SEOReport />
    </CaseStudyLayout>
  );
}
