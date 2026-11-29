import { describe, expect, it } from "vitest";
import { normaliseUsername, passwordProblem, usernameProblem } from "./accountRules";
import { safeNext } from "../screens/nextPath";

describe("account name rules", () => {
  it("treats names case-insensitively and trims spaces", () => {
    expect(normaliseUsername("  Sharma_Family ")).toBe("sharma_family");
  });

  it("accepts letters, numbers and underscores of 3 to 20 characters", () => {
    expect(usernameProblem("papa")).toBeNull();
    expect(usernameProblem("family_2026")).toBeNull();
    expect(usernameProblem("a".repeat(20))).toBeNull();
  });

  it("explains what is wrong with a name", () => {
    expect(usernameProblem("")).toMatch(/Choose a name/);
    expect(usernameProblem("ab")).toMatch(/3 to 20/);
    expect(usernameProblem("a".repeat(21))).toMatch(/3 to 20/);
    expect(usernameProblem("papa ji")).toMatch(/letters, numbers and underscores/);
    expect(usernameProblem("mum@home")).toMatch(/letters, numbers and underscores/);
  });
});

describe("password rules", () => {
  it("needs at least six characters and no more than 128", () => {
    expect(passwordProblem("12345")).toMatch(/at least 6/);
    expect(passwordProblem("123456")).toBeNull();
    expect(passwordProblem("x".repeat(129))).toMatch(/no more than 128/);
  });
});

describe("safeNext", () => {
  it("returns an in-app path", () => {
    expect(safeNext("/board", "/")).toBe("/board");
    expect(safeNext("/task?id=abc", "/")).toBe("/task?id=abc");
  });

  it("refuses other sites and missing values", () => {
    expect(safeNext("https://evil.example/", "/board")).toBe("/board");
    expect(safeNext("//evil.example", "/board")).toBe("/board");
    expect(safeNext(null, "/board")).toBe("/board");
  });
});
