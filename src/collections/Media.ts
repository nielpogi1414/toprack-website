import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  upload: { mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"] },
  admin: { useAsTitle: "alt", group: "Website" },
  access: {
    read: ({ req }) => req.user ? true : { rightsStatus: { equals: "approved" } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "alt", type: "text", required: true, admin: { description: "Describe the image's relevant information, or use an empty value for decorative imagery." } },
    { name: "source", type: "text", required: true },
    { name: "license", type: "text", required: true },
    { name: "releaseConfirmed", type: "checkbox", defaultValue: false, required: true },
    {
      name: "rightsStatus",
      type: "select",
      required: true,
      defaultValue: "pending",
      options: [
        { label: "Pending review", value: "pending" },
        { label: "Approved for public use", value: "approved" },
        { label: "Restricted", value: "restricted" },
      ],
    },
  ],
};
