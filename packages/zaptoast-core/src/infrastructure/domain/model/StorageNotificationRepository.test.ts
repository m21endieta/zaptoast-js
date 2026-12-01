import type { StorageFunction } from "@zaptoastjs/storage";
import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import type { Notification } from "../../../domain/model/notification";
import type { NotificationDto } from "../../persistence/notificationDto";
import { storageNotificationRepository } from "./StorageNotificationRepository";

const notification: Notification = {
  aggregateId: "notification-1",
  level: "INFO",
  content: "Hello",
  timestamp: Date.now(),
};

describe("storageNotificationRepository", () => {
  it("creates a notification through storage", async () => {
    const storage = mockDeep<StorageFunction<NotificationDto>>();
    const repository = storageNotificationRepository({ storage });

    await repository.createNotification(notification);

    expect(storage.write).toHaveBeenCalledWith({
      key: notification.aggregateId,
      value: notification,
    });
  });

  it("removes a notification through storage", async () => {
    const storage = mockDeep<StorageFunction<NotificationDto>>();
    const repository = storageNotificationRepository({ storage });

    await repository.removeNotification(notification.aggregateId);

    expect(storage.remove).toHaveBeenCalledWith(notification.aggregateId);
  });
});
