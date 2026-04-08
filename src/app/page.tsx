import Hero from "@/components/home/Hero";
import FeaturedWork from "@/components/home/FeaturedWork";
import BlogTeaser from "@/components/home/BlogTeaser";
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
            Crafting bold visual
            <br />
            experiences since 2020
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-white/70 mb-8">
            enen design is a studio built on precision, contrast, and the belief
            that great design lives in the details. We work with brands that
            want to be seen — and remembered.
          </p>
          <PixelButton href="/about" variant="white">
            Learn More
          </PixelButton>
        </div>
      </BlockSection>

      <BlogTeaser />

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
                Let&apos;s talk about how we can bring your
                vision to life with pixel-perfect precision.
              </p>
              <div>
                <PixelButton href="/schedule" variant="white">
                  Schedule a Call
                </PixelButton>
              </div>
            </div>
            <div className="bg-accent pixel-border p-10 md:p-16 flex flex-col justify-center items-center text-center">
              <p className="font-pixel text-white text-[10px] uppercase tracking-wider mb-2">
                Available for
              </p>
              <div className="space-y-2 text-white/80 text-sm">
                <p>Brand Identity</p>
                <p>UI/UX Design</p>
                <p>Design Systems</p>
                <p>Editorial Design</p>
                <p>Creative Direction</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
