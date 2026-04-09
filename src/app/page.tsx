import Hero from "@/components/home/Hero";
import FeaturedWork from "@/components/home/FeaturedWork";
import BlockSection from "@/components/ui/BlockSection";
import PixelButton from "@/components/ui/PixelButton";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />

      {/* About Teaser */}
      <BlockSection variant="black">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-6">
            About
          </p>
          <h2 className="font-pixel text-xs md:text-sm mb-6 leading-relaxed">
            Hardware design from
            <br />
            concept to production
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-white/70 mb-8">
            enen design is the studio of Ian Brueggeman — mechanical engineer,
            2× VEX World Champion, and builder of things that move, fight, and
            ship. From smart glasses manufactured in Shenzhen to combat robots
            machined in-house.
          </p>
          <PixelButton href="/about" variant="white">
            Learn More
          </PixelButton>
        </div>
      </BlockSection>

      {/* Stats / Highlights */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {[
          { number: "2×", label: "World Champion" },
          { number: "1", label: "Patent Earned" },
          { number: "$16K+", label: "Revenue 2025" },
          { number: "30%+", label: "Part Count Reduced" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="pixel-border bg-white p-6 md:p-8 text-center block-invert"
          >
            <p className="font-pixel text-sm md:text-lg mb-2">{stat.number}</p>
            <p className="text-xs text-gray-muted uppercase tracking-wider">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* CTA Block */}
      <section className="bg-white px-6 py-20 md:py-32 pixel-border border-l-0 border-r-0 border-b-0">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="bg-black text-white pixel-border p-10 md:p-16 flex flex-col justify-center">
              <h2 className="font-pixel text-xs md:text-sm mb-4 leading-relaxed">
                Have a project
                <br />
                in mind?
              </h2>
              <p className="text-sm text-white/60 mb-8 leading-relaxed">
                Whether it&apos;s a product that needs manufacturing, a robot
                that needs building, or a mechanism that needs inventing —
                let&apos;s talk.
              </p>
              <div>
                <PixelButton href="/schedule" variant="white">
                  Schedule a Call
                </PixelButton>
              </div>
            </div>
            <div className="bg-accent pixel-border p-10 md:p-16 flex flex-col justify-center items-center text-center">
              <p className="font-pixel text-white text-[10px] uppercase tracking-wider mb-2">
                Capabilities
              </p>
              <div className="space-y-2 text-white/80 text-sm">
                <p>Product Design</p>
                <p>Mechanical Engineering</p>
                <p>Robotics</p>
                <p>3D Print Manufacturing</p>
                <p>DFM & Prototyping</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
