import type { ReactNode } from "react";

/**
 * Presents each screen at the design's phone size, centred on larger screens and
 * full width on phones. Screens are never scaled, so they keep their exact layout.
 */
export function AppFrame({ children }: { readonly children: ReactNode }) {
  return (
    <div className="app-frame">
      <main className="app-screen">{children}</main>
    </div>
  );
}
