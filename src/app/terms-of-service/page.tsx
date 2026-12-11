import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for the AGK real estate platform.",
};

export default function TermsOfServicePage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="agk-container max-w-3xl space-y-6">
        <span className="agk-eyebrow">Legal &amp; Corporate</span>
        <h1 className="font-serif text-4xl font-bold text-navy-950">Terms of Service</h1>
        <p className="text-sm text-ink-700 leading-relaxed">
          Information presented on this platform regarding AGK residential, commercial, mixed-use,
          and private commission developments is for general informational purposes and does not
          constitute an offer or solicitation of securities.
        </p>
        <div className="space-y-4 text-sm text-ink-700 leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-navy-950">
            1. Project Specifications &amp; Availability
          </h2>
          <p>
            Project availability, floor plans, pricing schedules, and completion timelines are
            subject to official documentation provided by AGK&apos;s regional offices in London,
            Tokyo, and Lisbon.
          </p>
          <h2 className="font-serif text-xl font-bold text-navy-950">2. Intellectual Property</h2>
          <p>
            All brand marks, architectural photography, and editorial copy remain the property of
            AGK and may not be reproduced without prior written consent.
          </p>
        </div>
      </div>
    </section>
  );
}
