import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import PixelButton from "@/components/ui/PixelButton";

export default function FeaturedWork() {
  const projects = getFeaturedProjects().slice(0, 4);

  return (
    <section className="bg-white px-6 py-16 md:py-24 pixel-border border-l-0 border-r-0">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-2">
              Selected Work
            </p>
            <h2 className="font-pixel text-sm md:text-base">
              Featured Projects
            </h2>
          </div>
          <PixelButton href="/work" variant="outline" className="hidden sm:inline-block">
            View All
          </PixelButton>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`group pixel-border block-invert p-8 md:p-10 flex flex-col justify-between
                ${i === 0 ? "md:row-span-2 md:min-h-[400px]" : "min-h-[200px]"}
              `}
              style={{
                backgroundColor: i % 2 === 0 ? "#000" : "#fff",
                color: i % 2 === 0 ? "#fff" : "#000",
              }}
            >
              <div>
                <p
                  className="font-pixel text-[8px] uppercase tracking-wider mb-4 opacity-60"
                >
                  {project.category} — {project.type}
                </p>
                <h3 className="font-pixel text-xs md:text-sm mb-3 leading-relaxed">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-70 max-w-md">
                  {project.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <span className="font-pixel text-[8px] uppercase tracking-wider group-hover:text-accent transition-colors">
                  View Project →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="sm:hidden mt-8 text-center">
          <PixelButton href="/work" variant="black">
            View All Work
          </PixelButton>
        </div>
      </div>
    </section>
  );
}
