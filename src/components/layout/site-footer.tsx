import { SmoothLink } from "@/components/navigation/smooth-link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-white/15">
          <div className="min-w-0">
            <SmoothLink
              href="/"
              className="font-sans text-2xl font-bold tracking-[0.16em] text-white uppercase inline-block mb-4"
            >
              {companyName}
            </SmoothLink>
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
                <SmoothLink href="/projects/ongoing" className="hover:text-white transition-colors">
                  Ongoing Projects
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/projects/upcoming" className="hover:text-white transition-colors">
                  Upcoming Projects
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/projects/completed" className="hover:text-white transition-colors">
                  Completed Projects
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/projects/residential" className="hover:text-white transition-colors">
                  Residential Properties
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/projects/commercial" className="hover:text-white transition-colors">
                  Commercial Properties
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio Gallery
                </SmoothLink>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Corporate &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d4d4d4]">
              <li>
                <SmoothLink href="/" className="hover:text-white transition-colors">
                  Home
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/about" className="hover:text-white transition-colors">
                  About AGK
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/investment" className="hover:text-white transition-colors">
                  Investor Relations
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/market-growth" className="hover:text-white transition-colors">
                  Varanasi Market Growth
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/sustainability" className="hover:text-white transition-colors">
                  Sustainability Framework
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/blog" className="hover:text-white transition-colors">
                  Insights &amp; News
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Service
                </SmoothLink>
              </li>
              <li>
                <SmoothLink href="/login" className="hover:text-white transition-colors">
                  Client &amp; Admin Portal
                </SmoothLink>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white mb-4">
              Address
            </h4>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                "Maa Lakshmi Nagar, Gokul Nagar, DLW Colony, Bhullanpur, Varanasi, Bhikharipur Kala, Uttar Pradesh 221004"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2 text-sm text-[#d4d4d4] hover:text-white transition-colors"
            >
              <MapPin className="h-4 w-4 text-white/70 shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed group-hover:underline">
                Maa Lakshmi Nagar, Gokul Nagar,
                <br />
                DLW Colony, Bhullanpur, Varanasi,
                <br />
                Bhikharipur Kala, Uttar Pradesh 221004
              </address>
            </a>
          </div>
        </div>

        <div className="agk-safe-bottom pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-[#a3a3a3]">
          <p>
            © {new Date().getFullYear()} {companyName}. {tagline}.
          </p>
          <p>Varanasi, Uttar Pradesh 221004</p>
        </div>
      </div>
    </footer>
  );
}
