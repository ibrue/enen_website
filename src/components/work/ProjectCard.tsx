import Link from "next/link";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  size?: "large" | "normal";
}

export default function ProjectCard({
  project,
  size = "normal",
}: ProjectCardProps) {
  const isBlack = project.coverColor === "#000000" || project.coverColor === "#1A1A1A";

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group pixel-border p-6 md:p-8 flex flex-col justify-between transition-colors duration-100
        ${size === "large" ? "min-h-[300px] md:min-h-[400px]" : "min-h-[200px] md:min-h-[250px]"}
        ${isBlack ? "bg-black text-white block-invert-dark" : "bg-white text-black block-invert"}
      `}
    >
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-pixel text-[8px] uppercase tracking-wider opacity-60">
            {project.category}
          </span>
          <span className="w-1 h-1 bg-current opacity-40" />
          <span className="font-pixel text-[8px] uppercase tracking-wider opacity-60">
            {project.type}
          </span>
        </div>
        <h3
          className={`font-pixel mb-3 leading-relaxed ${
            size === "large" ? "text-xs md:text-sm" : "text-[10px] md:text-xs"
          }`}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed opacity-70 max-w-md">
          {project.description}
        </p>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <span className="font-pixel text-[8px] uppercase tracking-wider group-hover:text-accent transition-colors">
          View Project →
        </span>
        <span className="text-xs opacity-40">{project.year}</span>
      </div>
    </Link>
  );
}
