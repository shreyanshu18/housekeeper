// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import axe from "axe-core";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";

/**
 * Every design screen, checked with axe for problems a screen reader or keyboard user
 * would hit. Colour contrast is left out: the simulated browser cannot measure it.
 */
const screens = import.meta.glob<{ default: ComponentType }>("./generated/*.tsx", { eager: true });

afterEach(() => cleanup());

describe("design screens are accessible", () => {
  for (const [file, module] of Object.entries(screens)) {
    const name = file.replace("./generated/", "").replace(".tsx", "");
    it(name, async () => {
      const Screen = module.default;
      const { container } = render(
        <MemoryRouter>
          <Screen />
        </MemoryRouter>,
      );
      const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
      const problems = result.violations.map((violation) => `${violation.id}: ${violation.nodes.length} × ${violation.help}`);
      expect(problems).toEqual([]);
    });
  }
});
