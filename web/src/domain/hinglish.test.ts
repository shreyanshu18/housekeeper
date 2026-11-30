import { describe, expect, it } from "vitest";
import { hasHinglishTarget, refineHinglishTask } from "./hinglish";

const NOW = new Date(2026, 10, 29, 10, 0);
const OPTIONS = { now: NOW, knownNames: ["Papa", "Mum", "Rohan", "Dadi"], me: "Papa" };

describe("refineHinglishTask", () => {
  it("turns a Hinglish instruction for Dadi into a clear task assigned to Dadi", () => {
    expect(refineHinglishTask("Assign this to someone to do something like, 'Dadi ko bol do, khana banaya hai'", OPTIONS)).toEqual({
      title: "Cook food for Dadi",
      owner: "Dadi",
      dueAt: null,
    });
  });

  it("reads a Hindi evening time such as 9 baje raat", () => {
    const result = refineHinglishTask("Dadi ko khana banana hai 9 baje raat", OPTIONS);
    expect(result).toEqual({
      title: "Cook food for Dadi",
      owner: "Dadi",
      dueAt: new Date(2026, 10, 29, 21, 0).getTime(),
    });
  });

  it("leaves English sentences to the normal parser", () => {
    expect(refineHinglishTask("Remind Dadi to take her medicine", OPTIONS)).toBeNull();
  });

  it("does not assign to someone who is not in the family", () => {
    expect(refineHinglishTask("Stranger ko khana banana hai", OPTIONS)).toBeNull();
  });

  it("uses the object and verb to make a plain title", () => {
    expect(refineHinglishTask("Rohan ko doodh lana hai", OPTIONS)).toMatchObject({ title: "Bring milk for Rohan", owner: "Rohan" });
  });
});

describe("medicine a person takes", () => {
  it("names it as theirs, at the time said", () => {
    const result = refineHinglishTask("Dadi ko dawai leni hai 9 baje raat", OPTIONS);
    expect(result?.title).toBe("Dadi's medicine");
    expect(result?.owner).toBe("Dadi");
    expect(new Date(result?.dueAt ?? 0).getHours()).toBe(21);
  });

  it("reads it in Devanagari, and without a time", () => {
    expect(refineHinglishTask("दादी को दवाई लेनी है", OPTIONS)).toEqual({ title: "Dadi's medicine", owner: "Dadi", dueAt: null });
  });
});

describe("Devanagari and play instructions", () => {
  it("turns a Hindi sentence about Rohan going to play into a task for Rohan at 8", () => {
    expect(refineHinglishTask("Rohan को 8 बजे खेलने जाना है", OPTIONS)).toEqual({
      title: "Go to play for Rohan",
      owner: "Rohan",
      dueAt: new Date(2026, 10, 29, 20, 0).getTime(),
    });
  });

  it("gives the same result for the romanised form", () => {
    expect(refineHinglishTask("Rohan ko 8 baje khelne jana hai", OPTIONS)).toMatchObject({
      title: "Go to play for Rohan",
      owner: "Rohan",
    });
  });

  it("reads a Devanagari name and cooking instruction for Dadi", () => {
    expect(refineHinglishTask("दादी को खाना बनाना है", OPTIONS)).toMatchObject({ title: "Cook food for Dadi", owner: "Dadi" });
  });

  it("spots a Devanagari family member for the hasHinglishTarget check", () => {
    expect(hasHinglishTarget("रोहन को बुलाओ", ["Rohan"])).toBe(true);
  });
});

describe("hasHinglishTarget", () => {
  it("finds a family member addressed with ko", () => {
    expect(hasHinglishTarget("Mum ko bata do", ["Mum"])).toBe(true);
    expect(hasHinglishTarget("Assign this to Mum", ["Mum"])).toBe(false);
  });
});
