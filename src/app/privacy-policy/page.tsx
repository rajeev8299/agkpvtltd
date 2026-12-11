import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "AGK privacy policy governing client inquiries and data protection.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="agk-container max-w-3xl space-y-6">
        <span className="agk-eyebrow">Legal &amp; Corporate</span>
        <h1 className="font-serif text-4xl font-bold text-navy-950">Privacy Policy</h1>
        <p className="text-sm text-ink-700 leading-relaxed">
          AGK respects your privacy and handles personal information submitted through property
          enquiries, investment interest forms, and client accounts solely for responding to your
          request and delivering advisory services.
        </p>
        <div className="space-y-4 text-sm text-ink-700 leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-navy-950">1. Information Collected</h2>
          <p>
            When you submit an enquiry or register an account, we store the contact details,
            project preferences, and messages you voluntarily provide in our secured PostgreSQL
            database.
          </p>
          <h2 className="font-serif text-xl font-bold text-navy-950">2. Security &amp; Retention</h2>
          <p>
            Passwords are encrypted using industry-standard hashing. Administrative access is
            restricted by role-based access control. We do not sell personal data to third parties.
          </p>
          <h2 className="font-serif text-xl font-bold text-navy-950">3. Contact</h2>
          <p>
            For data access or deletion requests, please email{" "}
            <a href="mailto:inquiries@agk-prestige.com" className="text-gold-600 underline">
              inquiries@agk-prestige.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
