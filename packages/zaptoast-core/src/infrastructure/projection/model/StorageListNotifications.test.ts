import type { StorageFunction } from "@zaptoastjs/storage";
import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import { NotificationLevel } from "../../../projection/model/notification.js";
import type { NotificationDto } from "../../persistence/notificationDto.js";
import { notificationView } from "./StorageListNotifications.js";

const notification: NotificationDto = {
  aggregateId: "notification-1",
  level: NotificationLevel.INFO,
  content: "Hello",
  timestamp: Date.now(),
};

describe("notificationView", () => {
  it("maps stored notifications to projections", async () => {
    const storage = mockDeep<StorageFunction<NotificationDto>>();
    storage.list.mockReturnValue([notification]);

    const view = notificationView({ storage });

    await expect(view.listNotifications()).resolves.toEqual([
      {
        id: notification.aggregateId,
        level: NotificationLevel.INFO,
        content: notification.content,
      },
    ]);

    expect(storage.list).toHaveBeenCalledTimes(1);
  });
});
