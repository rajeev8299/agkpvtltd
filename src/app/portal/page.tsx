import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/auth/sign-out-button";

export const dynamic = "force-dynamic";

export default async function ClientPortalPage() {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login?callbackUrl=/portal");
  }

  if (session.user.role === "ADMIN") {
    redirect("/admin");
  }

  const enquiries = await prisma.enquiry
    .findMany({
      where: {
        OR: [{ userId: session.user.id }, { email: session.user.email || "" }],
      },
      include: { project: { select: { title: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    })
    .catch(() => []);

  return (
    <section className="py-14 sm:py-16">
      <div className="agk-container-narrow">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-line">
          <div className="min-w-0">
            <span className="agk-eyebrow mb-1">Client Portal</span>
            <h1 className="agk-h1 font-bold text-navy-950">
              Welcome, {session.user.name}
            </h1>
            <p className="text-sm text-ink-500 break-all">{session.user.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="sm">
              <Link href="/contact">Submit New Enquiry</Link>
            </Button>
            <SignOutButton />
          </div>
        </div>

        <h2 className="font-serif text-2xl font-bold text-navy-950 mb-4">Your Enquiries</h2>

        {enquiries.length > 0 ? (
          <div className="space-y-4">
            {enquiries.map((e) => (
              <div key={e.id} className="rounded-lg border border-line bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="navy">{e.status}</Badge>
                    <span className="text-xs font-semibold text-gold-600">{e.enquiryType}</span>
                  </div>
                  <span className="text-xs text-ink-500">
                    {new Date(e.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {e.project && (
                  <p className="text-sm font-semibold text-navy-950 mb-1">
                    Project:{" "}
                    <Link href={`/projects/${e.project.slug}`} className="underline">
                      {e.project.title}
                    </Link>
                  </p>
                )}
                <p className="text-sm text-ink-700">{e.message}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-line bg-cream-100 p-8 text-center">
            <p className="text-sm text-ink-700 mb-4">
              You have not submitted any inquiries under this account yet.
            </p>
            <Button asChild variant="navy">
              <Link href="/projects">Explore Developments</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
