import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { VERIFIED_OFFICES } from "@/lib/baseline-data";
import { buildWhatsAppUrl } from "@/lib/utils";

interface SiteFooterProps {
  settings: Record<string, string>;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const companyName = settings.company_name || "AGK";
  const tagline =
    settings.company_tagline || "Architectural Prestige & Investment Security";
  const email = settings.contact_email || "inquiries@agk-prestige.com";
  const phone = settings.contact_phone || "+44 20 7946 0958";
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    "Hello AGK Advisory Team, I would like to connect regarding your properties."
  );

  return (
    <footer className="bg-black text-white pt-16 border-t border-white/15">
      <div className="agk-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-white/15">
          <div className="min-w-0">
            <Link
              href="/"
              className="font-sans text-2xl font-bold tracking-[0.16em] text-white uppercase inline-block mb-4"
            >
              {companyName}
            </Link>
            <p className="text-sm text-[#a3a3a3] leading-relaxed max-w-xs mb-5">
              {tagline}. Shaping skylines and securing legacies globally since{" "}
              {settings.company_founded || "1994"}.
            </p>
            <div className="space-y-2.5 text-xs text-[#d4d4d4]">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="h-3.5 w-3.5 text-white/70 shrink-0" />
                {email}
              </a>
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-white/70 shrink-0" />
                {phone}
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#d4d4d4] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-white/70 shrink-0" />
                  WhatsApp Advisory Desk
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Developments
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d4d4d4]">
              <li>
                <Link href="/projects/ongoing" className="hover:text-white transition-colors">
                  Ongoing Projects
                </Link>
              </li>
              <li>
                <Link href="/projects/upcoming" className="hover:text-white transition-colors">
                  Upcoming Projects
                </Link>
              </li>
              <li>
                <Link href="/projects/completed" className="hover:text-white transition-colors">
                  Completed Projects
                </Link>
              </li>
              <li>
                <Link href="/projects/residential" className="hover:text-white transition-colors">
                  Residential Properties
                </Link>
              </li>
              <li>
                <Link href="/projects/commercial" className="hover:text-white transition-colors">
                  Commercial Properties
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Global Offices
            </h4>
            <ul className="space-y-3 text-sm">
              {VERIFIED_OFFICES.map((office) => (
                <li key={office.id}>
                  <Link
                    href={`/contact?office=${office.id}`}
                    className="group block hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-1.5 font-medium text-white group-hover:underline">
                      <MapPin className="h-3.5 w-3.5 text-white/70 shrink-0" />
                      {office.name}
                    </span>
                    <span className="block pl-5 text-xs text-[#a3a3a3]">{office.address}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Corporate &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d4d4d4]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About AGK
                </Link>
              </li>
              <li>
                <Link href="/investment" className="hover:text-white transition-colors">
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="hover:text-white transition-colors">
                  Sustainability Framework
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Insights &amp; News
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Client &amp; Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="agk-safe-bottom pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-[#a3a3a3]">
          <p>
            © {new Date().getFullYear()} {companyName}. {tagline}.
          </p>
          <p>London · Tokyo · Lisbon</p>
        </div>
      </div>
    </footer>
  );
}
