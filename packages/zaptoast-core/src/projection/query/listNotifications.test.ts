import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import { NotificationLevel } from "../model/notification.js";
import type { NotificationProjection } from "../model/notification.js";
import type { NotificationView } from "../model/notificationView.js";
import { listNotificationsHandler } from "./listNotifications.js";

const notifications: NotificationProjection[] = [
  {
    id: "notification-1",
    level: NotificationLevel.INFO,
    content: "Hello",
    timestamp: Date.now(),
  },
];

describe("listNotificationsHandler", () => {
  it("lists the notifications from the view", async () => {
    const view = mockDeep<NotificationView>();
    view.listNotifications.mockResolvedValue(notifications);

    await expect(listNotificationsHandler({ view })()).resolves.toEqual(notifications);

    expect(view.listNotifications).toHaveBeenCalledTimes(1);
  });
});
