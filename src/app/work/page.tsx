import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import ProjectGrid from "@/components/work/ProjectGrid";

export const metadata: Metadata = {
  title: "Work — enen design",
  description:
    "Hardware design projects: smart glasses, combat robots, cycloidal gearboxes, competitive robotics, and manufacturing.",
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-black text-white px-6 py-16 md:py-24 pixel-border border-l-0 border-r-0 border-t-0">
        <div className="max-w-7xl mx-auto">
          <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-4">
            Portfolio
          </p>
          <h1 className="font-pixel text-sm md:text-base lg:text-lg leading-relaxed">
            Selected Work
          </h1>
          <p className="text-sm md:text-base text-white/60 mt-4 max-w-xl leading-relaxed">
            Hardware design, competitive robotics, and mechanical engineering —
            from concept to manufactured product.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <ProjectGrid projects={projects} />
        </div>
      </section>
    </div>
  );
}
