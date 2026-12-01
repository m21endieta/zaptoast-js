import type { StorageFunction } from "@zaptoastjs/storage";

import { Notification } from "../../../domain/model/notification.js";
import { NotificationDto } from "../../persistence/notificationDto.js";

interface ToDtoFunction {
  (notification: Notification): NotificationDto;
}

const toDto: ToDtoFunction = (notification) => ({
  aggregateId: notification.aggregateId,
  level: notification.level,
  content: notification.content,
  timestamp: notification.timestamp,
});

interface StorageCreateNotificationArgs {
  readonly storage: StorageFunction<NotificationDto>;
}

type StorageCreateNotificationResult = (notification: Notification) => Promise<void>;

interface StorageCreateNotificationFunction {
  (args: StorageCreateNotificationArgs): StorageCreateNotificationResult;
}

const StorageCreateNotification: StorageCreateNotificationFunction =
  ({ storage }) =>
  async (notification) => {
    await storage.write({ key: notification.aggregateId, value: toDto(notification) });
  };

export { StorageCreateNotification };
