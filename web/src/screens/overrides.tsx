import { lazy, type ComponentType } from "react";
import { Navigate } from "react-router-dom";

/**
 * Each live screen loads the first time it is opened, with the design screen it is built
 * on, so the first download holds only the app shell.
 */
const BoardScreen = lazy(() => import("./BoardScreen"));
const ClarifyScreen = lazy(() => import("./ClarifyScreen"));
const DeleteScreen = lazy(() => import("./DeleteScreen"));
const FamilyScreen = lazy(() => import("./FamilyScreen"));
const FamilyIntroScreen = lazy(() => import("./OnboardingScreens").then((module) => ({ default: module.FamilyIntroScreen })));
const FamilyConfirmScreen = lazy(() => import("./OnboardingScreens").then((module) => ({ default: module.FamilyConfirmScreen })));
const InviteAutoScreen = lazy(() => import("./InviteScreen"));
const LanguageScreen = lazy(() => import("./LanguageScreen"));
const MicPrimerScreen = lazy(() => import("./MicPrimerScreen"));
const MicBlockedScreen = lazy(() => import("./MicBlockedScreen"));
const ReminderScreen = lazy(() => import("./ReminderScreen"));
const RepeatScreen = lazy(() => import("./RepeatScreen"));
const SavedScreen = lazy(() => import("./SavedScreen"));
const SettingsScreen = lazy(() => import("./SettingsScreen"));
const SpeakScreen = lazy(() => import("./SpeakScreen"));
const SuggestionScreen = lazy(() => import("./SuggestionScreen"));
const SummaryScreen = lazy(() => import("./SummaryScreen"));
const TaskScreen = lazy(() => import("./TaskScreen"));
const TypeScreen = lazy(() => import("./TypeScreen"));
const WeekScreen = lazy(() => import("./WeekScreen"));
const WelcomeScreen = lazy(() => import("./WelcomeScreen"));
const WorkingScreen = lazy(() => import("./WorkingScreen"));

/** Sends a screen that has no place in the app to the start, so no sample content is ever shown. */
const toStart: ComponentType = () => <Navigate to="/" replace />;

/**
 * Screens that show real data or respond to input. Every other route renders the
 * design as generated, for screens that are only a design view.
 */
export const overrides: Readonly<Record<string, ComponentType>> = {
  "/": WelcomeScreen,
  "/board": BoardScreen,
  "/board/saved": () => <Navigate to="/board" replace />,
  "/speak": SpeakScreen,
  "/speak/working": WorkingScreen,
  "/speak/saved": SavedScreen,
  "/speak/clarify": ClarifyScreen,
  "/speak/fixed": () => <Navigate to="/speak" replace />,
  "/type": TypeScreen,
  "/task": TaskScreen,
  "/task/delete": DeleteScreen,
  "/task/repeat": RepeatScreen,
  "/week": WeekScreen,
  "/family": FamilyScreen,
  "/settings": SettingsScreen,
  "/settings/language": LanguageScreen,
  "/summary": SummaryScreen,
  "/reminder": ReminderScreen,
  "/suggestion": SuggestionScreen,
  "/onboarding/microphone": MicPrimerScreen,
  "/states/mic-blocked": MicBlockedScreen,
  "/onboarding/family": FamilyIntroScreen,
  "/onboarding/confirm": FamilyConfirmScreen,
  "/onboarding/invite": InviteAutoScreen,
  "/invite/message": toStart,
  "/invite/task": toStart,
  "/invite/reassigned": toStart,
  "/invite/done": toStart,
  "/invite/expired": toStart,
  // A design sample of the offline state; the board shows the real one.
  "/states/offline": () => <Navigate to="/board" replace />,
};
