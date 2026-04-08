"use client";

interface CalEmbedProps {
  username: string;
}

export default function CalEmbed({ username }: CalEmbedProps) {
  return (
    <iframe
      src={`https://cal.com/${username}?embed=true&theme=light`}
      width="100%"
      height="600"
      frameBorder="0"
      className="min-h-[500px] md:min-h-[600px]"
      title="Schedule a call with enen design"
    />
  );
}
