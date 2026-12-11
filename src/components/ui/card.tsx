import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "gold",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "gold" | "navy" | "outline" | "amber" | "green";
}) {
  const styles = {
    gold: "bg-black text-white border border-black",
    navy: "bg-[#171717] text-white border border-[#171717]",
    outline: "border border-line bg-cream-100 text-ink-700",
    amber: "border border-[#d4d4d4] bg-[#f1f1f1] text-black",
    green: "border border-black bg-white text-black",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider",
        styles,
        className
      )}
      {...props}
    />
  );
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-line bg-white transition-all duration-300",
        className
      )}
      {...props}
    />
  );
}
