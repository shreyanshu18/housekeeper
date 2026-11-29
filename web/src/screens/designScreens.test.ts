import { describe, expect, it } from "vitest";
import type { Task } from "../domain/task";
import { usuallyHandles } from "./FamilyScreen";
import { namesFrom, speakerFrom } from "./OnboardingScreens";
import { hourLabel } from "./SettingsScreen";

function task(title: string, owner: string, createdAt: number): Task {
  return { id: title, title, owner, dueAt: null, doneAt: null, createdAt, repeat: "none" };
}

describe("family from one sentence", () => {
  it("finds every name and who is speaking", () => {
    const sentence = "I'm Papa. Mum, Rohan and Dadi live with me";
    expect(namesFrom(sentence)).toEqual(["Papa", "Mum", "Rohan", "Dadi"]);
    expect(speakerFrom(sentence)).toBe("Papa");
  });

  it("knows nobody is speaking when no one says I'm", () => {
    expect(speakerFrom("Mum and Rohan")).toBeNull();
  });
});

describe("what each person usually handles", () => {
  it("lists the last two different things, newest first", () => {
    const tasks = [task("Buy milk", "Rohan", 1), task("Pay the gas bill", "Rohan", 3), task("Buy milk", "Rohan", 2), task("Medicine", "Mum", 4)];
    expect(usuallyHandles("Rohan", tasks)).toBe("Pay the gas bill, Buy milk");
  });

  it("says nothing yet for someone with no tasks", () => {
    expect(usuallyHandles("Dadi", [])).toBe("Nothing yet");
  });
});

describe("hourLabel", () => {
  it("writes a clock time as the design does", () => {
    expect(hourLabel("22:00")).toBe("10 PM");
    expect(hourLabel("07:00")).toBe("7 AM");
    expect(hourLabel("00:00")).toBe("12 AM");
    expect(hourLabel("12:00")).toBe("12 PM");
  });
});
