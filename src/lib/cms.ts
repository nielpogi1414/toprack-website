import type { Service } from "@/lib/site-content";

type LexicalNode = { text?: string; children?: LexicalNode[] };
type CmsServiceDoc = {
  title?: string;
  slug?: string;
  category?: "merchandising" | "below-the-line" | "retail-support";
  summary?: string;
  description?: LexicalNode;
  capabilities?: Array<{ item?: string }>;
};

const categoryLabels = {
  merchandising: "Merchandising",
  "below-the-line": "Below-the-line marketing",
  "retail-support": "Retail support",
} as const;

function richTextToPlainText(node?: LexicalNode): string {
  if (!node) return "";
  if (node.text) return node.text;
  return node.children?.map((child) => richTextToPlainText(child)).filter(Boolean).join(" ") ?? "";
}

export async function getCmsService(slug: string): Promise<Service | null> {
  if (process.env.CMS_READS_ENABLED !== "true" || !process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return null;
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([
      import("payload"),
      import("@payload-config"),
    ]);
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "services",
      where: { and: [{ slug: { equals: slug } }, { status: { equals: "published" } }] },
      limit: 1,
      depth: 0,
      overrideAccess: false,
    });
    const doc = result.docs[0] as CmsServiceDoc | undefined;
    if (!doc?.slug || !doc.title || !doc.summary || !doc.category) return null;
    return {
      title: doc.title,
      slug: doc.slug,
      group: categoryLabels[doc.category],
      short: doc.summary,
      description: richTextToPlainText(doc.description) || doc.summary,
      details: doc.capabilities?.map(({ item }) => item).filter((item): item is string => Boolean(item)) ?? [],
    };
  } catch (error) {
    console.warn("TOP RACK CMS is unavailable; using the reviewed local service copy.", error);
    return null;
  }
}
