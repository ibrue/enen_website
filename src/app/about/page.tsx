import type { Metadata } from "next";
import BlockSection from "@/components/ui/BlockSection";
import PixelButton from "@/components/ui/PixelButton";

export const metadata: Metadata = {
  title: "About — enen design",
  description:
    "Ian Brueggeman — mechanical engineer, 2× VEX World Champion, hardware designer, and founder of enen design.",
};

const skills = [
  "Product Design",
  "Mechanical Engineering",
  "Robotics",
  "DFM / Manufacturing",
  "3D Printing",
  "CNC Machining",
  "Electronics Integration",
  "Competitive Robotics",
];

const tools = [
  "Fusion 360",
  "SolidWorks",
  "AutoCAD",
  "3D Printers (FDM/SLA)",
  "CNC Mill",
  "Laser Cutter",
  "KiCad",
  "Python",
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
            I design, build,
            <br />
            and compete.
          </h1>
          <div className="max-w-2xl space-y-4 text-white/70 text-sm md:text-base leading-relaxed">
            <p>
              I&apos;m Ian Brueggeman — a Mechanical Engineering student at South
              Dakota State University and the founder of enen design.
            </p>
            <p>
              I&apos;ve taken smart glasses from concept to mass manufacturing in
              Shenzhen, earned a patent for wearable device technology, won the
              VEX Robotics World Championship twice against 10,000+ teams, and
              built a hardware design studio generating $16K+ in revenue with a
              6-printer in-house manufacturing setup.
            </p>
            <p>
              I believe the best way to learn is by building. Good engineering
              is simple, elegant, and functional. Competition brings out the
              best in people.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {[
          {
            title: "2× World Champion",
            desc: "VEX Robotics World Championship winner, competing against 10,000+ teams globally.",
          },
          {
            title: "Patent Holder",
            desc: "Smart wearable device system with power-optimized image capture.",
          },
          {
            title: "National CAD Champion",
            desc: "Autodesk Make It Real Challenge — National Champion 2022, 2× National Finalist.",
          },
        ].map((item) => (
          <div key={item.title} className="pixel-border bg-white p-8 md:p-10">
            <h3 className="font-pixel text-[10px] mb-3">{item.title}</h3>
            <p className="text-sm text-gray-muted leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Philosophy */}
      <BlockSection variant="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="bg-black text-white pixel-border p-8 md:p-12">
            <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-4">
              Philosophy
            </p>
            <h2 className="font-pixel text-xs mb-4 leading-relaxed">
              Build first.
              <br />
              Theorize later.
            </h2>
            <p className="text-sm text-white/60 leading-relaxed">
              The fastest path to a great product is through prototypes, not
              slide decks. I believe in getting metal (or plastic) in hand as
              early as possible. Every iteration teaches something a simulation
              can&apos;t.
            </p>
          </div>
          <div className="bg-white pixel-border p-8 md:p-12">
            <p className="font-pixel text-[8px] uppercase tracking-wider text-gray-muted mb-4">
              Approach
            </p>
            <h2 className="font-pixel text-xs mb-4 leading-relaxed">
              Concept to
              <br />
              production.
            </h2>
            <p className="text-sm text-gray-muted leading-relaxed">
              enen design controls the full pipeline — CAD, prototyping,
              manufacturing, and testing. With 6 printers running in-house,
              we iterate fast and ship real products. No hand-waving. No
              vaporware.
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

      {/* Education */}
      <BlockSection variant="black">
        <div className="max-w-2xl">
          <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-6">
            Education
          </p>
          <h2 className="font-pixel text-xs md:text-sm mb-2 leading-relaxed">
            South Dakota State University
          </h2>
          <p className="text-sm text-white/60 mb-6">
            B.S. Mechanical Engineering
          </p>
          <p className="text-sm text-white/40">
            Founder, JACKS VEX U Team — Excellence Award at Worlds, 2nd in
            global skills, $50K+ raised in funding.
          </p>
        </div>
      </BlockSection>

      {/* CTA */}
      <BlockSection variant="white" className="text-center">
        <h2 className="font-pixel text-xs md:text-sm mb-4 leading-relaxed">
          Currently exploring opportunities
        </h2>
        <p className="text-sm text-gray-muted mb-8 max-w-md mx-auto">
          Interested in mechanical engineering, robotics, and product design
          roles. Let&apos;s connect.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PixelButton href="/schedule" variant="black">
            Book a Call
          </PixelButton>
          <PixelButton href="mailto:ianbrueggeman@gmail.com" variant="outline">
            Email Me
          </PixelButton>
        </div>
      </BlockSection>
    </div>
  );
}
