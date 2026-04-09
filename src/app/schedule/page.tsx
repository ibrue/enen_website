import type { Metadata } from "next";
import BlockSection from "@/components/ui/BlockSection";
import CalEmbed from "./CalEmbed";

export const metadata: Metadata = {
  title: "Schedule — enen design",
  description:
    "Book a call with Ian Brueggeman to discuss hardware design, robotics, or product development.",
};

export default function SchedulePage() {
  const calUsername = process.env.NEXT_PUBLIC_CALCOM_USERNAME;

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-black text-white px-6 py-16 md:py-24 pixel-border border-l-0 border-r-0 border-t-0">
        <div className="max-w-4xl mx-auto">
          <p className="font-pixel text-[10px] text-gray-muted uppercase tracking-wider mb-4">
            Contact
          </p>
          <h1 className="font-pixel text-sm md:text-base lg:text-lg leading-relaxed mb-4">
            Let&apos;s Talk
          </h1>
          <p className="text-sm md:text-base text-white/60 max-w-xl leading-relaxed">
            Whether you have a hardware project, a robotics challenge, or just
            want to connect — book a time that works for you.
          </p>
        </div>
      </section>

      {/* Calendar embed */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          {calUsername ? (
            <div className="pixel-border bg-white p-2">
              <CalEmbed username={calUsername} />
            </div>
          ) : (
            <div className="pixel-border bg-gray-light p-12 md:p-16 text-center">
              <p className="font-pixel text-[10px] uppercase tracking-wider text-gray-muted mb-4">
                Calendar Coming Soon
              </p>
              <p className="text-sm text-gray-muted mb-6 max-w-md mx-auto leading-relaxed">
                The scheduling calendar will appear here once configured. Set
                the{" "}
                <code className="bg-black text-white px-2 py-0.5 text-xs">
                  NEXT_PUBLIC_CALCOM_USERNAME
                </code>{" "}
                environment variable to enable it.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Alternative contact */}
      <BlockSection variant="white" className="text-center">
        <p className="font-pixel text-[10px] uppercase tracking-wider text-gray-muted mb-4">
          Prefer email?
        </p>
        <a
          href="mailto:ianbrueggeman@gmail.com"
          className="font-pixel text-xs md:text-sm hover:text-accent transition-colors"
        >
          ianbrueggeman@gmail.com
        </a>
      </BlockSection>

      {/* Info blocks */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {[
          {
            label: "Response Time",
            value: "Within 24 hours",
            bg: "bg-black text-white",
          },
          {
            label: "Location",
            value: "South Dakota",
            bg: "bg-accent text-white",
          },
          {
            label: "First Call",
            value: "30 min, free",
            bg: "bg-black text-white",
          },
        ].map((item) => (
          <div
            key={item.label}
            className={`${item.bg} pixel-border p-8 text-center`}
          >
            <p className="font-pixel text-[8px] uppercase tracking-wider opacity-60 mb-2">
              {item.label}
            </p>
            <p className="font-pixel text-[10px]">
              {item.value}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
