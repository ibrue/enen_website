import projectsData from "@/data/projects.json";

export interface ProjectContent {
  type: "text";
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  type: "personal" | "client";
  client?: string;
  year: string;
  role: string;
  description: string;
  coverColor: string;
  featured: boolean;
  content: ProjectContent[];
}

export function getAllProjects(): Project[] {
  return projectsData as Project[];
}

export function getFeaturedProjects(): Project[] {
  return (projectsData as Project[]).filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return (projectsData as Project[]).find((p) => p.slug === slug);
}

export function getProjectsByType(type: "personal" | "client"): Project[] {
  return (projectsData as Project[]).filter((p) => p.type === type);
}
