import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/auth-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getSiteSettings } from "@/lib/data";
import { getAuthSession } from "@/lib/auth";
import { getSiteUrl } from "@/lib/utils";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const title =
    settings.seo_default_title || "AGK | Architectural Prestige & Investment Security";
  const description =
    settings.seo_default_description ||
    "AGK — Visionary living spaces and bespoke investment security.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${settings.company_name || "AGK"}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: settings.company_name || "AGK",
      title,
      description,
      url: siteUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: siteUrl,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, session] = await Promise.all([
    getSiteSettings(),
    getAuthSession().catch(() => null),
  ]);

  const userRole = session?.user?.role ?? null;
  const siteUrl = getSiteUrl();

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: settings.company_name || "AGK",
    description: settings.seo_default_description,
    url: siteUrl,
    email: settings.contact_email || "inquiries@agk-prestige.com",
    telephone: settings.contact_phone || "+44 20 7946 0958",
    foundingDate: settings.company_founded || "1994",
    areaServed: ["London", "Tokyo", "Lisbon"],
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-white text-ink-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <AuthProvider session={session}>
          <SiteHeader
            whatsappNumber={settings.whatsapp_number}
            companyName={settings.company_name || "AGK"}
            userRole={userRole}
          />
          <main className="flex-1 w-full min-w-0">{children}</main>
          <SiteFooter settings={settings} />
        </AuthProvider>
      </body>
    </html>
  );
}
