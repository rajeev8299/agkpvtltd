import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bespoke Investment Solutions",
  description:
    "Institutional-grade bespoke investment solutions from AGK — capital preservation, off-market acquisitions, and comprehensive asset management.",
};

export default async function InvestmentPage() {
  const settings = await getSiteSettings();

  const processSteps = [
    {
      step: "1",
      title: "Register Interest",
      description: "Submit your inquiry and investment criteria to our investor relations team.",
    },
    {
      step: "2",
      title: "Due Diligence",
      description: "Receive a tailored prospectus and complete our qualification process.",
    },
    {
      step: "3",
      title: "Allocation",
      description:
        "Capital is deployed into a curated off-market opportunity matched to your horizon.",
    },
    {
      step: "4",
      title: "Ongoing Management",
      description:
        "Our asset management team oversees the investment with quarterly reporting.",
    },
    {
      step: "5",
      title: "Value Realization",
      description:
        "Distributions and exit strategies are executed in line with the agreed horizon.",
    },
    {
      step: "6",
      title: "Reinvestment",
      description: "Preferred access to future opportunities for existing investment partners.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Institutional Grade"
        title="Bespoke Investment Solutions"
        subtitle="Secure, high-yield opportunities in prime global real estate for discerning investors."
        imageAlt="AGK Institutional Investment"
      />

      <section className="py-16 sm:py-20">
        <div className="agk-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="agk-eyebrow mb-2">Our Approach</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950 mb-5">
              Capital Preservation, Visionary Growth
            </h2>
            <p className="text-ink-700 leading-relaxed mb-4">
              AGK&apos;s investment arm identifies, acquires, and manages prime real estate assets
              across {settings.stat_global_markets || "12"} global markets. Every opportunity is
              subject to rigorous underwriting designed first to preserve capital, then to compound
              value over the long term.
            </p>
            <p className="text-ink-700 leading-relaxed">
              From off-market residential portfolios to institutional commercial towers, our team
              structures each vehicle to align with the risk tolerance and horizon of the investors
              we serve.
            </p>
          </div>

          <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1523192193543-6e7296d960e4?auto=format&fit=crop&w=1000&q=80"
              alt="Global real estate asset management"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-serif text-4xl font-bold text-white">
                {settings.stat_aum || "$4.8B"}
              </h3>
              <p className="text-sm text-white/85 mt-1">
                Assets currently under management across residential and commercial portfolios.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-16 sm:py-20 text-white">
        <div className="agk-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="agk-eyebrow mb-2 text-white/70">Why AGK</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Institutional Standards, Private Access
            </h2>
            <p className="text-white/75 leading-relaxed mb-6">
              We offer exclusive opportunities for discerning investors seeking secure, high-yield
              assets in prime global locations. Our stringent acquisition criteria and visionary
              development approach ensure enduring value creation.
            </p>
            <ul className="space-y-3 text-sm text-white/90">
              {[
                "Capital Preservation Focus",
                "Off-Market Acquisitions",
                "Comprehensive Asset Management",
                "Transparent Quarterly Reporting",
                "Dedicated Investor Relations Team",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/15 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-ink-900">
            <EnquiryForm
              title="Register Interest"
              subtitle="Submit your indicative investment mandate."
              defaultType="INVESTMENT"
              showInvestmentFields
              showProjectSelect={false}
              sourcePage="/investment"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-cream-100">
        <div className="agk-container">
          <div className="max-w-2xl mb-12">
            <span className="agk-eyebrow mb-2">Process</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
              How an Allocation Works
            </h2>
            <p className="mt-2 text-ink-500">
              A disciplined, transparent process from initial inquiry to ongoing asset management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((s) => (
              <div key={s.step} className="rounded-lg border border-line bg-white p-7">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black font-serif text-lg font-bold text-white">
                  {s.step}
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-950 mb-2">{s.title}</h3>
                <p className="text-sm text-ink-700 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-16 text-center text-white">
        <div className="agk-container max-w-2xl">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Request the Full Prospectus
          </h2>
          <p className="text-white/75 mb-7">
            Speak with our investor relations team to explore current opportunities aligned to your
            objectives.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-black border-white hover:bg-[#f1f1f1]"
          >
            <Link href="/contact?subject=Investment">Request Prospectus</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
