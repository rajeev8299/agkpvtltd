import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28 bg-black text-white overflow-hidden">
      <Image
        src={imageUrl}
        alt={imageAlt || title}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="agk-container-narrow relative z-10 text-center">
        <span className="agk-eyebrow mb-3 text-white/70">{eyebrow}</span>
        <h1 className="agk-h1 font-bold text-white mb-4">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/80">{subtitle}</p>
      </div>
    </section>
  );
}
