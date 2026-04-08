import Link from "next/link";
import type { BlogPost } from "@/lib/notion";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-white pixel-border p-6 md:p-8 block-invert flex flex-col justify-between min-h-[220px]"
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
  );
}
