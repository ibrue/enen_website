import { Client } from "@notionhq/client";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const databaseId = process.env.NOTION_DATABASE_ID || "";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverUrl: string | null;
}

export interface NotionBlock {
  id: string;
  type: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

function getPropertyValue(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  property: any,
  type: string
): string {
  switch (type) {
    case "title":
      return property?.title?.[0]?.plain_text || "";
    case "rich_text":
      return property?.rich_text?.[0]?.plain_text || "";
    case "date":
      return property?.date?.start || "";
    case "checkbox":
      return property?.checkbox ? "true" : "false";
    case "files":
      return property?.files?.[0]?.file?.url || property?.files?.[0]?.external?.url || "";
    default:
      return "";
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!process.env.NOTION_API_KEY || !databaseId) {
    return getPlaceholderPosts();
  }

  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: "Published",
        checkbox: { equals: true },
      },
      sorts: [{ property: "Date", direction: "descending" }],
    });

    return response.results.map((page) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const props = (page as any).properties;
      return {
        id: page.id,
        slug: getPropertyValue(props.Slug, "rich_text") || page.id,
        title: getPropertyValue(props.Title, "title"),
        date: getPropertyValue(props.Date, "date"),
        excerpt: getPropertyValue(props.Excerpt, "rich_text"),
        coverUrl: getPropertyValue(props.Cover, "files") || null,
      };
    });
  } catch {
    return getPlaceholderPosts();
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<{ post: BlogPost; blocks: NotionBlock[] } | null> {
  if (!process.env.NOTION_API_KEY || !databaseId) {
    return getPlaceholderPostBySlug(slug);
  }

  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: "Slug",
        rich_text: { equals: slug },
      },
    });

    if (response.results.length === 0) return null;

    const page = response.results[0];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const props = (page as any).properties;
    const post: BlogPost = {
      id: page.id,
      slug: getPropertyValue(props.Slug, "rich_text") || page.id,
      title: getPropertyValue(props.Title, "title"),
      date: getPropertyValue(props.Date, "date"),
      excerpt: getPropertyValue(props.Excerpt, "rich_text"),
      coverUrl: getPropertyValue(props.Cover, "files") || null,
    };

    const blocksResponse = await notion.blocks.children.list({
      block_id: page.id,
    });

    return {
      post,
      blocks: blocksResponse.results as NotionBlock[],
    };
  } catch {
    return getPlaceholderPostBySlug(slug);
  }
}

// Placeholder data when Notion is not configured
function getPlaceholderPosts(): BlogPost[] {
  return [
    {
      id: "1",
      slug: "the-grid-is-the-canvas",
      title: "The Grid Is the Canvas",
      date: "2026-03-15",
      excerpt:
        "Exploring how strict grid systems can paradoxically unlock creative freedom in modern design work.",
      coverUrl: null,
    },
    {
      id: "2",
      slug: "pixels-in-print",
      title: "Pixels in Print",
      date: "2026-02-28",
      excerpt:
        "A deep dive into translating digital-first aesthetics into physical print media without losing the soul.",
      coverUrl: null,
    },
    {
      id: "3",
      slug: "designing-with-constraints",
      title: "Designing with Constraints",
      date: "2026-01-10",
      excerpt:
        "Why limiting your palette to black and white forces better design decisions — and how to embrace the restriction.",
      coverUrl: null,
    },
  ];
}

function getPlaceholderPostBySlug(
  slug: string
): { post: BlogPost; blocks: NotionBlock[] } | null {
  const posts = getPlaceholderPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;

  const placeholderBlocks: NotionBlock[] = [
    {
      id: "b1",
      type: "paragraph",
      paragraph: {
        rich_text: [
          {
            plain_text:
              "This is a placeholder blog post. Connect your Notion database to see real content here. Set the NOTION_API_KEY and NOTION_DATABASE_ID environment variables to get started.",
          },
        ],
      },
    },
    {
      id: "b2",
      type: "heading_2",
      heading_2: {
        rich_text: [{ plain_text: "Getting Started" }],
      },
    },
    {
      id: "b3",
      type: "paragraph",
      paragraph: {
        rich_text: [
          {
            plain_text:
              "Create a Notion database with the following properties: Title (title), Slug (rich_text), Date (date), Excerpt (rich_text), Cover (files), Published (checkbox). Then create an integration at notion.so/my-integrations and share your database with it.",
          },
        ],
      },
    },
    {
      id: "b4",
      type: "heading_2",
      heading_2: {
        rich_text: [{ plain_text: "Writing Your First Post" }],
      },
    },
    {
      id: "b5",
      type: "paragraph",
      paragraph: {
        rich_text: [
          {
            plain_text:
              "Once connected, simply write in Notion as you normally would. The website will pull your posts automatically, rendering headings, paragraphs, images, lists, quotes, and code blocks with the pixel-grid design language.",
          },
        ],
      },
    },
  ];

  return { post, blocks: placeholderBlocks };
}
