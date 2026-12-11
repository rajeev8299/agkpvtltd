import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { VERIFIED_OFFICES } from "@/lib/baseline-data";
import { getProjects, getSiteSettings } from "@/lib/data";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { OfficeMap } from "@/components/maps/office-map";
import { PageHero } from "@/components/layout/page-hero";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AGK's offices in London, Tokyo, and Lisbon for residential, commercial, investment, or private commission inquiries.",
};

export const revalidate = 60;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string; office?: string; subject?: string; channel?: string }>;
}) {
  const params = await searchParams;
  const [projectsRes, settings] = await Promise.all([
    getProjects({ pageSize: 50 }),
    getSiteSettings(),
  ]);

  const matchedProject = params.project
    ? projectsRes.items.find((p) => p.slug === params.project)
    : undefined;

  const isInvestmentSubject = params.subject?.toLowerCase() === "investment";
  const defaultSubject = isInvestmentSubject
    ? "Investment Opportunities"
    : matchedProject
    ? "Property Viewing & Brochure"
    : "General Inquiry";
  const highlightWhatsapp = params.channel === "whatsapp";

  const email = settings.contact_email || "inquiries@agk-prestige.com";
  const phone = settings.contact_phone || "+44 20 7946 0958";
  const whatsappMessage = matchedProject
    ? `Hello AGK Advisory Team, I would like to enquire about ${matchedProject.title}.`
    : "Hello AGK Advisory Team, I would like to schedule a consultation.";

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact AGK"
        subtitle="Whether it's a residential acquisition, commercial leasing, or institutional investment inquiry, our advisory team is ready to assist."
        imageAlt="Contact AGK"
      />

      <section className="py-16 sm:py-20">
        <div className="agk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-6">
              <div>
                <span className="agk-eyebrow mb-2">Reach Out</span>
                <h2 className="font-serif text-3xl font-bold text-navy-950 mb-3">
                  We&apos;d Love to Hear From You
                </h2>
                <p className="text-sm text-ink-700 leading-relaxed">
                  Complete the enquiry form and a dedicated member of our advisory team will
                  respond within one business day.
                </p>
              </div>

              <div className="space-y-4">
                {VERIFIED_OFFICES.map((office) => (
                  <div
                    key={office.id}
                    className="flex items-start gap-4 rounded-lg border border-line bg-cream-100 p-4"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-black border border-line">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold text-black">
                        {office.name}
                      </h3>
                      <p className="text-sm text-ink-700">{office.address}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4 rounded-lg border border-line bg-white p-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream-100 text-black border border-line">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-bold text-black">Email</h3>
                    <a
                      href={`mailto:${email}`}
                      className="text-sm text-ink-700 hover:text-black hover:underline break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-line bg-white p-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream-100 text-black border border-line">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-black">Phone</h3>
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="text-sm text-ink-700 hover:text-black hover:underline"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Direct Box */}
              <div
                id="whatsapp"
                className={
                  highlightWhatsapp
                    ? "scroll-mt-24 rounded-lg border-2 border-black bg-cream-100 p-5"
                    : "scroll-mt-24 rounded-lg border border-line bg-cream-100 p-5"
                }
              >
                <div className="flex items-center gap-2 font-serif text-lg font-bold text-black mb-1">
                  <MessageCircle className="h-5 w-5 text-black" />
                  WhatsApp Concierge
                </div>
                {settings.whatsapp_number ? (
                  <>
                    <p className="text-xs text-ink-700 mb-3">
                      Connect directly with our property advisory desk on WhatsApp.
                    </p>
                    <WhatsAppButton
                      phoneNumber={settings.whatsapp_number}
                      message={whatsappMessage}
                      label="Chat on WhatsApp"
                    />
                  </>
                ) : (
                  <p className="text-xs text-ink-700">
                    WhatsApp business number is pending admin configuration in Site Settings.
                    Please submit the form or email{" "}
                    <a href={`mailto:${email}`} className="underline font-semibold text-black">
                      {email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <EnquiryForm
                title="Send an Enquiry"
                subtitle="All submissions are saved securely and routed to our advisory desk."
                defaultType={
                  isInvestmentSubject ? "INVESTMENT" : matchedProject ? "PROJECT" : "GENERAL"
                }
                defaultSubject={defaultSubject}
                defaultProjectId={matchedProject?.id}
                projects={projectsRes.items.map((p) => ({
                  id: p.id,
                  title: p.title,
                  slug: p.slug,
                }))}
                sourcePage="/contact"
              />
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4">
              Global Office Locations
            </h2>
            <OfficeMap initialOfficeId={params.office} />
          </div>
        </div>
      </section>
    </>
  );
}
