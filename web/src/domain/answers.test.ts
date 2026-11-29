import { describe, expect, it } from "vitest";
import { classifyAnswer } from "./answers";

const FAMILY = ["Papa", "Mum", "Rohan", "Dadi"];

describe("classifyAnswer", () => {
  it("hears yes in English and Hinglish", () => {
    for (const said of ["Yes", "yes, delete", "Yeah book it", "haan", "theek hai", "OK"]) {
      expect(classifyAnswer(said, FAMILY)).toEqual({ kind: "yes" });
    }
  });

  it("hears no, including 'keep it' and 'not now'", () => {
    for (const said of ["No", "keep it", "not now", "nahi", "no, don't delete"]) {
      expect(classifyAnswer(said, FAMILY)).toEqual({ kind: "no" });
    }
  });

  it("takes a family member's name, or an everyday word for them, as the answer", () => {
    expect(classifyAnswer("give it to Mum", FAMILY)).toEqual({ kind: "name", name: "Mum" });
    expect(classifyAnswer("dad", FAMILY)).toEqual({ kind: "name", name: "Papa" });
  });

  it("does not guess at anything else", () => {
    expect(classifyAnswer("what time is it", FAMILY)).toEqual({ kind: "unknown" });
    expect(classifyAnswer("   ", FAMILY)).toEqual({ kind: "unknown" });
  });
});
