import type { StorageFunction } from "@zaptoastjs/storage";

import { NotificationDto } from "../../persistence/notificationDto.js";

interface StorageRemoveNotificationArgs {
  readonly storage: StorageFunction<NotificationDto>;
}

type StorageRemoveNotificationResult = (notificationId: string) => Promise<void>;

interface StorageRemoveNotificationFunction {
  (args: StorageRemoveNotificationArgs): StorageRemoveNotificationResult;
}

const StorageRemoveNotification: StorageRemoveNotificationFunction =
  ({ storage }) =>
  async (notificationId) => {
    await storage.remove(notificationId);
  };

export { StorageRemoveNotification };
