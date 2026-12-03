import type { Access, Where } from "payload";

type RoleUser = { role?: string | null } | null | undefined;

export function isEditorOrAdmin(user: RoleUser) {
  return user?.role === "editor" || user?.role === "admin";
}

export function isAdmin(user: RoleUser) {
  return user?.role === "admin";
}

export const manageContent: Access = ({ req }) => isEditorOrAdmin(req.user as RoleUser);
export const manageUsers: Access = ({ req }) => isAdmin(req.user as RoleUser);

export function publishedOrStatus(status: string): Access {
  return ({ req }) => {
    if (isEditorOrAdmin(req.user as RoleUser)) return true;
    return { status: { equals: status } } as Where;
  };
}

export const publishedOrEditor = publishedOrStatus("published");
export const openJobsOrEditor = publishedOrStatus("open");
