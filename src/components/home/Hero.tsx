import Image from "next/image";
import PixelButton from "@/components/ui/PixelButton";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Large logo */}
        <div className="mb-8">
          <Image
            src="/images/logo.png"
            alt="enen design"
            width={343}
            height={65}
            priority
            className="mx-auto w-64 md:w-80 lg:w-96 h-auto"
          />
        </div>

        {/* Tagline */}
        <h1 className="font-pixel text-[10px] md:text-xs lg:text-sm uppercase tracking-[0.3em] mb-8 leading-relaxed">
          Design for brands
          <br />
          that dare
        </h1>

        {/* Decorative pixel line */}
        <div className="flex items-center justify-center gap-1 mb-10">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-black"
              style={{
                opacity: Math.abs(i - 7.5) < 4 ? 1 : 0.2,
              }}
            />
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PixelButton href="/work" variant="black">
            View Work
          </PixelButton>
          <PixelButton href="/schedule" variant="outline">
            Book a Call
          </PixelButton>
        </div>
      </div>

      {/* Bottom border blocks */}
      <div className="absolute bottom-0 left-0 right-0 flex">
        <div className="h-2 bg-black flex-1" />
        <div className="h-2 bg-accent w-24" />
        <div className="h-2 bg-black flex-1" />
      </div>
    </section>
  );
}
