import type { ComponentType } from "react";
import { Navigate } from "react-router-dom";
import BoardScreen from "./BoardScreen";
import ClarifyScreen from "./ClarifyScreen";
import DeleteScreen from "./DeleteScreen";
import FamilyScreen from "./FamilyScreen";
import { FamilyConfirmScreen, FamilyIntroScreen, InviteAutoScreen } from "./OnboardingScreens";
import ReminderScreen from "./ReminderScreen";
import RepeatScreen from "./RepeatScreen";
import SavedScreen from "./SavedScreen";
import SettingsScreen from "./SettingsScreen";
import LanguageScreen from "./LanguageScreen";
import SpeakScreen from "./SpeakScreen";
import SuggestionScreen from "./SuggestionScreen";
import SummaryScreen from "./SummaryScreen";
import TaskScreen from "./TaskScreen";
import TypeScreen from "./TypeScreen";
import WeekScreen from "./WeekScreen";
import WorkingScreen from "./WorkingScreen";

/** Sends a screen that has no place in the app to the start, so no sample content is ever shown. */
const toStart: ComponentType = () => <Navigate to="/" replace />;

/**
 * Screens that show real data or respond to input. Every other route renders the
 * design as generated, for screens that are only a design view.
 */
export const overrides: Readonly<Record<string, ComponentType>> = {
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
  "/onboarding/family": FamilyIntroScreen,
  "/onboarding/confirm": FamilyConfirmScreen,
  "/onboarding/invite": InviteAutoScreen,
  "/invite/message": toStart,
  "/invite/task": toStart,
  "/invite/reassigned": toStart,
  "/invite/done": toStart,
  "/invite/expired": toStart,
};
