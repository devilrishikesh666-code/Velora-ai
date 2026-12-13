import type { ReactNode } from "react";
export default function BorderBeam({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`vl-border-beam ${className}`.trim()}>{children}</div>;
}
