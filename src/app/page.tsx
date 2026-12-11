import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check, MapPin, Quote, ShieldCheck } from "lucide-react";
import {
  getCategories,
  getLocations,
  getProjects,
  getPublishedBlogs,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/data";
import { HeroSearchBar } from "@/components/home/hero-search-bar";
import { HomepageProjectsTabs } from "@/components/home/homepage-projects-tabs";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export const revalidate = 60;

export default async function HomePage() {
  const [
    featuredRes,
    ongoingRes,
    upcomingRes,
    completedRes,
    categories,
    locations,
    testimonials,
    blogs,
    settings,
  ] = await Promise.all([
    getProjects({ featured: true, pageSize: 3 }),
    getProjects({ status: "ONGOING", pageSize: 3 }),
    getProjects({ status: "UPCOMING", pageSize: 3 }),
    getProjects({ status: "COMPLETED", pageSize: 3 }),
    getCategories(),
    getLocations(),
    getPublishedTestimonials(),
    getPublishedBlogs(3),
    getSiteSettings(),
  ]);

  const pillars = [
    {
      icon: Award,
      title: "Quality Construction",
      description: "Institutional-grade materials and enduring architectural craft.",
    },
    {
      icon: ShieldCheck,
      title: "Capital Security",
      description: "Disciplined underwriting and transparent asset governance.",
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Landmark addresses across 12 global property markets.",
    },
  ];

  return (
    <>
      {/* 1. Minimal Hero */}
      <section className="relative agk-hero-section flex items-center justify-center overflow-hidden bg-black text-white">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="AGK luxury architectural development"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />

        <div className="agk-container-narrow relative z-10 py-16 sm:py-24 lg:py-28 text-center">
          <span className="agk-eyebrow mb-4 text-white/70">Defining Architectural Prestige</span>
          <h1 className="agk-display font-bold text-white mb-5">
            Visionary Living Spaces &amp; Investment Security
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed mb-9">
            Landmark residential and commercial developments across 12 global markets since{" "}
            {settings.company_founded || "1994"}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-black border-white hover:bg-[#f1f1f1]"
            >
              <Link href="/projects">Explore Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/investment">Bespoke Investment</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Property Search */}
      <section className="agk-container pb-8">
        <HeroSearchBar locations={locations} categories={categories} />
      </section>

      {/* 3. Signature Developments (Tabbed Showcase) */}
      <section className="py-16 sm:py-24">
        <div className="agk-container">
          <HomepageProjectsTabs
            featured={featuredRes.items}
            ongoing={ongoingRes.items}
            upcoming={upcomingRes.items}
            completed={completedRes.items}
          />
        </div>
      </section>

      {/* 4. About & Key Metrics */}
      <section className="py-16 sm:py-24 bg-cream-100 border-y border-line">
        <div className="agk-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <span className="agk-eyebrow mb-2">About AGK</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950 mb-4">
                Design Integrity. Disciplined Capital.
              </h2>
              <p className="agk-prose text-ink-700 leading-relaxed mb-7">
                AGK unites an in-house architectural studio with institutional asset management across
                London, Tokyo, and Lisbon.
              </p>
              <Button asChild variant="navy">
                <Link href="/about">Our Story</Link>
              </Button>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden rounded-lg shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"
                  alt="AGK architectural studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/75">
                    Est. {settings.company_founded || "1994"}
                  </span>
                  <p className="font-serif text-xl font-bold mt-1">
                    Three Decades of Excellence
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-line text-center">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
                {settings.stat_completed_developments || "120+"}
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-widest text-ink-500">
                Projects Delivered
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
                {settings.stat_years_experience || "30+"}
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-widest text-ink-500">
                Years Experience
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
                {settings.stat_global_markets || "12"}
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-widest text-ink-500">
                Global Markets
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
                {settings.stat_aum || "$4.8B"}
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-widest text-ink-500">
                Assets Managed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose AGK */}
      <section className="py-16 sm:py-24">
        <div className="agk-container">
          <div className="max-w-xl mb-12">
            <span className="agk-eyebrow mb-2">The AGK Standard</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
              Built for Enduring Value
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-line bg-white p-7 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cream-200 text-black">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-700 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bespoke Investment & Register Interest */}
      <section className="bg-black py-16 sm:py-24 text-white">
        <div className="agk-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="agk-eyebrow mb-2 text-white/70">Institutional Grade</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Bespoke Investment Solutions
            </h2>
            <p className="text-white/75 leading-relaxed mb-7 max-w-md">
              Exclusive off-market acquisitions and asset stewardship engineered for long-term
              capital preservation.
            </p>
            <ul className="space-y-3 mb-8 text-sm text-white/90">
              {[
                "Capital Preservation Focus",
                "Off-Market Acquisitions",
                "Comprehensive Asset Management",
              ].map((bullet) => (
                <li key={bullet} className="flex items-center gap-3">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/15 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <Button asChild variant="outline">
              <Link href="/investment">Request Prospectus</Link>
            </Button>
          </div>

          <div className="text-ink-900">
            <EnquiryForm
              title="Register Interest"
              subtitle="Connect with our investor relations desk."
              defaultType="INVESTMENT"
              showInvestmentFields
              showProjectSelect={false}
              sourcePage="/"
            />
          </div>
        </div>
      </section>

      {/* 7. Published Testimonials (only shown when verified entries exist) */}
      {testimonials.length > 0 && (
        <section className="py-16 sm:py-20 border-b border-line">
          <div className="agk-container">
            <span className="agk-eyebrow mb-2">Client Trust</span>
            <h2 className="font-serif text-3xl font-bold text-navy-950 mb-10">
              Partner Perspectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col justify-between rounded-lg border border-line bg-cream-100 p-7"
                >
                  <div>
                    <Quote className="h-5 w-5 text-black mb-3" />
                    <p className="text-sm text-ink-700 leading-relaxed italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-5 pt-4 border-t border-line">
                    <p className="font-serif text-base font-bold text-navy-950">{t.clientName}</p>
                    {(t.clientRole || t.companyOrLocation) && (
                      <p className="text-xs text-ink-500">
                        {[t.clientRole, t.companyOrLocation].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Published Insights (only shown when published articles exist) */}
      {blogs.length > 0 && (
        <section className="py-16 sm:py-20 bg-cream-100 border-b border-line">
          <div className="agk-container">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <span className="agk-eyebrow mb-2">Insights</span>
                <h2 className="font-serif text-3xl font-bold text-navy-950">Latest Dispatches</h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
              >
                All Insights <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {blogs.map((post) => (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-lg border border-line bg-white flex flex-col"
                >
                  {post.coverImageUrl && (
                    <div className="relative aspect-[16/10] w-full bg-[#171717]">
                      <Image
                        src={post.coverImageUrl}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600 mb-2">
                      {post.category.name}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-navy-950 mb-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-gold-600">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-ink-700 line-clamp-2 mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold uppercase tracking-wider text-navy-900 hover:text-gold-600"
                    >
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Concise Private Advisory CTA */}
      <section className="bg-[#171717] py-16 sm:py-20 text-center text-white">
        <div className="agk-container max-w-2xl">
          <span className="agk-eyebrow mb-2 text-white/70">Private Advisory</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Begin a Conversation
          </h2>
          <p className="text-white/75 mb-8">
            Connect with our teams in London, Tokyo, or Lisbon for residential, commercial, or
            investment enquiries.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-black border-white hover:bg-[#f1f1f1]"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
            <WhatsAppButton
              phoneNumber={settings.whatsapp_number}
              message="Hello AGK Advisory Team, I would like to connect regarding your properties."
              label="WhatsApp Enquiry"
              variant="light"
              className="h-12 px-7 text-sm"
            />
          </div>
        </div>
      </section>
    </>
  );
}
