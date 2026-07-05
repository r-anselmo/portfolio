import type { ReactNode } from "react";
import { useScrollReveal } from "./hooks/useScrollReveal";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <div style={{ overflow: "hidden" }} className={className}>
      <div ref={ref}>{children}</div>
    </div>
  );
}
