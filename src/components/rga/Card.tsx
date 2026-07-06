import type { ReactNode } from "react";

type CardVariant = "default" | "dark" | "featured";

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "bg-rga-cream-light border border-rga-border p-8",
  dark: "bg-rga-navy text-rga-cream p-8",
  featured: "bg-rga-cream-light border-t-2 border-rga-blood p-8",
};

export function Card({
  variant = "default",
  className = "",
  children,
}: {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${VARIANT_CLASSES[variant]} ${className}`}>{children}</div>
  );
}
