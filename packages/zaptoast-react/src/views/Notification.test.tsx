import type { NotificationProjection } from "@zaptoastjs/core";
import { fireEvent, render, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useListNotification } from "../behaviors/useListNotifications";
import { useRemoveNotification } from "../behaviors/useRemoveNotification";
import { Notification } from "./Notification";
import { NOTIFICATION_POSITION } from "./notificationPosition";

vi.mock("../behaviors/useListNotifications", () => ({
  useListNotification: vi.fn<() => NotificationProjection[]>(),
}));

vi.mock("../behaviors/useRemoveNotification", () => ({
  useRemoveNotification: vi.fn<() => (notificationId: string) => Promise<void>>(),
}));

const level = (value: "INFO" | "SUCCESS" | "ERROR"): NotificationProjection["level"] =>
  value as NotificationProjection["level"];

const projection = (overrides: Partial<NotificationProjection> = {}): NotificationProjection => ({
  id: "n1",
  level: level("INFO"),
  content: "Hello",
  timestamp: 0,
  ...overrides,
});

describe("Notification", () => {
  const removeNotification = vi.fn<(notificationId: string) => Promise<void>>();

  beforeEach(() => {
    vi.mocked(useRemoveNotification).mockReturnValue(removeNotification);
    vi.mocked(useListNotification).mockReturnValue([]);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders notifications inside the default bottom-left stack", () => {
    vi.mocked(useListNotification).mockReturnValue([
      projection({ id: "n1", content: "First" }),
      projection({ id: "n2", level: level("SUCCESS"), content: "Second" }),
    ]);

    const { container } = render(<Notification />);

    expect(container.firstElementChild?.className).toBe("stack stack--bottom-left");
    expect(within(container).getByText("First")).toBeTruthy();
    expect(within(container).getByText("Second")).toBeTruthy();
    expect(within(container).getAllByRole("button", { name: "Close notification" })).toHaveLength(2);
  });

  it("applies the requested position", () => {
    const { container } = render(<Notification position={NOTIFICATION_POSITION.TOP_RIGHT} />);

    expect(container.firstElementChild?.className).toBe("stack stack--top-right");
  });

  it("removes a notification when its close button is clicked", () => {
    vi.mocked(useListNotification).mockReturnValue([projection({ id: "n1" })]);

    const { container } = render(<Notification />);

    fireEvent.click(within(container).getByRole("button", { name: "Close notification" }));

    expect(removeNotification).toHaveBeenCalledWith("n1");
  });

  it("does not schedule removals when hasTimeout is false", () => {
    vi.useFakeTimers();
    vi.mocked(useListNotification).mockReturnValue([projection({ timestamp: 1_000 })]);

    render(<Notification />);
    vi.advanceTimersByTime(10_000);

    expect(removeNotification).not.toHaveBeenCalled();
  });

  it("removes a notification when its timeout expires", () => {
    vi.useFakeTimers();
    vi.setSystemTime(10_000);
    vi.mocked(useListNotification).mockReturnValue([projection({ id: "n1", timestamp: 8_000 })]);

    render(<Notification hasTimeout timeout={5_000} />);

    vi.advanceTimersByTime(2_999);
    expect(removeNotification).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(removeNotification).toHaveBeenCalledWith("n1");
  });

  it("removes notifications that are already past their timeout", () => {
    vi.useFakeTimers();
    vi.setSystemTime(10_000);
    vi.mocked(useListNotification).mockReturnValue([projection({ id: "n1", timestamp: 1_000 })]);

    render(<Notification hasTimeout timeout={5_000} />);
    vi.advanceTimersByTime(1);

    expect(removeNotification).toHaveBeenCalledWith("n1");
  });

  it("clears pending timers when unmounted", () => {
    vi.useFakeTimers();
    vi.setSystemTime(10_000);
    vi.mocked(useListNotification).mockReturnValue([projection({ id: "n1", timestamp: 8_000 })]);

    const { unmount } = render(<Notification hasTimeout timeout={5_000} />);
    unmount();
    vi.advanceTimersByTime(5_000);

    expect(removeNotification).not.toHaveBeenCalled();
  });
});
