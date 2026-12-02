import type { Notification } from "@zaptoastjs/core";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { notificationStore } from "./notificationStore";
import type { NotificationStore } from "./notificationStore";

const clearNotifications = async (store: NotificationStore): Promise<void> => {
  await store.refresh();

  for (const notification of store.getSnapshot()) {
    await store.removeNotification(notification.id);
  }
};

const createNotification = (overrides: Partial<Notification> = {}): Notification => ({
  aggregateId: "n1",
  level: "INFO",
  content: "hello",
  timestamp: 1,
  ...overrides,
});

describe("notificationStore", () => {
  let store: NotificationStore;

  beforeEach(async () => {
    store = notificationStore();
    await clearNotifications(store);
  });

  it("starts with an empty list after refreshing", async () => {
    await store.refresh();

    expect(store.getSnapshot()).toEqual([]);
  });

  it("creates notifications and exposes them in the snapshot", async () => {
    await store.createNotification(createNotification());

    expect(store.getSnapshot()).toEqual([{ id: "n1", level: "INFO", content: "hello", timestamp: 1 }]);
  });

  it("removes notifications and updates the snapshot", async () => {
    await store.createNotification(createNotification());
    await store.removeNotification("n1");

    expect(store.getSnapshot()).toEqual([]);
  });

  it("notifies subscribers when the store refreshes", async () => {
    const listener = vi.fn<() => void>();

    store.subscribe(listener);
    await store.refresh();

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("stops notifying after unsubscribing", async () => {
    const listener = vi.fn<() => void>();
    const unsubscribe = store.subscribe(listener);

    unsubscribe();
    await store.refresh();

    expect(listener).not.toHaveBeenCalled();
  });

  it("notifies subscribers when notifications are created and removed", async () => {
    const listener = vi.fn<() => void>();

    store.subscribe(listener);
    await store.createNotification(createNotification());
    await store.removeNotification("n1");

    expect(listener).toHaveBeenCalledTimes(2);
  });
});
