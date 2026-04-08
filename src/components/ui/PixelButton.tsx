import Link from "next/link";

interface PixelButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "black" | "white" | "outline";
  className?: string;
}

export default function PixelButton({
  href,
  onClick,
  children,
  variant = "black",
  className = "",
}: PixelButtonProps) {
  const variants = {
    black:
      "bg-black text-white hover:bg-accent pixel-border border-black hover:border-accent",
    white:
      "bg-white text-black hover:bg-black hover:text-white pixel-border border-black",
    outline:
      "bg-transparent text-black hover:bg-black hover:text-white pixel-border border-black",
  };

  const classes = `font-pixel text-[10px] px-6 py-3 uppercase tracking-wider inline-block transition-colors duration-100 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
