import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/i18n/types";

const NAV_LINKS: { id: string; key: keyof Dictionary["homeNav"] }[] = [
  { id: "process", key: "process" },
  { id: "cases", key: "cases" },
  { id: "servicos", key: "servicos" },
  { id: "sobre", key: "sobre" },
  { id: "contato", key: "contato" },
];

export function MobileMenu({
  t,
  open,
  onClose,
}: {
  t: Dictionary;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      id="mobile-menu"
      className="fixed inset-0 z-[95] flex flex-col justify-center bg-rga-navy text-rga-cream sm:hidden"
      style={{
        padding: "110px clamp(24px,7vw,48px) 56px",
        transform: open ? "translateY(0)" : "translateY(-100%)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition:
          "transform 560ms cubic-bezier(0.76,0,0.24,1), opacity 400ms ease",
      }}
    >
      <nav className="flex flex-col gap-1.5">
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            data-cursor-link="1"
            onClick={onClose}
            className="font-rga-display font-semibold text-rga-cream no-underline"
            style={{ fontSize: "clamp(38px,12vw,60px)", lineHeight: 1.16 }}
          >
            {t.homeNav[link.key]}
          </a>
        ))}
      </nav>
      <div className="mt-auto flex items-center justify-between gap-3 pt-10">
        <div className="flex items-center gap-3">
          <span className="inline-block h-[1.5px] w-7 bg-rga-blood" />
          <span className="text-[12px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
            {t.homeNav.location}
          </span>
        </div>
        <LanguageSwitcher
          activeClassName="text-rga-blood"
          inactiveClassName="text-rga-cream/50 hover:text-rga-cream transition-colors"
          separatorClassName="text-rga-cream/30"
        />
      </div>
    </div>
  );
}
