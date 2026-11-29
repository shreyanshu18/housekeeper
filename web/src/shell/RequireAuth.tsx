import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../store/auth";

/**
 * Guards every page that needs an account. A signed-out visitor is sent to sign-in,
 * and comes back to the page they asked for afterwards.
 */
export function RequireAuth({ children }: { readonly children: ReactNode }) {
  const { ready, session } = useAuth();
  const location = useLocation();

  if (!ready) {
    return null;
  }
  if (session === null) {
    const next = encodeURIComponent(`${location.pathname}${location.search}`);
    return <Navigate to={`/account/sign-in?next=${next}`} replace />;
  }
  return <>{children}</>;
}
