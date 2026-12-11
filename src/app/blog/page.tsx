import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getPublishedBlogs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Insights & News",
  description:
    "Real estate market insights, architectural design essays, and sustainability updates from AGK.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPublishedBlogs(24);

  return (
    <>
      <section className="relative py-16 sm:py-24 bg-black text-white">
        <div className="agk-container-narrow text-center">
          <span className="agk-eyebrow mb-3 text-white/70">Dispatches &amp; Research</span>
          <h1 className="agk-h1 font-bold text-white mb-4">
            Insights &amp; News
          </h1>
          <p className="text-base sm:text-lg text-white/80">
            Perspectives on global property markets, sustainable engineering, and architectural
            craft.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="agk-container">
          {posts.length > 0 ? (
            <div className="agk-auto-grid">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-lg border border-line bg-white flex flex-col hover:shadow-lg transition-shadow"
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
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gold-600 mb-2">
                      <span>{post.category.name}</span>
                      {post.publishedAt && (
                        <span className="text-ink-500 font-medium">
                          {new Date(post.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-xl font-bold text-navy-950 mb-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-gold-600">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-ink-700 line-clamp-3 mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-900 hover:text-gold-600"
                    >
                      Read More <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-lg border border-dashed border-line bg-cream-100 p-10 text-center">
              <BookOpen className="h-8 w-8 text-black mx-auto mb-3" />
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-2">
                No Articles Published Yet
              </h2>
              <p className="text-sm text-ink-700 mb-5">
                Official announcements, market analyses, and construction milestones can be authored
                and published directly by administrators in the AGK Admin Dashboard.
              </p>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
              >
                Manage Articles in Admin Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
