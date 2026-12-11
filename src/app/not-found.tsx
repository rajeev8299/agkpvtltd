import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <div className="agk-container max-w-lg">
        <span className="agk-eyebrow mb-3">404</span>
        <h1 className="font-serif text-4xl font-bold text-navy-950 mb-4">Page Not Found</h1>
        <p className="text-sm text-ink-700 mb-8">
          The development or page you are looking for may have moved or is no longer listed.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="navy">
            <Link href="/">Return Home</Link>
          </Button>
          <Button asChild variant="outlineDark">
            <Link href="/projects">Browse Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
