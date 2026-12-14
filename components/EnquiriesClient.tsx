"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogOut, RefreshCw } from "lucide-react";
import type { EnquiryRecord } from "@/lib/server/supabase";

interface EnquiriesClientProps {
  initialAuthenticated: boolean;
  initialEnquiries: EnquiryRecord[];
  initialError?: string | null;
}

export function EnquiriesClient({
  initialAuthenticated,
  initialEnquiries,
  initialError = null,
}: EnquiriesClientProps) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [secret, setSecret] = useState("");
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!secret.trim()) {
      setError("Please enter your ADMIN_DASHBOARD_SECRET.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: secret.trim() }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid admin passphrase.");
        return;
      }

      setSecret("");
      setAuthenticated(true);
      await handleRefresh();
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiries", { cache: "no-store" });
      const data = (await res.json()) as {
        ok: boolean;
        enquiries?: EnquiryRecord[];
        error?: string;
      };
      if (res.status === 401) {
        setAuthenticated(false);
        setEnquiries([]);
        setError("Session expired. Please sign in again.");
        return;
      }
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to load enquiries.");
        return;
      }
      setEnquiries(data.enquiries ?? []);
    } catch {
      setError("Network error while fetching enquiries.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setEnquiries([]);
    router.refresh();
  };

  if (!authenticated) {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleLogin}
          className="studio-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <label htmlFor="admin-secret" className="block text-sm font-medium text-[#111827]">
              Admin Dashboard Passphrase
            </label>
            <input
              id="admin-secret"
              type="password"
              autoComplete="current-password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="Enter ADMIN_DASHBOARD_SECRET"
              className="mt-1.5 w-full min-h-12 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-base text-[#111827] placeholder:text-slate-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:shadow-md disabled:opacity-60"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
          >
            {error}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#64748B]">
          Showing <strong className="text-[#111827]">{enquiries.length}</strong> stored{" "}
          {enquiries.length === 1 ? "enquiry" : "enquiries"}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#4F46E5] disabled:opacity-60"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            {loading ? "Refreshing..." : "Refresh"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          {error}
        </div>
      )}

      {enquiries.length === 0 ? (
        <div className="studio-card rounded-2xl p-8 text-center text-sm text-[#64748B]">
          No enquiries stored in Supabase yet.
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((item) => (
            <article key={item.id} className="studio-card rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-[#111827]">{item.full_name}</h2>
                  <p className="text-xs text-[#64748B]">
                    {item.business_email}
                    {item.business_name ? ` • ${item.business_name}` : ""} • {item.country}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
                    {item.service_required}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#111827]">
                    {item.estimated_budget}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      item.email_status === "sent"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : item.email_status === "failed"
                          ? "border-amber-200 bg-amber-50 text-amber-700"
                          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]"
                    }`}
                  >
                    Email: {item.email_status}
                  </span>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#111827]">
                {item.project_description}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                <span>Preferred Contact: {item.preferred_contact_method}</span>
                <span>{new Date(item.created_at).toLocaleString()}</span>
              </div>
              {item.email_error && (
                <p className="mt-2 text-xs text-amber-700">
                  Email note: {item.email_error}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
