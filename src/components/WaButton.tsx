"use client";

import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { useDemoMode } from "@/components/demo/DemoSandboxProvider";
import { waLink } from "@/lib/demo/wa";

const DEFAULT_CLASS =
  "inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900";

type WaButtonProps = {
  message: string;
  children?: ReactNode;
  className?: string;
};

export function WaButton({
  message,
  children = "WhatsApp",
  className = DEFAULT_CLASS,
}: WaButtonProps) {
  const { demoMode } = useDemoMode();

  if (demoMode) return null;

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}>
      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </a>
  );
}
