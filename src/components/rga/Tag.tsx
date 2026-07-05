import type { ReactNode } from "react";

type TagVariant = "navy" | "blood" | "outline";

const VARIANT_CLASSES: Record<TagVariant, string> = {
  navy: "bg-rga-navy text-rga-cream",
  blood: "bg-rga-blood text-rga-cream-light",
  outline: "border border-rga-border text-rga-navy",
};

export function Tag({
  children,
  variant = "outline",
  className = "",
}: {
  children: ReactNode;
  variant?: TagVariant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-1 text-[11px] font-medium uppercase tracking-[0.12em] ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
