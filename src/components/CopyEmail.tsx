"use client";

import { useState } from "react";
import { IconCheck, IconCopy } from "./Icons";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {}
      }}
    >
      <span className="relative grid size-[18px] place-items-center">
        <span className={`absolute transition-[opacity,scale] duration-200 ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}><IconCopy /></span>
        <span className={`absolute text-mint-ink transition-[opacity,scale] duration-200 ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}><IconCheck /></span>
      </span>
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
