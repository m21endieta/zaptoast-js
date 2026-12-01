import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import type { NotificationRepository } from "../model/notificationRepository.js";
import { removeNotificationHandler } from "./removeNotification.js";

describe("removeNotificationHandler", () => {
  it("removes a notification through the repository", async () => {
    const repository = mockDeep<NotificationRepository>();

    await removeNotificationHandler({ repository })("notification-1");

    expect(repository.removeNotification).toHaveBeenCalledWith("notification-1");
  });
});
