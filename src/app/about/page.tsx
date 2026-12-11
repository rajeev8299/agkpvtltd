import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Clock,
  Globe2,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getPublishedTestimonials, getSiteSettings, getTeamMembers } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AGK's story, vision, mission, core values, and leadership team shaping architectural prestige worldwide since 1994.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const [team, settings, testimonials] = await Promise.all([
    getTeamMembers(),
    getSiteSettings(),
    getPublishedTestimonials(),
  ]);

  const coreValues = [
    {
      icon: Award,
      title: "Uncompromising Quality",
      description:
        "Every material, finish, and structural decision is held to institutional-grade standards.",
    },
    {
      icon: ShieldCheck,
      title: "Capital Security",
      description:
        "Rigorous acquisition criteria and conservative underwriting protect investor capital.",
    },
    {
      icon: Clock,
      title: "Long-Term Vision",
      description:
        "We design and invest for legacies measured in decades, not quarters.",
    },
    {
      icon: Globe2,
      title: "Global Perspective",
      description:
        "A presence across 12 markets informs a truly international point of view.",
    },
    {
      icon: Users,
      title: "Client Partnership",
      description:
        "Every commission and investment relationship is built on trust and transparency.",
    },
    {
      icon: Layers,
      title: "Sustainable Design",
      description:
        "Environmental responsibility is embedded into every masterplan we deliver.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={`About ${settings.company_name || "AGK"}`}
        subtitle="Three decades of architectural prestige and disciplined investment stewardship."
        imageAlt="AGK architectural headquarters"
      />

      {/* Our Story */}
      <section className="py-16 sm:py-20">
        <div className="agk-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="min-w-0">
            <span className="agk-eyebrow mb-2">Who We Are</span>
            <h2 className="agk-h2 font-bold text-navy-950 mb-5">
              Building Legacies Through Design &amp; Capital
            </h2>
            <p className="agk-prose text-ink-700 leading-relaxed mb-4">
              Founded on the belief that exceptional architecture and disciplined capital stewardship
              are inseparable, AGK has spent three decades delivering landmark residential and
              commercial developments across the globe.
            </p>
            <p className="agk-prose text-ink-700 leading-relaxed mb-7">
              Our integrated model unites an in-house architectural studio with an
              institutional-grade investment arm — allowing us to originate, design, finance, and
              manage prestige real estate from concept through to enduring legacy.
            </p>
            <Button asChild variant="outlineDark">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>

          <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"
              alt="AGK architectural blueprint and studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-serif text-2xl font-bold text-white">
                Est. {settings.company_founded || "1994"}
              </h3>
              <p className="text-sm text-white/80 mt-1">
                Three decades of prestige development across {settings.stat_global_markets || "12"}{" "}
                countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-cream-100 border-y border-line">
        <div className="agk-container grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-lg border border-line bg-white p-8">
            <span className="agk-eyebrow mb-2">Our Vision</span>
            <h3 className="font-serif text-2xl font-bold text-black mb-3">
              Enduring Landmarks Across Global Skylines
            </h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              To define architectural prestige worldwide through residences, commercial towers, and
              mixed-use districts engineered to appreciate in cultural, environmental, and financial
              value across generations.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-white p-8">
            <span className="agk-eyebrow mb-2">Our Mission</span>
            <h3 className="font-serif text-2xl font-bold text-black mb-3">
              Design Integrity Backed by Institutional Discipline
            </h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              To unite thoughtful architectural craft, strict underwriting, transparent governance,
              and Net Zero 2035 environmental responsibility for homeowners, institutional tenants,
              and investment partners.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#171717] py-16 text-white">
        <div className="agk-container grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-serif text-4xl font-bold text-white">
              {settings.stat_years_experience || "30+"}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-white/70">
              Years of Excellence
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-white">
              {settings.stat_completed_developments || "120+"}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-white/70">
              Completed Developments
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-white">
              {settings.stat_global_markets || "12"}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-white/70">
              Global Markets
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-white">
              {settings.stat_aum || "$4.8B"}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-white/70">
              Assets Under Management
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-cream-100">
        <div className="agk-container">
          <div className="max-w-2xl mb-12">
            <span className="agk-eyebrow mb-2">What Drives Us</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
              Our Core Values
            </h2>
            <p className="mt-2 text-ink-500">
              The principles that guide every development, acquisition, and relationship we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="rounded-lg border border-line bg-white p-7">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cream-200 text-black">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-950 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-ink-700 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership / Team */}
      <section className="py-16 sm:py-20">
        <div className="agk-container">
          <div className="max-w-2xl mb-12">
            <span className="agk-eyebrow mb-2">Leadership</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
              Our Leadership Team
            </h2>
            <p className="mt-2 text-ink-500">
              Architects, investors, and asset managers united by a shared standard of excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="overflow-hidden rounded-lg border border-line bg-white shadow-sm"
              >
                <div className="relative aspect-[3/4] w-full bg-[#171717]">
                  {member.photoUrl && (
                    <Image
                      src={member.photoUrl}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-navy-950">{member.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-600 mt-1">
                    {member.role}
                  </p>
                  {member.bio && (
                    <p className="text-sm text-ink-700 mt-3 leading-relaxed">{member.bio}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Trust */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-cream-100 border-t border-line">
          <div className="agk-container">
            <span className="agk-eyebrow mb-2">Client Trust</span>
            <h2 className="font-serif text-3xl font-bold text-navy-950 mb-8">
              Words From Our Partners
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <div key={t.id} className="rounded-lg border border-line bg-white p-6">
                  <p className="text-sm text-ink-700 italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <p className="font-serif font-bold text-navy-950">{t.clientName}</p>
                  {t.clientRole && <p className="text-xs text-ink-500">{t.clientRole}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-black py-16 text-center text-white">
        <div className="agk-container max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Partner With AGK
          </h2>
          <p className="text-white/75 mb-7">
            Whether you are seeking a bespoke residence or a secure investment vehicle, our team is
            ready to assist.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-black border-white hover:bg-[#f1f1f1]"
            >
              <Link href="/contact">Enquire Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/investment">Bespoke Investment</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
