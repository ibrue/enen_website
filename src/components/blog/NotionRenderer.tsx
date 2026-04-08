import type { NotionBlock } from "@/lib/notion";

interface NotionRendererProps {
  blocks: NotionBlock[];
}

function getRichText(richTextArray: { plain_text: string }[]): string {
  return richTextArray?.map((t) => t.plain_text).join("") || "";
}

function renderBlock(block: NotionBlock) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={block.id} className="text-base leading-relaxed mb-6">
          {getRichText(block.paragraph.rich_text)}
        </p>
      );

    case "heading_1":
      return (
        <h1
          key={block.id}
          className="font-pixel text-sm md:text-base mb-6 mt-12"
        >
          {getRichText(block.heading_1.rich_text)}
        </h1>
      );

    case "heading_2":
      return (
        <h2
          key={block.id}
          className="font-pixel text-xs md:text-sm mb-4 mt-10"
        >
          {getRichText(block.heading_2.rich_text)}
        </h2>
      );

    case "heading_3":
      return (
        <h3
          key={block.id}
          className="font-pixel text-[10px] md:text-xs mb-4 mt-8"
        >
          {getRichText(block.heading_3.rich_text)}
        </h3>
      );

    case "bulleted_list_item":
      return (
        <li key={block.id} className="text-base leading-relaxed mb-2 ml-6 list-disc">
          {getRichText(block.bulleted_list_item.rich_text)}
        </li>
      );

    case "numbered_list_item":
      return (
        <li key={block.id} className="text-base leading-relaxed mb-2 ml-6 list-decimal">
          {getRichText(block.numbered_list_item.rich_text)}
        </li>
      );

    case "quote":
      return (
        <blockquote
          key={block.id}
          className="border-l-4 border-black pl-6 py-2 mb-6 text-base italic"
        >
          {getRichText(block.quote.rich_text)}
        </blockquote>
      );

    case "code":
      return (
        <pre
          key={block.id}
          className="bg-gray-dark text-white p-6 mb-6 pixel-border overflow-x-auto"
        >
          <code className="font-mono text-sm">
            {getRichText(block.code.rich_text)}
          </code>
        </pre>
      );

    case "divider":
      return (
        <div key={block.id} className="flex items-center gap-1 my-8">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-black opacity-20" />
          ))}
        </div>
      );

    case "image": {
      const url =
        block.image?.file?.url || block.image?.external?.url || "";
      const caption = block.image?.caption?.[0]?.plain_text || "";
      if (!url) return null;
      return (
        <figure key={block.id} className="mb-8">
          <div className="pixel-border overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt={caption} className="w-full" />
          </div>
          {caption && (
            <figcaption className="text-xs text-gray-muted mt-2">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    }

    default:
      return null;
  }
}

export default function NotionRenderer({ blocks }: NotionRendererProps) {
  return <div className="notion-content">{blocks.map(renderBlock)}</div>;
}
