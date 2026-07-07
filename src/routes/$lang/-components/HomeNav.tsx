import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/i18n/types";

const NAV_LINKS: { id: string; key: keyof Dictionary["homeNav"] }[] = [
  { id: "process", key: "process" },
  { id: "cases", key: "cases" },
  { id: "servicos", key: "servicos" },
  { id: "sobre", key: "sobre" },
  { id: "contato", key: "contato" },
];

export function HomeNav({
  t,
  onMenuToggle,
  menuOpen,
}: {
  t: Dictionary;
  onMenuToggle: () => void;
  menuOpen: boolean;
}) {
  return (
    <header className="fixed left-0 right-0 top-0 z-[100]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[160px] bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
        <a
          href="#top"
          data-cursor-link="1"
          className="font-rga-display font-semibold text-rga-cream no-underline"
          style={{ fontSize: 21, letterSpacing: "0.01em" }}
        >
          Rodrigo Anselmo
        </a>
        <nav className="flex items-center gap-4 md:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-cursor-link="1"
              className="hidden text-[11px] uppercase tracking-[0.16em] text-rga-cream no-underline opacity-70 sm:inline"
            >
              {t.homeNav[link.key]}
            </a>
          ))}
          <LanguageSwitcher
            activeClassName="text-rga-blood"
            inactiveClassName="text-rga-cream/50 hover:text-rga-cream transition-colors"
            separatorClassName="text-rga-cream/30"
            className="hidden sm:flex"
          />
          <button
            type="button"
            data-cursor-link="1"
            onClick={onMenuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mx-2 -my-3 px-2 py-3 text-[12px] uppercase tracking-[0.18em] text-rga-cream sm:hidden"
          >
            {menuOpen ? t.homeNav.menuClose : t.homeNav.menuOpen}
          </button>
        </nav>
      </div>
    </header>
  );
}
