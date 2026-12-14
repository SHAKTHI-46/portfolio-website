import { Activity, BarChart3, CheckCircle2, Clock } from "lucide-react";
import { SEO_AUDIT_DATA } from "@/lib/data/seo-audit";

export function SEOAuditDashboard() {
  const labMetrics = SEO_AUDIT_DATA.metricsDashboard.filter(
    (m) => m.category === "Lighthouse Lab"
  );
  const cruxMetrics = SEO_AUDIT_DATA.metricsDashboard.filter(
    (m) => m.category === "Core Web Vitals (CrUX)"
  );
  const summaryMetrics = SEO_AUDIT_DATA.metricsDashboard.filter(
    (m) => m.category === "Audit Summary"
  );

  return (
    <section aria-labelledby="seo-dashboard-heading" className="space-y-8">
      <div>
        <h2 id="seo-dashboard-heading" className="text-2xl font-bold text-[#111827]">
          SEO Metrics &amp; Validation Dashboard
        </h2>
        <p className="mt-2 text-sm text-[#64748B]">
          Transparent separation between verified source-code audit counts,{" "}
          <strong className="text-[#111827]">Lighthouse lab data</strong>, and{" "}
          <strong className="text-[#111827]">real-user Core Web Vitals (CrUX)</strong>. No
          unmeasured scores are fabricated.
        </p>
      </div>

      {/* Audit Summary Row */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Source-Code Audit Summary (Verified)
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {summaryMetrics.map((metric) => (
            <div key={metric.label} className="studio-card rounded-2xl p-5">
              <p className="text-xs font-medium text-[#64748B]">{metric.label}</p>
              <p className="mt-2 text-3xl font-bold text-[#111827]">{metric.value}</p>
              <p className="mt-2 text-xs text-[#64748B]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lighthouse Lab Data */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          Lighthouse Lab Scores (Synthetic Testing)
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {labMetrics.map((metric) => (
            <div key={metric.label} className="studio-card rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#64748B]">{metric.label}</p>
                <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              </div>
              <p className="mt-2 text-base font-semibold text-amber-700">{metric.value}</p>
              <p className="mt-2 text-xs text-[#64748B]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Real-User Core Web Vitals */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111827]">
          <Activity className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
          Core Web Vitals — Real-User Field Data (CrUX)
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {cruxMetrics.map((metric) => (
            <div key={metric.label} className="studio-card rounded-2xl p-5">
              <p className="text-xs font-medium text-[#64748B]">{metric.label}</p>
              <p className="mt-2 text-base font-semibold text-[#111827]">{metric.value}</p>
              <p className="mt-2 text-xs text-[#64748B]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
