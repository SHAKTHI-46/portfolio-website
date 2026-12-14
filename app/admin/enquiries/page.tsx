import { Suspense } from "react";
import type { Metadata } from "next";
import { EnquiriesClient } from "@/components/EnquiriesClient";
import { isAdminAuthenticated } from "@/lib/server/admin-auth";
import { getSupabaseAdmin, type EnquiryRecord } from "@/lib/server/supabase";

export const metadata: Metadata = {
  title: "Enquiries Inbox",
  description: "Protected enquiries viewer for Shakthi Gopi Kumar.",
  robots: {
    index: false,
    follow: false,
  },
};

async function EnquiriesLoader() {
  const authed = await isAdminAuthenticated();
  let initialEnquiries: EnquiryRecord[] = [];
  let initialError: string | null = null;

  if (authed) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      initialError = "Supabase credentials are not configured on the server.";
    } else {
      const { data, error } = await supabase
        .from("enquiries")
        .select(
          "id, created_at, full_name, business_email, business_name, country, service_required, estimated_budget, preferred_contact_method, project_description, email_status, email_error"
        )
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) {
        initialError = "Failed to load enquiries from Supabase.";
      } else {
        initialEnquiries = (data as EnquiryRecord[]) ?? [];
      }
    }
  }

  return (
    <EnquiriesClient
      initialAuthenticated={authed}
      initialEnquiries={initialEnquiries}
      initialError={initialError}
    />
  );
}

export default function AdminEnquiriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
          Private Admin View
        </span>
        <h1 className="mt-2 text-3xl font-bold text-[#111827]">Received Client Enquiries</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          Protected by server-side{" "}
          <code className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
            HttpOnly
          </code>{" "}
          session authentication using{" "}
          <code className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#4F46E5]">
            ADMIN_DASHBOARD_SECRET
          </code>
          .
        </p>
      </div>

      <Suspense
        fallback={
          <div className="studio-card rounded-2xl p-6 text-sm text-[#64748B]">
            Checking session...
          </div>
        }
      >
        <EnquiriesLoader />
      </Suspense>
    </div>
  );
}
