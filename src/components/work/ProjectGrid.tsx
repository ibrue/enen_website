"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [filter, setFilter] = useState<"all" | "personal" | "client">("all");

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <div>
      <div className="mb-8">
        <ProjectFilter activeFilter={filter} onFilterChange={setFilter} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {filtered.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            size={i === 0 ? "large" : "normal"}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="pixel-border p-12 text-center">
          <p className="font-pixel text-[10px] text-gray-muted uppercase">
            No projects found
          </p>
        </div>
      )}
    </div>
  );
}
