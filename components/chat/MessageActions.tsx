"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

export default function MessageActions({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch { setCopied(false); }
  }
  return (
    <div className="vl-msg__actions">
      <button type="button" className="vl-icon-btn" onClick={copy} aria-label={copied ? "Copied" : "Copy message"}>
        <Icon name={copied ? "check" : "copy"} size={14} />{copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
