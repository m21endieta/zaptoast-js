import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import type { Notification } from "../model/notification.js";
import type { NotificationRepository } from "../model/notificationRepository";
import { createNotificationHandler } from "./createNotification";

const notification: Notification = {
  aggregateId: "notification-1",
  level: "INFO",
  content: "Hello",
  timestamp: Date.now(),
};

describe("createNotificationHandler", () => {
  it("creates a notification through the repository", async () => {
    const repository = mockDeep<NotificationRepository>();

    await createNotificationHandler({ repository })(notification);

    expect(repository.createNotification).toHaveBeenCalledWith(notification);
  });
});
