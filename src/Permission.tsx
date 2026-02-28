import React from "react";
import { usePermission } from "./usePermission";

interface Props {
  action: string;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export const Permission = ({ action, fallback = null, children }: Props) => {
  const { can } = usePermission();

  if (!can(action)) return <>{fallback}</>;

  return <>{children}</>;
};