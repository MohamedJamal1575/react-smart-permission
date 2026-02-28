export type Role = string;
export type PermissionKey = string;

export interface User {
  role: Role;
  permissions?: PermissionKey[];
}