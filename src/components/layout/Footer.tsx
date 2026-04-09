import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white pixel-border border-l-0 border-r-0 border-b-0">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <p className="font-pixel text-sm">
              enen®
            </p>
            <p className="text-sm text-gray-muted leading-relaxed">
              Hardware design studio.
              <br />
              Design. Build. Compete.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <p className="font-pixel text-[10px] uppercase tracking-wider text-gray-muted">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              {[
                { href: "/work", label: "Work" },
                { href: "/about", label: "About" },
                { href: "/schedule", label: "Schedule" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/70 hover:text-accent transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <p className="font-pixel text-[10px] uppercase tracking-wider text-gray-muted">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:ianbrueggeman@gmail.com"
                className="text-sm text-white/70 hover:text-accent transition-colors w-fit"
              >
                ianbrueggeman@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/ianbrueggeman"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/70 hover:text-accent transition-colors w-fit"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-muted">
            © 2026 enen design. All rights reserved.
          </p>
          <p className="font-pixel text-[8px] text-gray-muted uppercase tracking-widest">
            Designed with pixels
          </p>
        </div>
      </div>
    </footer>
  );
}
