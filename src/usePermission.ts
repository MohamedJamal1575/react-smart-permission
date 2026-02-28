import { can } from "./core";
import { usePermissionContext } from "./PermissionProvider";

export const usePermission = () => {
  const { user, permissionMap } = usePermissionContext();

  const check = (action: string) => {
    if (!user) return false;
    return can(action, user, permissionMap);
  };

  return { can: check };
};