import type { ReactNode } from "react";
export default function PixelBadge({ children }: { children: ReactNode }) {
  return <span className="vl-pixel-badge"><span className="vl-pixel-dot" aria-hidden="true" />{children}</span>;
}
