import { createClient } from "@supabase/supabase-js";

export interface EnquiryRecord {
  id: string;
  created_at: string;
  full_name: string;
  business_email: string;
  business_name: string | null;
  country: string;
  service_required: string;
  estimated_budget: string;
  preferred_contact_method: "Email" | "LinkedIn";
  project_description: string;
  email_status: "pending" | "sent" | "failed";
  email_error: string | null;
}

export function getSupabaseAdmin() {
  const rawUrl = process.env.SUPABASE_URL?.trim();
  const secretKey = (
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  )?.trim();

  if (!rawUrl || !secretKey) {
    return null;
  }

  let normalizedUrl = rawUrl;
  try {
    normalizedUrl = new URL(rawUrl).origin;
  } catch {
    return null;
  }

  return createClient(normalizedUrl, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
