import { useEffect, useState } from "react";

export function useScrollProgress(): string {
  const [pct, setPct] = useState("00%");

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      setPct(String(p).padStart(2, "0") + "%");
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return pct;
}
