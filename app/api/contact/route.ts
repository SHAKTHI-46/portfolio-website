import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/server/supabase";
import { sendEnquiryNotification } from "@/lib/server/resend";

interface ContactPayload {
  fullName?: string;
  businessEmail?: string;
  businessName?: string;
  country?: string;
  serviceRequired?: string;
  estimatedBudget?: string;
  projectDescription?: string;
  preferredContactMethod?: string;
  website_url?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_CONTACT_METHODS = new Set(["Email", "LinkedIn"]);

// Lightweight per-instance rate limiter (5 requests / 15 min per IP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "";
    const clientIp = forwardedFor.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          saved: false,
          error: "Too many enquiry attempts. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot spam trap
    if (body.website_url && body.website_url.trim().length > 0) {
      return NextResponse.json(
        { ok: false, saved: false, error: "Spam check triggered." },
        { status: 400 }
      );
    }

    const errors: Record<string, string> = {};
    const fullName = body.fullName?.trim() || "";
    const businessEmail = body.businessEmail?.trim().toLowerCase() || "";
    const businessName = body.businessName?.trim() || "";
    const country = body.country?.trim() || "";
    const serviceRequired = body.serviceRequired?.trim() || "";
    const estimatedBudget = body.estimatedBudget?.trim() || "";
    const projectDescription = body.projectDescription?.trim() || "";
    const preferredContactMethod = body.preferredContactMethod?.trim() || "";

    if (!fullName) errors.fullName = "Please enter your full name.";
    if (!businessEmail || !EMAIL_RE.test(businessEmail)) {
      errors.businessEmail = "Please enter a valid business email address.";
    }
    if (!country) errors.country = "Please enter your country.";
    if (!serviceRequired) errors.serviceRequired = "Please select a service.";
    if (!estimatedBudget) errors.estimatedBudget = "Please select an estimated budget.";
    if (projectDescription.length < 20) {
      errors.projectDescription =
        "Please describe your project in at least 20 characters.";
    }
    if (!ALLOWED_CONTACT_METHODS.has(preferredContactMethod)) {
      errors.preferredContactMethod =
        "Please choose Email or LinkedIn as your preferred contact method.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, saved: false, errors }, { status: 422 });
    }

    let insertedId: string | null = null;
    let dbErrorMsg: string | null = null;

    // 1. Attempt to save enquiry to Supabase (non-blocking if table isn't created yet)
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const { data: existingDuplicate, error: duplicateCheckError } = await supabase
        .from("enquiries")
        .select("id")
        .eq("business_email", businessEmail)
        .eq("project_description", projectDescription)
        .gte("created_at", fiveMinutesAgo)
        .limit(1)
        .maybeSingle();

      if (duplicateCheckError) {
        console.warn(
          "[/api/contact] Supabase duplicate check failed:",
          duplicateCheckError.code,
          duplicateCheckError.message
        );
      } else if (existingDuplicate?.id) {
        return NextResponse.json(
          {
            ok: false,
            saved: false,
            error:
              "This enquiry was already submitted recently. Please wait a few minutes before submitting again.",
          },
          { status: 409 }
        );
      }

      const { data: inserted, error: insertError } = await supabase
        .from("enquiries")
        .insert({
          full_name: fullName,
          business_email: businessEmail,
          business_name: businessName || null,
          country,
          service_required: serviceRequired,
          estimated_budget: estimatedBudget,
          preferred_contact_method: preferredContactMethod,
          project_description: projectDescription,
          email_status: "pending",
          source_ip: clientIp,
        })
        .select("id")
        .single();

      if (insertError || !inserted?.id) {
        console.warn("[/api/contact] Supabase insert skipped/failed:", insertError?.code, insertError?.message);
        dbErrorMsg = insertError?.message || "Supabase insert failed.";
      } else {
        insertedId = inserted.id;
      }
    }

    // 2. Send Resend email notification to NOTIFICATION_EMAIL
    const referenceId = insertedId || crypto.randomUUID();
    const emailResult = await sendEnquiryNotification({
      id: referenceId,
      fullName,
      businessEmail,
      businessName,
      country,
      serviceRequired,
      estimatedBudget,
      preferredContactMethod: preferredContactMethod as "Email" | "LinkedIn",
      projectDescription,
    });

    if (supabase && insertedId) {
      await supabase
        .from("enquiries")
        .update({
          email_status: emailResult.sent ? "sent" : "failed",
          email_error: emailResult.error || null,
        })
        .eq("id", insertedId);
    }

    // Succeed if either email was sent OR database saved the enquiry
    if (emailResult.sent || insertedId) {
      return NextResponse.json({
        ok: true,
        saved: Boolean(insertedId),
        emailSent: emailResult.sent,
        enquiryId: referenceId,
        message: emailResult.sent
          ? "Thank you! Your enquiry has been sent directly to my email."
          : "Your enquiry has been saved in our database, though instant email notification could not be delivered right now.",
      });
    }

    // Both failed
    console.error("[/api/contact] Both DB and email failed:", { dbErrorMsg, emailError: emailResult.error });
    const combinedErrors = [
      dbErrorMsg ? `Supabase: ${dbErrorMsg}` : null,
      emailResult.error ? `Resend: ${emailResult.error}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    return NextResponse.json(
      {
        ok: false,
        saved: false,
        error:
          combinedErrors ||
          "Could not send your enquiry right now. Please reach out directly via Email or LinkedIn.",
      },
      { status: 500 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, saved: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
