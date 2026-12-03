import type { CollectionConfig } from "payload";
import { manageContent, publishedOrEditor } from "./access";

export const News: CollectionConfig = {
  slug: "news",
  admin: { useAsTitle: "title", group: "Website", defaultColumns: ["title", "publishedAt", "status"] },
  access: { read: publishedOrEditor, create: manageContent, update: manageContent, delete: manageContent },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "summary", type: "textarea", required: true },
    { name: "content", type: "richText" },
    { name: "publishedAt", type: "date" },
    { name: "status", type: "select", required: true, defaultValue: "draft", options: [{ label: "Draft", value: "draft" }, { label: "Published", value: "published" }] },
    { name: "reviewOwner", type: "text" },
  ],
};
