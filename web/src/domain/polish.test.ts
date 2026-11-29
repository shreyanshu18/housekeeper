import { describe, expect, it } from "vitest";
import { polishUtterance } from "./polish";

describe("polishUtterance", () => {
  it("drops spoken fillers and writes the time as 7pm", () => {
    expect(polishUtterance("um, okay so remind Rohan to buy milk at 7 p.m.")).toBe("Remind Rohan to buy milk at 7pm");
  });

  it("tidies spacing and capitalises the start", () => {
    expect(polishUtterance("  buy   bread ,  and eggs  ")).toBe("Buy bread, and eggs");
  });

  it("keeps names and ordinary words unchanged", () => {
    expect(polishUtterance("Dadi ko khana banana hai 9 baje raat")).toBe("Dadi ko khana banana hai 9 baje raat");
    expect(polishUtterance("I am going to the market")).toBe("I am going to the market");
  });

  it("drops a final full stop so commands still match", () => {
    expect(polishUtterance("Mark buy milk done.")).toBe("Mark buy milk done");
  });

  it("returns an empty string for silence", () => {
    expect(polishUtterance("   ")).toBe("");
    expect(polishUtterance("um")).toBe("");
  });
});


