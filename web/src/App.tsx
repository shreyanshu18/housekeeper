import { Route, Routes } from "react-router-dom";
import { generatedScreens } from "./design/generated";
import AccountScreen from "./screens/AccountScreen";
import { overrides } from "./screens/overrides";
import { AppFrame } from "./shell/AppFrame";

/**
 * Every design screen is routed. A screen with a hand-written override (for
 * live data and actions) renders the override; all others render the design as
 * generated, so their look stays exactly as in the design.
 */
export default function App() {
  return (
    <AppFrame>
      <Routes>
        {generatedScreens.map(({ path, title, Component }) => {
          const Override = overrides[path];
          return (
            <Route
              key={path}
              path={path}
              element={Override ? <Override /> : <Component />}
              handle={{ title }}
            />
          );
        })}
        {/* Not in the design: an optional account, reached from the Board heading. */}
        <Route path="/account" element={<AccountScreen />} />
      </Routes>
    </AppFrame>
  );
}
