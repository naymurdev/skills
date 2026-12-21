import { createContext, useContext } from "react";

export const LabPortalContainer = createContext(null);

export function LabPortal({ component: Portal, children, ...props }) {
  const container = useContext(LabPortalContainer);
  return (
    <Portal container={container} {...props}>
      {children}
    </Portal>
  );
}
