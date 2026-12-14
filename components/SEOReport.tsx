"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";
import { Download, FileText, Printer } from "lucide-react";
import { SEO_AUDIT_DATA } from "@/lib/data/seo-audit";

export function SEOReport() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = () => {
    setDownloading(true);
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 44;
      const maxWidth = pageWidth - margin * 2;
      let y = 52;

      const ensureSpace = (needed = 40) => {
        if (y + needed > 790) {
          doc.addPage();
          y = 52;
        }
      };

      const addHeading = (text: string) => {
        ensureSpace(36);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(30, 41, 59);
        doc.text(text, margin, y);
        y += 18;
      };

      const addParagraph = (text: string, fontSize = 10) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(fontSize);
        doc.setTextColor(51, 65, 85);
        const lines = doc.splitTextToSize(text, maxWidth) as string[];
        for (const line of lines) {
          ensureSpace(16);
          doc.text(line, margin, y);
          y += 14;
        }
        y += 6;
      };

      doc.setFont("helvetica", "bold");
      doc.setFontSize(17);
      doc.setTextColor(15, 23, 42);
      doc.text("SmileCare Dental Website — Technical SEO Audit Report", margin, y);
      y += 20;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text(`Author: Shakthi Gopi Kumar | Target URL: ${SEO_AUDIT_DATA.websiteUrl}`, margin, y);
      y += 14;
      doc.text(`Stack: ${SEO_AUDIT_DATA.technology}`, margin, y);
      y += 22;

      addHeading("1. Audit Overview");
      addParagraph(SEO_AUDIT_DATA.overview);

      addHeading("2. Initial Source-Code Audit Findings (7 Identified)");
      SEO_AUDIT_DATA.initialFindings.forEach((finding, i) => {
        addParagraph(`${i + 1}. ${finding}`);
      });

      addHeading("3. Implemented Changes & Before/After Status");
      SEO_AUDIT_DATA.beforeAfterTable.forEach((row) => {
        addParagraph(
          `• ${row.element}: [${row.initialTag}] ${row.initialStatus} -> [${row.finalTag}] ${row.workPerformed} (${row.finalStatus})`
        );
      });

      addHeading("4. Validation Evidence & Pending Actions");
      addParagraph(
        "Pages Audited: 5 (/, /about, /treatments, /doctors, /contact). Issues Identified: 7. Code-level improvements implemented: 6 of 7."
      );
      addParagraph(
        "Live Lighthouse scores and real-user Core Web Vitals (LCP, INP, CLS) are awaiting live validation and are intentionally not estimated."
      );
      SEO_AUDIT_DATA.futureRecommendations.forEach((rec, i) => {
        addParagraph(`${i + 1}. ${rec}`);
      });

      doc.save("smilecare-technical-seo-audit-report.pdf");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="full-seo-report"
      aria-labelledby="full-report-heading"
      className="studio-card rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
            Deliverable Document
          </span>
          <h2 id="full-report-heading" className="mt-1 text-2xl font-bold text-[#111827]">
            Full Technical SEO Audit Report
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Generated strictly from verified SmileCare source inspection and actual validation
            status.
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-3">
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls="seo-report-body"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#4F46E5] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:bg-indigo-50"
          >
            <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
            {isExpanded ? "Collapse Full SEO Report" : "View Full SEO Report"}
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {downloading ? "Generating PDF..." : "Download PDF"}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#64748B] transition-colors hover:border-[#4F46E5] hover:text-[#111827]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print
          </button>
        </div>
      </div>

      {isExpanded && (
        <div id="seo-report-body" className="mt-6 space-y-6 text-sm leading-relaxed text-[#64748B]">
          <div className="grid gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Audited Property
              </p>
              <p className="mt-1 font-mono text-xs text-[#4F46E5]">{SEO_AUDIT_DATA.websiteUrl}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Inspection Scope
              </p>
              <p className="mt-1 text-xs text-[#111827]">{SEO_AUDIT_DATA.auditDate}</p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#111827]">Executive Summary</h3>
            <p className="mt-2 text-[#64748B]">{SEO_AUDIT_DATA.overview}</p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#111827]">
              Recommendations &amp; Pending Actions
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#64748B]">
              {SEO_AUDIT_DATA.futureRecommendations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
