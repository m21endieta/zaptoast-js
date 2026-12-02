import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useCreateNotification } from "./useCreateNotification";
import { useListNotification } from "./useListNotifications";
import { useRemoveNotification } from "./useRemoveNotification";

describe("notification hooks", () => {
  it("refreshes the list when a notification is created and removed", async () => {
    const { result } = renderHook(() => ({
      list: useListNotification(),
      create: useCreateNotification(),
      remove: useRemoveNotification(),
    }));

    await act(async () => {});
    expect(result.current.list).toEqual([]);

    await act(async () => {
      await result.current.create({ aggregateId: "n1", level: "INFO", content: "hello", timestamp: 1 });
    });

    expect(result.current.list).toEqual([{ id: "n1", level: "INFO", content: "hello", timestamp: 1 }]);

    await act(async () => {
      await result.current.remove("n1");
    });

    expect(result.current.list).toEqual([]);
  });
});
