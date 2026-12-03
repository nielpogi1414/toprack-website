import type { CollectionConfig } from "payload";
import { manageContent, publishedOrEditor } from "./access";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: { useAsTitle: "title", group: "Website", defaultColumns: ["title", "slug", "status", "updatedAt"] },
  access: {
    read: publishedOrEditor,
    create: manageContent,
    update: manageContent,
    delete: manageContent,
  },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "eyebrow", type: "text" },
    { name: "summary", type: "textarea", required: true },
    { name: "content", type: "richText" },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
    },
    { name: "reviewOwner", type: "text", admin: { description: "Person responsible for approving this public content." } },
    { name: "lastReviewedAt", type: "date", admin: { description: "Date company information was last confirmed." } },
  ],
};
