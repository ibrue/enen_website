import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/notion";
import NotionRenderer from "@/components/blog/NotionRenderer";
import PixelButton from "@/components/ui/PixelButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getBlogPostBySlug(slug);
  if (!result) return { title: "Post Not Found — enen design" };

  return {
    title: `${result.post.title} — enen design`,
    description: result.post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const result = await getBlogPostBySlug(slug);
  if (!result) notFound();

  const { post, blocks } = result;
  const allPosts = await getBlogPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const nextPost =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-black text-white px-6 py-16 md:py-24 pixel-border border-l-0 border-r-0 border-t-0">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="font-pixel text-[8px] text-gray-muted uppercase tracking-wider hover:text-accent transition-colors mb-6 inline-block"
          >
            ← Back to Blog
          </Link>
          <p className="text-xs text-white/40 mb-4">
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="font-pixel text-xs md:text-sm lg:text-base leading-relaxed">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-sm md:text-base text-white/60 mt-4 leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <article className="px-6 py-12 md:py-20">
        <div className="max-w-3xl mx-auto">
          <NotionRenderer blocks={blocks} />
        </div>
      </article>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex items-center gap-1">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-black opacity-10 flex-shrink-0" />
          ))}
        </div>
      </div>

      {/* Next post / Back */}
      <section className="px-6 py-12">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row justify-between items-start gap-6">
          <PixelButton href="/blog" variant="outline">
            ← All Posts
          </PixelButton>
          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group text-right"
            >
              <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-1">
                Next Post →
              </p>
              <p className="font-pixel text-[10px] group-hover:text-accent transition-colors">
                {nextPost.title}
              </p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
