import Link from "next/link";
import { getBlogPosts } from "@/lib/notion";
import PixelButton from "@/components/ui/PixelButton";

export default async function BlogTeaser() {
  const posts = await getBlogPosts();
  const recentPosts = posts.slice(0, 3);

  return (
    <section className="bg-gray-light px-6 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-2">
              From the Blog
            </p>
            <h2 className="font-pixel text-sm md:text-base">
              Latest Thinking
            </h2>
          </div>
          <PixelButton href="/blog" variant="outline" className="hidden sm:inline-block">
            All Posts
          </PixelButton>
        </div>

        {/* Post grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white pixel-border p-6 md:p-8 block-invert flex flex-col justify-between min-h-[200px]"
            >
              <div>
                <p className="text-xs text-gray-muted mb-3">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h3 className="font-pixel text-[10px] md:text-xs mb-3 leading-relaxed">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-muted">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-4">
                <span className="font-pixel text-[8px] uppercase tracking-wider group-hover:text-accent transition-colors">
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="sm:hidden mt-8 text-center">
          <PixelButton href="/blog" variant="black">
            All Posts
          </PixelButton>
        </div>
      </div>
    </section>
  );
}
