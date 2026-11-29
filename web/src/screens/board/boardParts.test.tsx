// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DesignSwitch, DesignTaskCard } from "../designBits";
import { UndoBar, useCountdown } from "./UndoBar";
import { WeekStrip } from "./WeekStrip";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("WeekStrip", () => {
  function renderStrip(day: string, today: string, onChange = vi.fn()) {
    render(
      <MemoryRouter>
        <WeekStrip day={day} today={today} hasTasks={(key) => key === "2026-12-02"} onChange={onChange} />
      </MemoryRouter>,
    );
    return onChange;
  }

  it("shows the week of the chosen day with its month and a dot for busy days", () => {
    renderStrip("2026-11-30", "2026-11-30");
    expect(screen.getByText("November – December 2026")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Mon 30, today" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Wed 2, has tasks" })).toBeTruthy();
  });

  it("moves a week with the arrows and picks a day with a tap", () => {
    const onChange = renderStrip("2026-11-30", "2026-11-30");
    fireEvent.click(screen.getByRole("button", { name: "Next week" }));
    expect(onChange).toHaveBeenLastCalledWith("2026-12-07");
    fireEvent.click(screen.getByRole("button", { name: "Previous week" }));
    expect(onChange).toHaveBeenLastCalledWith("2026-11-23");
    fireEvent.click(screen.getByRole("button", { name: "Tue 1" }));
    expect(onChange).toHaveBeenLastCalledWith("2026-12-01");
  });

  it("offers a way back to today only from another week", () => {
    renderStrip("2026-11-30", "2026-11-30");
    expect(screen.queryByRole("button", { name: "Today" })).toBeNull();
    cleanup();
    const onChange = renderStrip("2026-12-09", "2026-11-30");
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    expect(onChange).toHaveBeenLastCalledWith("2026-11-30");
  });
});

describe("design pieces", () => {
  it("a task card marks the task done when its button is tapped", () => {
    const onToggle = vi.fn();
    render(
      <MemoryRouter>
        <DesignTaskCard task={{ id: "milk", title: "Buy milk", owner: "Rohan", doneAt: null }} when="7:00 PM" onToggle={onToggle} />
      </MemoryRouter>,
    );
    expect(screen.getByText("Buy milk")).toBeTruthy();
    expect(screen.getByText("7:00 PM")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark Buy milk done" }));
    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("a switch reports its state and asks for the opposite on a tap", () => {
    const onChange = vi.fn();
    render(<DesignSwitch label="Reminders" on onChange={onChange} />);
    const control = screen.getByRole("switch", { name: "Reminders" });
    expect(control.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(control);
    expect(onChange).toHaveBeenCalledWith(false);
  });
});

describe("undo bar", () => {
  function Countdown({ start }: { readonly start: number }) {
    const [left, stop] = useCountdown(start);
    return (
      <UndoBar title="Saved 1 task" line={`Undo in ${left} s`} onUndo={stop} />
    );
  }

  it("counts down each second and stops when Undo is tapped", () => {
    vi.useFakeTimers();
    render(<Countdown start={10} />);
    expect(screen.getByText("Undo in 10 s")).toBeTruthy();
    // Each second is scheduled after the screen updates, so time moves one second at a time.
    for (let second = 0; second < 3; second += 1) {
      act(() => {
        vi.advanceTimersByTime(1000);
      });
    }
    expect(screen.getByText("Undo in 7 s")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByText("Undo in 0 s")).toBeTruthy();
  });
});
