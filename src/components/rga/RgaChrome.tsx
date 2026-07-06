import { createContext, useContext, useMemo, type ReactNode } from "react";
import { usePageWipe } from "./hooks/usePageWipe";
import { useCustomCursor } from "./hooks/useCustomCursor";
import { useScrollProgress } from "./hooks/useScrollProgress";

interface RgaChromeContextValue {
  navigateWithWipe: (run: () => void) => void;
}

const RgaChromeContext = createContext<RgaChromeContextValue | null>(null);

export function useRgaNavigate(): (run: () => void) => void {
  const ctx = useContext(RgaChromeContext);
  if (!ctx) throw new Error("useRgaNavigate must be used within RgaChrome");
  return ctx.navigateWithWipe;
}

export function RgaChrome({
  wipeLabel,
  skipIntroWipe,
  children,
}: {
  wipeLabel: string;
  skipIntroWipe?: boolean;
  children: ReactNode;
}) {
  const { wipeRef, navigateWithWipe } = usePageWipe({
    skipIntro: skipIntroWipe,
  });
  const cursorRef = useCustomCursor();
  const scrollPct = useScrollProgress();
  const contextValue = useMemo(
    () => ({ navigateWithWipe }),
    [navigateWithWipe],
  );

  return (
    <RgaChromeContext.Provider value={contextValue}>
      <div
        ref={wipeRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 300,
          background: "#0F1A2E",
          transform: "translateY(0)",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          className="font-rga-display"
          style={{
            fontWeight: 600,
            fontSize: "clamp(30px,5vw,64px)",
            color: "#EDE8DC",
          }}
        >
          {wipeLabel}
        </span>
      </div>

      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 290,
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#B8220E",
          pointerEvents: "none",
          transform: "translate(-50%,-50%)",
          opacity: 0,
          transition: "opacity 300ms ease",
        }}
      />

      <div
        style={{
          position: "fixed",
          left: "clamp(16px,4vw,40px)",
          bottom: 22,
          zIndex: 90,
          pointerEvents: "none",
          mixBlendMode: "difference",
        }}
      >
        <span
          style={{
            fontSize: 12,
            letterSpacing: "0.12em",
            color: "#EDE8DC",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {scrollPct}
        </span>
      </div>

      {children}
    </RgaChromeContext.Provider>
  );
}
