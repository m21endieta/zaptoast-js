import type { StorageFunction } from "@zaptoastjs/storage";
import { describe, expect, it } from "vitest";
import { mockDeep } from "vitest-mock-extended";

import type { NotificationDto } from "../../persistence/notificationDto.js";
import { StorageRemoveNotification } from "./StorageRemoveNotification.js";

describe("StorageRemoveNotification", () => {
  it("removes the notification from storage", async () => {
    const storage = mockDeep<StorageFunction<NotificationDto>>();

    await StorageRemoveNotification({ storage })("notification-1");

    expect(storage.remove).toHaveBeenCalledWith("notification-1");
  });
});
