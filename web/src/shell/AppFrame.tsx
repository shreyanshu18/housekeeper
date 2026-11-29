import { useEffect, useState, type ReactNode } from "react";

/** The design's screen width. Screens are authored at this size and scaled down on narrow phones. */
export const DESIGN_WIDTH = 390;

/**
 * Presents each screen at the design's phone size, centred on larger screens. On phones
 * narrower than the design, the whole screen is scaled to fit, so nothing scrolls
 * sideways and the layout keeps its proportions.
 */
export function AppFrame({ children }: { readonly children: ReactNode }) {
  const [scale, setScale] = useState(() => scaleFor(window.innerWidth));

  useEffect(() => {
    const update = () => setScale(scaleFor(window.innerWidth));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="app-frame">
      <main className="app-screen" style={scale < 1 ? { zoom: scale } : undefined}>
        {children}
      </main>
    </div>
  );
}

/** 1 on anything at least as wide as the design; otherwise the fraction that fits. */
export function scaleFor(viewportWidth: number): number {
  return Math.min(1, viewportWidth / DESIGN_WIDTH);
}
