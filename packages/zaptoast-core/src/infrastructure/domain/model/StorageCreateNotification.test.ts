import type { StorageFunction } from "@zaptoastjs/storage";
import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import type { Notification } from "../../../domain/model/notification";
import type { NotificationDto } from "../../persistence/notificationDto";
import { StorageCreateNotification } from "./StorageCreateNotification";

const notification: Notification = {
  aggregateId: "notification-1",
  level: "INFO",
  content: "Hello",
  timestamp: Date.now(),
};

describe("StorageCreateNotification", () => {
  it("writes the notification to storage", async () => {
    const storage = mockDeep<StorageFunction<NotificationDto>>();

    await StorageCreateNotification({ storage })(notification);

    expect(storage.write).toHaveBeenCalledWith({
      key: notification.aggregateId,
      value: notification,
    });
  });
});
