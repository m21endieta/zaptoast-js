import type { Notification } from "@zaptoastjs/core";
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { store } from "./notificationStore";
import { useCreateNotification } from "./useCreateNotification";

const createNotification = (overrides: Partial<Notification> = {}): Notification => ({
  aggregateId: "n1",
  level: "INFO",
  content: "hello",
  timestamp: 1,
  ...overrides,
});

describe("useCreateNotification", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("delegates to the store preserving the provided timestamp", async () => {
    const create = vi.spyOn(store, "createNotification").mockResolvedValue(undefined);
    const { result } = renderHook(() => useCreateNotification());
    const notification = createNotification();

    await act(async () => {
      await result.current(notification);
    });

    expect(create).toHaveBeenCalledWith(notification);
  });

  it("defaults the timestamp to the current time when it is missing", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"));

    const create = vi.spyOn(store, "createNotification").mockResolvedValue(undefined);
    const { result } = renderHook(() => useCreateNotification());
    const notification = createNotification({ timestamp: undefined as unknown as number });

    await act(async () => {
      await result.current(notification);
    });

    expect(create).toHaveBeenCalledWith({
      ...notification,
      timestamp: new Date("2026-01-01T00:00:00.000Z").getTime(),
    });
  });
});
