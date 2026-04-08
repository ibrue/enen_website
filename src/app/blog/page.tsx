import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/notion";
import BlogCard from "@/components/blog/BlogCard";

export const metadata: Metadata = {
  title: "Blog — enen design",
  description:
    "Thoughts on design, process, and the craft of creating bold visual experiences.",
};

export const revalidate = 3600; // Revalidate every hour

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-black text-white px-6 py-16 md:py-24 pixel-border border-l-0 border-r-0 border-t-0">
        <div className="max-w-7xl mx-auto">
          <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-4">
            Journal
          </p>
          <h1 className="font-pixel text-sm md:text-base lg:text-lg leading-relaxed">
            Blog
          </h1>
          <p className="text-sm md:text-base text-white/60 mt-4 max-w-xl leading-relaxed">
            Writing about design, projects, and the process of making things
            that matter.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="pixel-border p-16 text-center">
              <p className="font-pixel text-[10px] text-gray-muted uppercase mb-4">
                Coming Soon
              </p>
              <p className="text-sm text-gray-muted">
                Blog posts will appear here once Notion is connected.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
