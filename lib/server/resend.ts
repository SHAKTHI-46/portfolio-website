import { Resend } from "resend";

export interface EnquiryEmailPayload {
  id: string;
  fullName: string;
  businessEmail: string;
  businessName: string;
  country: string;
  serviceRequired: string;
  estimatedBudget: string;
  preferredContactMethod: "Email" | "LinkedIn";
  projectDescription: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendEnquiryNotification(
  enquiry: EnquiryEmailPayload
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail =
    process.env.NOTIFICATION_EMAIL ||
    process.env.CONTACT_NOTIFICATION_EMAIL ||
    "your-email@example.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Portfolio Enquiry <onboarding@resend.dev>";

  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY is not configured." };
  }

  if (!toEmail || toEmail === "your-email@example.com") {
    return {
      sent: false,
      error: "NOTIFICATION_EMAIL is not configured.",
    };
  }

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(enquiry.fullName);
  const safeEmail = escapeHtml(enquiry.businessEmail);
  const safeCompany = escapeHtml(enquiry.businessName || "Not provided");
  const safeCountry = escapeHtml(enquiry.country);
  const safeService = escapeHtml(enquiry.serviceRequired);
  const safeBudget = escapeHtml(enquiry.estimatedBudget);
  const safeMethod = escapeHtml(enquiry.preferredContactMethod);
  const safeDescription = escapeHtml(enquiry.projectDescription).replace(
    /\n/g,
    "<br />"
  );

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a;">
      <h2 style="margin-bottom: 8px;">New Portfolio Project Enquiry</h2>
      <p style="color: #475569; margin-top: 0;">Enquiry ID: <code>${escapeHtml(enquiry.id)}</code></p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Full Name</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeName}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Business Email</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeEmail}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Company</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeCompany}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Country</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeCountry}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Selected Service</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeService}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Estimated Budget</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeBudget}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Preferred Contact</td><td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${safeMethod}</td></tr>
      </table>
      <h3 style="margin-bottom: 6px;">Project Description</h3>
      <div style="padding: 12px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; line-height: 1.6;">
        ${safeDescription}
      </div>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: enquiry.businessEmail,
      subject: `New Enquiry: ${enquiry.serviceRequired} — ${enquiry.fullName}`,
      html,
    });

    if (error) {
      return { sent: false, error: error.message };
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Unknown Resend error",
    };
  }
}
