import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/** The design's screen width. Screens are authored at this size and scaled down on narrow phones. */
export const DESIGN_WIDTH = 390;

/**
 * Presents each screen at the design's width, centred on larger screens and as tall as the
 * window, so each screen's content can scroll. On phones narrower than the design, the whole
 * screen is scaled to fit, so nothing scrolls sideways and the layout keeps its proportions.
 */
export function AppFrame({ children }: { readonly children: ReactNode }) {
  const [size, setSize] = useState(readSize);

  useEffect(() => {
    const update = () => setSize(readSize());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const style = {
    "--screen-height": `${screenHeightFor(size.width, size.height)}px`,
    ...(size.scale < 1 ? { zoom: size.scale } : {}),
  } as CSSProperties;

  return (
    <div className="app-frame">
      <main className="app-screen" style={style}>
        {children}
      </main>
    </div>
  );
}

function readSize() {
  return { width: window.innerWidth, height: window.innerHeight, scale: scaleFor(window.innerWidth) };
}

/** Phones narrower than this show the screen edge to edge, with no frame around it. */
const PHONE_WIDTH = 430;
/** Space above and below the framed screen on larger windows. */
const FRAME_MARGIN = 48;

/**
 * The height of a screen, in the design's pixels: the whole window on a phone (before
 * scaling), and up to the design's 844 inside the frame on larger windows.
 */
export function screenHeightFor(viewportWidth: number, viewportHeight: number): number {
  if (viewportWidth <= PHONE_WIDTH) {
    return Math.round(viewportHeight / scaleFor(viewportWidth));
  }
  return Math.max(560, Math.min(844, viewportHeight - FRAME_MARGIN));
}

/** 1 on anything at least as wide as the design; otherwise the fraction that fits. */
export function scaleFor(viewportWidth: number): number {
  return Math.min(1, viewportWidth / DESIGN_WIDTH);
}
