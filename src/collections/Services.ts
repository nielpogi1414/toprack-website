import type { CollectionConfig } from "payload";
import { manageContent, publishedOrEditor } from "./access";

export const Services: CollectionConfig = {
  slug: "services",
  admin: { useAsTitle: "title", group: "Website", defaultColumns: ["title", "category", "status", "updatedAt"] },
  access: { read: publishedOrEditor, create: manageContent, update: manageContent, delete: manageContent },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Merchandising", value: "merchandising" },
        { label: "Below-the-line marketing", value: "below-the-line" },
        { label: "Retail support", value: "retail-support" },
      ],
    },
    { name: "summary", type: "textarea", required: true },
    { name: "description", type: "richText" },
    { name: "capabilities", type: "array", fields: [{ name: "item", type: "text", required: true }] },
    { name: "reviewOwner", type: "text" },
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
  ],
};
