import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import BlockSection from "@/components/ui/BlockSection";
import PixelButton from "@/components/ui/PixelButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found — enen design" };

  return {
    title: `${project.title} — enen design`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="px-6 py-20 md:py-32 pixel-border border-l-0 border-r-0 border-t-0"
        style={{
          backgroundColor: project.coverColor,
          color:
            project.coverColor === "#F5F5F5" ? "#000000" : "#FFFFFF",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <p className="font-pixel text-[8px] uppercase tracking-wider opacity-60 mb-6">
            {project.category} — {project.type === "client" ? project.client : "Personal Project"}
          </p>
          <h1 className="font-pixel text-sm md:text-base lg:text-lg leading-relaxed mb-6">
            {project.title}
          </h1>
          <p className="text-sm md:text-base opacity-70 max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </div>
      </section>

      {/* Metadata bar */}
      <section className="bg-white pixel-border border-l-0 border-r-0">
        <div className="max-w-4xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Role", value: project.role },
            { label: "Year", value: project.year },
            { label: "Category", value: project.category },
            { label: "Type", value: project.type === "client" ? `Client — ${project.client}` : "Personal" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-1">
                {item.label}
              </p>
              <p className="text-sm">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-12 md:py-20">
        <div className="max-w-3xl mx-auto space-y-6">
          {project.content.map((block, i) => (
            <p key={i} className="text-base md:text-lg leading-relaxed">
              {block.value}
            </p>
          ))}
        </div>
      </section>

      {/* CTA */}
      <BlockSection variant="accent" className="text-center">
        <p className="font-pixel text-[10px] uppercase tracking-wider mb-4 text-white/70">
          Like what you see?
        </p>
        <h2 className="font-pixel text-xs md:text-sm text-white mb-6">
          Let&apos;s create something bold together
        </h2>
        <PixelButton href="/schedule" variant="white">
          Schedule a Call
        </PixelButton>
      </BlockSection>

      {/* Prev / Next */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {prevProject ? (
          <Link
            href={`/work/${prevProject.slug}`}
            className="bg-white pixel-border p-8 block-invert group"
          >
            <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-2">
              ← Previous
            </p>
            <p className="font-pixel text-[10px] group-hover:text-accent transition-colors">
              {prevProject.title}
            </p>
          </Link>
        ) : (
          <div className="bg-gray-light pixel-border p-8" />
        )}
        {nextProject ? (
          <Link
            href={`/work/${nextProject.slug}`}
            className="bg-black text-white pixel-border p-8 block-invert-dark group text-right"
          >
            <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-2">
              Next →
            </p>
            <p className="font-pixel text-[10px] group-hover:text-accent transition-colors">
              {nextProject.title}
            </p>
          </Link>
        ) : (
          <div className="bg-gray-dark pixel-border p-8" />
        )}
      </section>
    </div>
  );
}
