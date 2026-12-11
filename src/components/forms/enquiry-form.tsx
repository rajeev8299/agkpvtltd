"use client";

import * as React from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

interface ProjectOption {
  id: string;
  title: string;
  slug: string;
}

interface EnquiryFormProps {
  title?: string;
  subtitle?: string;
  defaultType?: "GENERAL" | "PROJECT" | "INVESTMENT" | "PRIVATE_COMMISSION";
  defaultSubject?: string;
  projects?: ProjectOption[];
  defaultProjectId?: string;
  showInvestmentFields?: boolean;
  showProjectSelect?: boolean;
  sourcePage?: string;
}

export function EnquiryForm({
  title = "Send an Enquiry",
  subtitle,
  defaultType = "GENERAL",
  defaultSubject = "General Inquiry",
  projects = [],
  defaultProjectId = "",
  showInvestmentFields = false,
  showProjectSelect = true,
  sourcePage = "/contact",
}: EnquiryFormProps) {
  const uid = React.useId();
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [subject, setSubject] = React.useState(defaultSubject);
  const [projectId, setProjectId] = React.useState(defaultProjectId);
  const [investmentHorizon, setInvestmentHorizon] = React.useState("Medium-term (3-5 years)");
  const [investmentSize, setInvestmentSize] = React.useState("$500K – $2M");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState(""); // Honeypot
  const [submitting, setSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject: showInvestmentFields ? "Bespoke Investment Inquiry" : subject,
          enquiryType: defaultType,
          projectId: projectId || undefined,
          investmentHorizon: showInvestmentFields ? investmentHorizon : undefined,
          investmentSize: showInvestmentFields ? investmentSize : undefined,
          message:
            message.trim() ||
            (showInvestmentFields
              ? `Investment inquiry (${investmentSize}, ${investmentHorizon}).`
              : ""),
          sourcePage,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Please review the highlighted fields and try again.",
        });
      } else {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Thank you — your enquiry has been recorded. Our advisory team will respond within one business day.",
        });
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-lg border border-line bg-white p-5 sm:p-8 shadow-sm min-w-0">
      <h3 className="font-serif text-2xl font-bold text-black">{title}</h3>
      {subtitle && <p className="mt-1.5 text-sm text-ink-500">{subtitle}</p>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-name`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700"
          >
            Full Name *
          </label>
          <Input
            id={`${uid}-name`}
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${uid}-email`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700"
            >
              Email Address *
            </label>
            <Input
              id={`${uid}-email`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
            />
          </div>
          <div>
            <label
              htmlFor={`${uid}-phone`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700"
            >
              Phone Number
            </label>
            <Input
              id={`${uid}-phone`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+44 20 ..."
            />
          </div>
        </div>

        {showInvestmentFields ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
                Indicative Investment Size
              </label>
              <Select
                value={investmentSize}
                onChange={(e) => setInvestmentSize(e.target.value)}
              >
                <option value="$100K – $500K">$100K – $500K</option>
                <option value="$500K – $2M">$500K – $2M</option>
                <option value="$2M – $10M">$2M – $10M</option>
                <option value="$10M+">$10M+</option>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
                Investment Horizon
              </label>
              <Select
                value={investmentHorizon}
                onChange={(e) => setInvestmentHorizon(e.target.value)}
              >
                <option value="Short-term (1-3 years)">Short-term (1-3 years)</option>
                <option value="Medium-term (3-5 years)">Medium-term (3-5 years)</option>
                <option value="Long-term (5+ years)">Long-term (5+ years)</option>
              </Select>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
                Subject
              </label>
              <Select value={subject} onChange={(e) => setSubject(e.target.value)}>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Property Viewing & Brochure">Property Viewing &amp; Brochure</option>
                <option value="Investment Opportunities">Investment Opportunities</option>
                <option value="Private Commission">Private Commission</option>
                <option value="Media & Press">Media &amp; Press</option>
              </Select>
            </div>

            {showProjectSelect && projects.length > 0 && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Interested Project
                </label>
                <Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
                  <option value="">General / All Developments</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </Select>
              </div>
            )}
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
            Enquiry Message *
          </label>
          <Textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your requirements, preferred configuration, or investment criteria..."
          />
        </div>

        <Button
          type="submit"
          variant="navy"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Enquiry"
          )}
        </Button>

        {status && (
          <div
            role="status"
            className={
              status.type === "success"
                ? "flex items-start gap-2 rounded-lg border border-black bg-cream-100 p-3.5 text-xs text-black"
                : "flex items-start gap-2 rounded-lg border border-[#171717] bg-cream-200 p-3.5 text-xs text-black"
            }
          >
            {status.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-black" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-black" />
            )}
            <span>{status.text}</span>
          </div>
        )}
      </form>
    </div>
  );
}
