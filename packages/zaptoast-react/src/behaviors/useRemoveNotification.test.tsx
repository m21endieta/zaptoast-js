import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { store } from "./notificationStore";
import { useRemoveNotification } from "./useRemoveNotification";

describe("useRemoveNotification", () => {
  it("delegates to the store with the notification id", async () => {
    const remove = vi.spyOn(store, "removeNotification").mockResolvedValue(undefined);
    const { result } = renderHook(() => useRemoveNotification());

    await act(async () => {
      await result.current("n1");
    });

    expect(remove).toHaveBeenCalledWith("n1");
  });

  it("keeps the same callback between renders", () => {
    const { result, rerender } = renderHook(() => useRemoveNotification());
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });
});
