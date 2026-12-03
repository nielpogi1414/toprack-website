import type { CollectionConfig } from "payload";
import { manageContent, openJobsOrEditor } from "./access";

export const Jobs: CollectionConfig = {
  slug: "jobs",
  admin: { useAsTitle: "title", group: "Website", defaultColumns: ["title", "location", "status", "closingDate"] },
  access: { read: openJobsOrEditor, create: manageContent, update: manageContent, delete: manageContent },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "location", type: "text" },
    { name: "employmentType", type: "text" },
    { name: "description", type: "richText" },
    { name: "applicationUrl", type: "text", admin: { description: "Approved application destination. Confirm privacy and ownership before publishing." } },
    { name: "openingDate", type: "date" },
    { name: "closingDate", type: "date" },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Open", value: "open" },
        { label: "Closed", value: "closed" },
      ],
    },
    { name: "reviewOwner", type: "text" },
  ],
};
