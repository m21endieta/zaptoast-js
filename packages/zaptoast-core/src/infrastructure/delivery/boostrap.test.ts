import { describe, expect, it } from "vitest";

import { Notification } from "../../domain/model/notification";
import { NotificationLevel } from "../../projection/model/notification";
import { bootstrap } from "./boostrap";

const notification: Notification = {
  aggregateId: "notification-1",
  level: "INFO",
  content: "Hello",
  timestamp: Date.now(),
};

describe("bootstrap", () => {
  it("wires the command and projection use cases to the same storage", async () => {
    const { listNotifications, createNotification, removeNotification } = bootstrap();

    await createNotification(notification);

    await expect(listNotifications()).resolves.toEqual([
      {
        id: notification.aggregateId,
        level: NotificationLevel.INFO,
        content: notification.content,
        timestamp: notification.timestamp,
      },
    ]);

    await removeNotification(notification.aggregateId);

    await expect(listNotifications()).resolves.toEqual([]);
  });
});
