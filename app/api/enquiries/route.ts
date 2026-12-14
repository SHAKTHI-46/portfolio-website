import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/server/supabase";
import { isAdminAuthenticated, verifyAdminSecret } from "@/lib/server/admin-auth";

export async function GET(request: Request) {
  if (!process.env.ADMIN_DASHBOARD_SECRET) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_DASHBOARD_SECRET is not configured." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice("Bearer ".length).trim()
    : "";

  const cookieAuthed = await isAdminAuthenticated();
  const bearerAuthed = bearerToken ? verifyAdminSecret(bearerToken) : false;

  if (!cookieAuthed && !bearerAuthed) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Supabase credentials are not configured." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from("enquiries")
    .select(
      "id, created_at, full_name, business_email, business_name, country, service_required, estimated_budget, preferred_contact_method, project_description, email_status, email_error"
    )
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to load enquiries from Supabase." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, enquiries: data ?? [] });
}
