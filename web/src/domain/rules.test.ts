import { describe, expect, it } from "vitest";
import { mergeRules, ownerByRule, parseRule } from "./rules";

describe("parseRule", () => {
  it("hears the ways of teaching a rule", () => {
    for (const said of [
      "From now on, Rohan does the milk.",
      "Rohan handles the milk from now on",
      "From now on give the milk to Rohan",
      "Give the milk to Rohan from now on",
    ]) {
      expect(parseRule(said)).toEqual({ spokenOwner: "Rohan", words: "milk" });
    }
  });

  it("leaves ordinary sentences alone", () => {
    expect(parseRule("Rohan does the milk")).toBeNull();
    expect(parseRule("Give the milk to Rohan")).toBeNull();
  });
});

describe("ownerByRule", () => {
  const rules = [
    { words: "milk", owner: "Rohan", at: 1 },
    { words: "gas bill", owner: "Mum", at: 2 },
  ];

  it("matches a task that mentions the thing", () => {
    expect(ownerByRule("Buy milk", rules)).toBe("Rohan");
    expect(ownerByRule("Pay the gas bills", rules)).toBe("Mum");
    expect(ownerByRule("Pay the electricity bill", rules)).toBeNull();
  });

  it("keeps the newest rule for the same thing", () => {
    const merged = mergeRules(rules, [{ words: "milk", owner: "Papa", at: 5 }]);
    expect(ownerByRule("Buy milk", merged)).toBe("Papa");
    expect(merged).toHaveLength(2);
  });
});
