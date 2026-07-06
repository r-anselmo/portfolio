import { useEffect, useRef, useState } from "react";

const TOTEM_PATHS = [
  "M509.575 416.767L454.184 320.826V449.239L539.764 534.82L625.345 449.239V320.826L569.953 416.767V303.114L601.728 248.077L539.764 140.752L477.8 248.077L509.575 303.114V416.767Z",
  "M539.793 940V742.214H497.807V814.539C450.575 848.487 405.968 902.116 404 940H539.793Z",
  "M539.793 940V742.214H581.779V814.539C629.011 848.487 673.618 902.116 675.586 940H539.793Z",
  "M445.328 653.139C445.824 653.11 446.323 653.094 446.826 653.094C460.904 653.094 472.317 664.482 472.317 678.531C472.317 692.579 460.904 703.967 446.826 703.967C446.323 703.967 445.824 703.951 445.328 703.922V777.285L485.813 736.886L497.809 736.929V801.254H539.793V552.843H521.8L445.328 476.531V653.139ZM493.31 590.249C513.184 590.249 529.297 606.327 529.297 626.16C529.297 645.993 513.184 662.072 493.31 662.072C473.435 662.071 457.323 645.993 457.323 626.16C457.323 606.328 473.435 590.249 493.31 590.249Z",
];
const TOTEM_BLOOD_PATH =
  "M634.258 653.139C633.762 653.11 633.263 653.094 632.76 653.094C618.682 653.094 607.269 664.482 607.269 678.531C607.269 692.579 618.682 703.967 632.76 703.967C633.263 703.967 633.762 703.951 634.258 703.922V777.285L593.772 736.886L581.777 736.929V801.254H539.793V552.843H557.786L634.258 476.531V653.139ZM586.276 590.249C566.402 590.249 550.289 606.327 550.289 626.16C550.289 645.993 566.401 662.072 586.276 662.072C606.151 662.071 622.263 645.993 622.263 626.16C622.263 606.328 606.151 590.249 586.276 590.249Z";

export function HomeLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setHidden(true);
      return;
    }

    const dur = 1500;
    const start = performance.now();
    let raf = 0;
    let hideTimeout: ReturnType<typeof setTimeout>;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        el.style.transition =
          "transform 800ms cubic-bezier(0.76,0,0.24,1), opacity 600ms ease";
        el.style.transform = "translateY(-100%)";
        el.style.opacity = "0";
        hideTimeout = setTimeout(() => setHidden(true), 850);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hideTimeout);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "#F8F5EF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
      }}
    >
      <svg
        viewBox="384 110 312 860"
        role="img"
        aria-label="Rodrigo Anselmo"
        style={{ width: "auto", height: 200, overflow: "visible" }}
      >
        {TOTEM_PATHS.map((d, i) => (
          <path key={i} d={d} fill="#0F1A2E" />
        ))}
        <path d={TOTEM_BLOOD_PATH} fill="#B8220E" />
      </svg>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span
          className="font-rga-display"
          style={{
            fontWeight: 600,
            fontSize: 64,
            lineHeight: 1,
            color: "#0F1A2E",
            letterSpacing: "-0.01em",
          }}
        >
          {pct}
        </span>
        <span
          className="font-rga-display"
          style={{ fontWeight: 500, fontSize: 30, color: "#B8220E" }}
        >
          %
        </span>
      </div>
    </div>
  );
}
