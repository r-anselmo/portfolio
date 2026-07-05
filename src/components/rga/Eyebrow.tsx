import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-rga-text-muted ${className}`}
    >
      <span className="inline-block h-[1.5px] w-7 bg-rga-blood" />
      <span>{children}</span>
    </span>
  );
}
