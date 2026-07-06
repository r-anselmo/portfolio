import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/types";

const SCROLL_SHOW_RATIO = 1.5;

export function BackToTop({ t }: { t: Dictionary }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * SCROLL_SHOW_RATIO);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t.common.backToTop}
      data-cursor-link="1"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed z-[90] flex h-11 w-11 items-center justify-center rounded-full bg-rga-navy text-rga-cream shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out hover:text-rga-blood"
      style={{
        right: "calc(20px + env(safe-area-inset-right))",
        bottom: "calc(20px + env(safe-area-inset-bottom))",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>
        ↑
      </span>
    </button>
  );
}
