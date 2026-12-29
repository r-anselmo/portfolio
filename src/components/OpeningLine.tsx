import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { CASE_COLORS } from "@/data/cases/colors";
import type { Locale } from "@/i18n/config";
import { homeCopy } from "@/i18n/home";
import "./opening-line.css";

/** Numa troca rápida a linha só piscaria. */
const PATIENCE = 300;

/** Linha no topo, na cor do case que está chegando, quando a página demora. */
export function OpeningLine({ locale }: { locale: Locale }) {
  const going = useRouterState({
    select: (s) =>
      s.isLoading && s.location.pathname !== s.resolvedLocation?.pathname
        ? s.location.pathname
        : null,
  });
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!going) return;
    const id = setTimeout(() => setSlow(true), PATIENCE);
    return () => {
      clearTimeout(id);
      setSlow(false);
    };
  }, [going]);

  const slug = going?.split("/cases/")[1];
  return (
    <div role="status">
      {going && slow && (
        <div className="opening">
          <i style={{ background: (slug && CASE_COLORS[slug]) || "#fff" }} />
          <span>{homeCopy[locale].opening}</span>
        </div>
      )}
    </div>
  );
}
