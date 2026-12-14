"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data/site";

const SERVICE_OPTIONS = [
  "Website Development",
  "E-commerce Development",
  "Website Redesign",
  "SEO Services",
  "Website Maintenance",
  "Other",
] as const;

const BUDGET_OPTIONS = [
  "Below $300",
  "$300–$500",
  "$500–$1,000",
  "$1,000–$2,500",
  "Above $2,500",
  "Not Sure Yet",
] as const;

const CONTACT_METHODS = ["Email", "LinkedIn"] as const;

type FormFields = {
  fullName: string;
  businessEmail: string;
  businessName: string;
  country: string;
  serviceRequired: string;
  estimatedBudget: string;
  projectDescription: string;
  preferredContactMethod: string;
  website_url: string; // honeypot
};

const INITIAL_VALUES: FormFields = {
  fullName: "",
  businessEmail: "",
  businessName: "",
  country: "",
  serviceRequired: "",
  estimatedBudget: "",
  projectDescription: "",
  preferredContactMethod: "Email",
  website_url: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormFields>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    enquiryId?: string;
    emailSent?: boolean;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (name: keyof FormFields, value: string): string => {
    switch (name) {
      case "fullName":
        return value.trim() ? "" : "Please enter your full name.";
      case "businessEmail":
        return value.trim() && EMAIL_RE.test(value.trim())
          ? ""
          : "Please enter a valid business email address.";
      case "country":
        return value.trim() ? "" : "Please enter your country.";
      case "serviceRequired":
        return value.trim() ? "" : "Please select a service.";
      case "estimatedBudget":
        return value.trim() ? "" : "Please select an estimated budget.";
      case "projectDescription":
        return value.trim().length >= 20
          ? ""
          : "Please share at least 20 characters about your project.";
      case "preferredContactMethod":
        return value === "Email" || value === "LinkedIn"
          ? ""
          : "Please choose Email or LinkedIn.";
      default:
        return "";
    }
  };

  const handleChange = (name: keyof FormFields, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }
  };

  const handleBlur = (name: keyof FormFields) => {
    if (!values[name] && name !== "fullName" && name !== "businessEmail") return;
    const err = validateField(name, values[name]);
    if (err) {
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);

    const requiredKeys: (keyof FormFields)[] = [
      "fullName",
      "businessEmail",
      "country",
      "serviceRequired",
      "estimatedBudget",
      "projectDescription",
      "preferredContactMethod",
    ];

    const newErrors: Partial<Record<keyof FormFields, string>> = {};
    for (const key of requiredKeys) {
      const err = validateField(key, values[key]);
      if (err) newErrors[key] = err;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstInvalidKey = requiredKeys.find((k) => newErrors[k]);
      if (firstInvalidKey) {
        const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalidKey}"]`);
        el?.focus();
      }
      setStatusMessage({
        type: "error",
        text: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        ok: boolean;
        saved?: boolean;
        emailSent?: boolean;
        enquiryId?: string;
        message?: string;
        error?: string;
        errors?: Partial<Record<keyof FormFields, string>>;
      };

      if (!res.ok || !data.ok || !data.saved) {
        if (data.errors) setErrors(data.errors);
        setStatusMessage({
          type: "error",
          text:
            data.error ||
            "Your enquiry could not be saved. Please try again or reach out via Email or LinkedIn.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text:
          data.message ||
          "Thank you! Your enquiry has been saved and I will respond shortly.",
        enquiryId: data.enquiryId,
        emailSent: data.emailSent,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while submitting your enquiry. Please try again or contact via Email or LinkedIn.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full min-h-12 rounded-xl border border-[#E5E5E5] bg-[#F7F6F2] px-3.5 py-2.5 text-base text-[#171717] placeholder:text-[#686868]/70 transition-colors focus:border-[#4353FF] focus:bg-white";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="agency-card rounded-3xl p-6 sm:p-8"
    >
      <h3 id="contact-form-heading" className="font-display text-xl font-bold text-[#171717]">
        Project Enquiry Form
      </h3>
      <p className="mt-1 text-sm text-[#686868]">
        Fields marked with <span aria-hidden="true">*</span> are required.
      </p>

      {/* Honeypot anti-spam field */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="website_url">Leave this field blank</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website_url}
          onChange={(e) => handleChange("website_url", e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-[#111827]">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={inputClass}
            placeholder="Alex Morgan"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-rose-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-[#111827]">
            Business Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={values.businessEmail}
            onChange={(e) => handleChange("businessEmail", e.target.value)}
            onBlur={() => handleBlur("businessEmail")}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? "businessEmail-error" : undefined}
            className={inputClass}
            placeholder="alex@company.com"
          />
          {errors.businessEmail && (
            <p id="businessEmail-error" className="mt-1.5 text-xs text-rose-600">
              {errors.businessEmail}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="businessName" className="block text-sm font-medium text-[#111827]">
            Business Name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            value={values.businessName}
            onChange={(e) => handleChange("businessName", e.target.value)}
            className={inputClass}
            placeholder="Optional"
          />
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-[#111827]">
            Country <span aria-hidden="true">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            required
            value={values.country}
            onChange={(e) => handleChange("country", e.target.value)}
            onBlur={() => handleBlur("country")}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? "country-error" : undefined}
            className={inputClass}
            placeholder="USA, UK, Canada, Australia..."
          />
          {errors.country && (
            <p id="country-error" className="mt-1.5 text-xs text-rose-600">
              {errors.country}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="serviceRequired" className="block text-sm font-medium text-[#111827]">
            Service Required <span aria-hidden="true">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={values.serviceRequired}
            onChange={(e) => handleChange("serviceRequired", e.target.value)}
            onBlur={() => handleBlur("serviceRequired")}
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={errors.serviceRequired ? "serviceRequired-error" : undefined}
            className={inputClass}
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p id="serviceRequired-error" className="mt-1.5 text-xs text-rose-600">
              {errors.serviceRequired}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="estimatedBudget" className="block text-sm font-medium text-[#111827]">
            Estimated Budget <span aria-hidden="true">*</span>
          </label>
          <select
            id="estimatedBudget"
            name="estimatedBudget"
            required
            value={values.estimatedBudget}
            onChange={(e) => handleChange("estimatedBudget", e.target.value)}
            onBlur={() => handleBlur("estimatedBudget")}
            aria-invalid={Boolean(errors.estimatedBudget)}
            aria-describedby={errors.estimatedBudget ? "estimatedBudget-error" : undefined}
            className={inputClass}
          >
            <option value="">Select a budget range...</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.estimatedBudget && (
            <p id="estimatedBudget-error" className="mt-1.5 text-xs text-rose-600">
              {errors.estimatedBudget}
            </p>
          )}
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-[#111827]">
          Preferred Contact Method <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-4">
          {CONTACT_METHODS.map((method) => (
            <label
              key={method}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:border-[#4F46E5]/50"
            >
              <input
                type="radio"
                name="preferredContactMethod"
                value={method}
                checked={values.preferredContactMethod === method}
                onChange={(e) => handleChange("preferredContactMethod", e.target.value)}
                className="h-4 w-4 accent-[#4F46E5]"
              />
              <span>{method}</span>
            </label>
          ))}
        </div>
        {errors.preferredContactMethod && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.preferredContactMethod}</p>
        )}
      </fieldset>

      <div className="mt-5">
        <label htmlFor="projectDescription" className="block text-sm font-medium text-[#111827]">
          Project Description <span aria-hidden="true">*</span>
        </label>
        <p id="projectDescription-hint" className="mt-0.5 text-xs text-[#64748B]">
          Include your goals, pages or features needed, and any target launch timeline.
        </p>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={4}
          required
          value={values.projectDescription}
          onChange={(e) => handleChange("projectDescription", e.target.value)}
          onBlur={() => handleBlur("projectDescription")}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={
            errors.projectDescription
              ? "projectDescription-hint projectDescription-error"
              : "projectDescription-hint"
          }
          className={inputClass}
          placeholder="Tell me about your business and what you want to achieve..."
        />
        {errors.projectDescription && (
          <p id="projectDescription-error" className="mt-1.5 text-xs text-rose-600">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#4353FF] px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3242EE] hover:shadow-lg hover:shadow-[#4353FF]/25 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? "Submitting Enquiry..." : "Submit Project Enquiry"}
        </button>
      </div>

      <div role="status" aria-live="polite" className="mt-5">
        {statusMessage && (
          <div
            className={`rounded-xl border p-4 text-sm ${
              statusMessage.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {statusMessage.type === "success" && (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              )}
              <div>
                <p>{statusMessage.text}</p>
                {statusMessage.enquiryId && (
                  <p className="mt-1.5 font-mono text-xs text-emerald-700">
                    Reference ID: {statusMessage.enquiryId}
                  </p>
                )}
              </div>
            </div>

            {statusMessage.type === "error" && (
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#4F46E5] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email Directly
                </a>
                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#4F46E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] hover:bg-indigo-50"
                >
                  Connect on LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
