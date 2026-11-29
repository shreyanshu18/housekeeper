import { describe, expect, it } from "vitest";
import { needsMoreWords } from "./fragments";

describe("needsMoreWords", () => {
  it("holds a fragment that ends with a word that needs more after it", () => {
    expect(needsMoreWords("Tell Dadi to")).toBe(true);
    expect(needsMoreWords("take the medicine at")).toBe(true);
    expect(needsMoreWords("Dadi ko")).toBe(true);
  });

  it("holds a very short fragment", () => {
    expect(needsMoreWords("Papa")).toBe(true);
    expect(needsMoreWords("buy milk")).toBe(true);
  });

  it("does not hold a complete sentence", () => {
    expect(needsMoreWords("Mark buy milk done")).toBe(false);
    expect(needsMoreWords("Dadi ko khana banana hai 9 baje raat")).toBe(false);
    expect(needsMoreWords("Take the medicine at 9pm")).toBe(false);
  });

  it("does not hold empty text", () => {
    expect(needsMoreWords("   ")).toBe(false);
  });
});
