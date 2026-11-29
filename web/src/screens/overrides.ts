import type { ComponentType } from "react";
import BoardScreen from "./BoardScreen";
import DeleteScreen from "./DeleteScreen";
import RepeatScreen from "./RepeatScreen";
import SavedScreen from "./SavedScreen";
import SpeakScreen from "./SpeakScreen";
import TaskScreen from "./TaskScreen";
import TypeScreen from "./TypeScreen";
import WorkingScreen from "./WorkingScreen";

/**
 * Screens that show live data or respond to input. Every other route renders
 * the design exactly as generated from design-source/.
 */
export const overrides: Readonly<Record<string, ComponentType>> = {
  "/board": BoardScreen,
  "/speak": SpeakScreen,
  "/speak/working": WorkingScreen,
  "/speak/saved": SavedScreen,
  "/type": TypeScreen,
  "/task": TaskScreen,
  "/task/delete": DeleteScreen,
  "/task/repeat": RepeatScreen,
};
