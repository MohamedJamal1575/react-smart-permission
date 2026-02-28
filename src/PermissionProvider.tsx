import React, { createContext, useContext } from "react";
import { User } from "./types";


interface PermissionContextType {
  user: User | null;
  permissionMap: Record<string, string[]>;
}

const PermissionContext = createContext<PermissionContextType | null>(null);

export const PermissionProvider = ({
  user,
  permissionMap,
  children,
}: PermissionContextType & { children: React.ReactNode }) => {
  return (
    <PermissionContext.Provider value={{ user, permissionMap }}>
      {children}
    </PermissionContext.Provider>
  );
};

export const usePermissionContext = () => {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error("Must be used within PermissionProvider");
  }
  return context;
};