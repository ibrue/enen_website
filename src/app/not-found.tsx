import PixelButton from "@/components/ui/PixelButton";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center px-6">
        {/* Large pixel 404 */}
        <div className="mb-8">
          <p className="font-pixel text-4xl md:text-6xl lg:text-8xl">
            404
          </p>
        </div>

        {/* Pixel divider */}
        <div className="flex items-center justify-center gap-1 mb-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-black" />
          ))}
        </div>

        <p className="font-pixel text-[10px] uppercase tracking-wider mb-4">
          Page not found
        </p>
        <p className="text-sm text-gray-muted mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <PixelButton href="/" variant="black">
          Back to Home
        </PixelButton>
      </div>
    </div>
  );
}
