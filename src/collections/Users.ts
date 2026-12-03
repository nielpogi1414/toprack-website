import type { CollectionConfig } from "payload";
import { isAdmin, isEditorOrAdmin } from "./access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "role", "updatedAt"],
    group: "Administration",
  },
  access: {
    admin: ({ req }) => isEditorOrAdmin(req.user as { role?: string | null } | null),
    create: ({ req }) => isAdmin(req.user as { role?: string | null } | null),
    read: ({ req }) => isAdmin(req.user as { role?: string | null } | null),
    update: ({ req }) => isAdmin(req.user as { role?: string | null } | null),
    delete: ({ req }) => isAdmin(req.user as { role?: string | null } | null),
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      options: [
        { label: "Editor", value: "editor" },
        { label: "Administrator", value: "admin" },
      ],
      defaultValue: "admin",
      access: {
        create: ({ req }) => isAdmin(req.user as { role?: string | null } | null),
        update: ({ req }) => isAdmin(req.user as { role?: string | null } | null),
      },
    },
  ],
};
