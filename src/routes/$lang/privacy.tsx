import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { consentCopy } from "@/i18n/consent";
import { useI18n, useLocale } from "@/i18n/context";
import { homeCopy } from "@/i18n/home";
import { privacyCopy } from "@/i18n/privacy";
import { choose, currentChoice, isOwnVisit } from "@/lib/analytics";
import type { Choice } from "@/lib/analytics";
import { EMAIL, Languages, useDarkRoot } from "./-components/parts";
import "./-components/home.css";
import "./-components/privacy.css";

export const Route = createFileRoute("/$lang/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  const locale = useLocale();
  const { case: caseCopy, meta } = useI18n();
  const t = privacyCopy[locale];
  const c = consentCopy[locale];
  const [state, setState] = useState<Choice | "none" | "own">("none");
  useDarkRoot();

  useEffect(() => {
    setState(isOwnVisit() ? "own" : (currentChoice() ?? "none"));
  }, []);
  useEffect(() => {
    document.title = t.docTitle;
    return () => {
      document.title = meta.title;
    };
  }, [t.docTitle, meta.title]);

  const answer = (choice: Choice) => {
    setState(choice);
    choose(choice);
  };

  return (
    <div className="hm pv">
      <header className="top">
        <Link className="back" to="/$lang" params={{ lang: locale }}>
          <span aria-hidden="true">←</span> {caseCopy.backToPortfolio}
        </Link>
        <Languages t={homeCopy[locale]} locale={locale} />
      </header>
      <main>
        <h1>
          {t.title[0]} <em>{t.title[1]}</em>
        </h1>
        <p className="lead">{t.lead}</p>

        <section className="pick" aria-labelledby="h-choice">
          <h2 id="h-choice">{t.choice.title}</h2>
          <p role="status">{t.choice[state]}</p>
          {state !== "own" && (
            <div className="acts">
              {(["yes", "no"] as const).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className="btn l"
                  aria-pressed={state === choice}
                  onClick={() => answer(choice)}
                >
                  {choice === "yes" ? c.accept : c.refuse}
                </button>
              ))}
            </div>
          )}
        </section>

        {t.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <ul aria-label={t.links.label}>
          <li>
            <a href="https://policies.google.com/privacy">{t.links.google}</a>
          </li>
          <li>
            <a href="https://privacy.microsoft.com/privacystatement">
              {t.links.microsoft}
            </a>
          </li>
        </ul>

        <section>
          <h2>{t.rights.title}</h2>
          <p>{t.rights.body}</p>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </section>
        <p className="when">{t.updated}</p>
      </main>
    </div>
  );
}
