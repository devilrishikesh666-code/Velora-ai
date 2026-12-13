"use client";
import { useRef, type MouseEvent, type ReactNode } from "react";
export default function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  function onMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--vl-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--vl-my", `${e.clientY - rect.top}px`);
  }
  return <article ref={ref} onMouseMove={onMove} className={`vl-card vl-spotlight ${className}`.trim()}>{children}</article>;
}
