interface BlockSectionProps {
  children: React.ReactNode;
  variant?: "white" | "black" | "accent";
  className?: string;
  noBorder?: boolean;
}

export default function BlockSection({
  children,
  variant = "white",
  className = "",
  noBorder = false,
}: BlockSectionProps) {
  const variants = {
    white: "bg-white text-black",
    black: "bg-black text-white",
    accent: "bg-accent text-white",
  };

  return (
    <section
      className={`px-6 py-16 md:py-24 ${variants[variant]} ${
        noBorder ? "" : "pixel-border border-l-0 border-r-0"
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
