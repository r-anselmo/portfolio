import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { consentCopy } from "@/i18n/consent";
import type { Locale } from "@/i18n/config";
import {
  choose,
  currentChoice,
  isOwnVisit,
  ownVisitChanged,
} from "@/lib/analytics";
import type { Choice } from "@/lib/analytics";
import "@/routes/$lang/-components/home.css";
import "./consent.css";

/** Pergunta uma vez se a visita pode ser medida. Não bloqueia a página. */
export function Consent({ locale }: { locale: Locale }) {
  const t = consentCopy[locale];
  const [show, setShow] = useState<"ask" | "own" | null>(null);

  // A página de privacidade já traz a escolha.
  const here = useLocation({ select: (l) => l.pathname.endsWith("/privacy") });

  useEffect(() => {
    if (ownVisitChanged) {
      setShow("own");
      return;
    }
    setShow(null);
    if (here || isOwnVisit() || currentChoice()) return;
    // No celular o aviso cobriria os botões da abertura: espera a rolagem.
    if (matchMedia("(min-width: 900px)").matches || scrollY > 80) {
      setShow("ask");
      return;
    }
    const onScroll = () => {
      if (scrollY <= 80) return;
      removeEventListener("scroll", onScroll);
      setShow("ask");
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [here]);

  if (!show) return null;

  if (show === "own")
    return (
      <aside className="hm ask" aria-label={t.label}>
        <p role="status">{isOwnVisit() ? t.own.out : t.own.back}</p>
        <div className="acts">
          <button type="button" className="btn l" onClick={() => setShow(null)}>
            {t.own.close}
          </button>
        </div>
      </aside>
    );

  const answer = (choice: Choice) => {
    choose(choice);
    setShow(null);
  };
  return (
    <aside className="hm ask" aria-label={t.label}>
      <h2>{t.title}</h2>
      <p>
        {t.text}{" "}
        <Link to="/$lang/privacy" params={{ lang: locale }}>
          {t.privacy}
        </Link>
      </p>
      <div className="acts">
        <button type="button" className="btn l" onClick={() => answer("yes")}>
          {t.accept}
        </button>
        <button type="button" className="btn l" onClick={() => answer("no")}>
          {t.refuse}
        </button>
      </div>
    </aside>
  );
}
