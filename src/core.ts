import { User } from "./types";

export function can(
  action: string,
  user: User,
  permissionMap: Record<string, string[]>
): boolean {
  if (!user) return false;

  const rolePermissions = permissionMap[user.role] || [];

  return (
    rolePermissions.includes(action) ||
    user.permissions?.includes(action) ||
    false
  );
}