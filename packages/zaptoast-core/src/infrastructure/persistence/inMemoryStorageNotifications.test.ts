import { describe, expect, it } from "vitest";

import { inMemoryStorageNotifications } from "./inMemoryStorageNotifications.js";
import type { NotificationDto } from "./notificationDto.js";

const notification: NotificationDto = {
  aggregateId: "notification-1",
  level: "INFO",
  content: "Hello",
};

describe("inMemoryStorageNotifications", () => {
  it("creates an in-memory notification storage", async () => {
    const storage = inMemoryStorageNotifications();

    await storage.write({ key: notification.aggregateId, value: notification });

    expect(await storage.list()).toEqual([notification]);
  });
});
