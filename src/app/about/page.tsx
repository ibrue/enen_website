import type { Metadata } from "next";
import BlockSection from "@/components/ui/BlockSection";
import PixelButton from "@/components/ui/PixelButton";

export const metadata: Metadata = {
  title: "About — enen design",
  description:
    "enen design is a studio built on precision, contrast, and bold creative vision.",
};

const skills = [
  "Brand Identity",
  "UI/UX Design",
  "Design Systems",
  "Editorial Design",
  "Typography",
  "Art Direction",
  "Motion Design",
  "Creative Strategy",
];

const tools = [
  "Figma",
  "After Effects",
  "Illustrator",
  "Photoshop",
  "Blender",
  "CSS/HTML",
  "Framer",
  "Webflow",
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-black text-white px-6 py-20 md:py-32 pixel-border border-l-0 border-r-0 border-t-0">
        <div className="max-w-4xl mx-auto">
          <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-6">
            About
          </p>
          <h1 className="font-pixel text-sm md:text-base lg:text-lg leading-relaxed mb-8">
            Design is how it works.
            <br />
            And how it feels.
          </h1>
          <div className="max-w-2xl space-y-4 text-white/70 text-sm md:text-base leading-relaxed">
            <p>
              enen design is a creative studio focused on crafting bold,
              precise visual experiences. Founded on the belief that great
              design lives at the intersection of constraint and ambition.
            </p>
            <p>
              Every pixel matters. Every grid line has purpose. Every choice
              — from typeface to whitespace — is intentional. We don&apos;t do
              decoration. We do communication.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <BlockSection variant="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="bg-black text-white pixel-border p-8 md:p-12">
            <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-4">
              Philosophy
            </p>
            <h2 className="font-pixel text-xs mb-4 leading-relaxed">
              Less noise.
              <br />
              More signal.
            </h2>
            <p className="text-sm text-white/60 leading-relaxed">
              Good design strips away the unnecessary to reveal what matters.
              We believe in systems over one-offs, consistency over novelty,
              and clarity over cleverness. The best work is invisible — it
              just works.
            </p>
          </div>
          <div className="bg-white pixel-border p-8 md:p-12">
            <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-4">
              Approach
            </p>
            <h2 className="font-pixel text-xs mb-4 leading-relaxed">
              Strategy first.
              <br />
              Then pixels.
            </h2>
            <p className="text-sm text-gray-muted leading-relaxed">
              Every project begins with understanding — the brand, the
              audience, the goal. Design decisions are rooted in strategy, not
              trends. We build things that last because they&apos;re built on
              solid thinking.
            </p>
          </div>
        </div>
      </BlockSection>

      {/* Skills & Tools */}
      <section className="px-6 py-16 md:py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Skills */}
          <div>
            <p className="font-pixel text-[10px] uppercase tracking-wider text-gray-muted mb-6">
              Capabilities
            </p>
            <div className="grid grid-cols-2 gap-0">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="pixel-border bg-white p-4 block-invert"
                >
                  <p className="text-sm">{skill}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <p className="font-pixel text-[10px] uppercase tracking-wider text-gray-muted mb-6">
              Tools
            </p>
            <div className="grid grid-cols-2 gap-0">
              {tools.map((tool) => (
                <div
                  key={tool}
                  className="pixel-border bg-black text-white p-4 block-invert-dark"
                >
                  <p className="text-sm">{tool}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <BlockSection variant="black" className="text-center">
        <h2 className="font-pixel text-xs md:text-sm mb-4 leading-relaxed">
          Ready to start a project?
        </h2>
        <p className="text-sm text-white/60 mb-8 max-w-md mx-auto">
          Whether you need a complete brand identity or a single landing page,
          let&apos;s talk about how to make it bold.
        </p>
        <PixelButton href="/schedule" variant="white">
          Book a Call
        </PixelButton>
      </BlockSection>
    </div>
  );
}
