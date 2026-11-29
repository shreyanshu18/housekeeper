import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { generatedScreens } from "./design/generated";
import AccountScreen from "./screens/AccountScreen";
import InvitePage from "./screens/InvitePage";
import JoinPage from "./screens/JoinPage";
import NotFoundScreen from "./screens/NotFoundScreen";
import SignInScreen from "./screens/SignInScreen";
import SignUpScreen from "./screens/SignUpScreen";
import { overrides } from "./screens/overrides";
import { AppFrame } from "./shell/AppFrame";
import { RequireAuth } from "./shell/RequireAuth";

/** Pages anyone can open without an account. Everything else needs one. */
const PUBLIC_PATHS = new Set(["/", "/account/sign-up", "/account/sign-in"]);
const PUBLIC_PREFIXES = ["/onboarding/", "/invite/", "/states/"];

function isPublic(path: string): boolean {
  return PUBLIC_PATHS.has(path) || PUBLIC_PREFIXES.some((prefix) => path.startsWith(prefix));
}

/**
 * Every design screen is routed. A screen with a hand-written override (for live data
 * and actions) renders the override; the rest render the design as generated. Each
 * screen loads on first visit. Pages that need an account are wrapped in RequireAuth.
 */
export default function App() {
  return (
    <AppFrame>
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Routes>
            {generatedScreens.map(({ path, Component }) => {
              const Override = overrides[path];
              const page = Override ? <Override /> : <Component />;
              return <Route key={path} path={path} element={isPublic(path) ? page : <RequireAuth>{page}</RequireAuth>} />;
            })}
            <Route path="/i/:token" element={<InvitePage />} />
            <Route path="/join/:token" element={<JoinPage />} />
            <Route path="/account/sign-up" element={<SignUpScreen />} />
            <Route path="/account/sign-in" element={<SignInScreen />} />
            <Route path="/account" element={<RequireAuth><AccountScreen /></RequireAuth>} />
            <Route path="*" element={<NotFoundScreen />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppFrame>
  );
}
