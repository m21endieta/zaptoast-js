import type { StorageFunction } from "@zaptoastjs/storage";

import { NotificationRepository } from "../../../domain/model/notificationRepository.js";
import { StorageCreateNotification } from "./StorageCreateNotification.js";
import { NotificationDto } from "../../persistence/notificationDto.js";
import { StorageRemoveNotification } from "./StorageRemoveNotification.js";

interface StorageNotificationRepositoryArgs {
  readonly storage: StorageFunction<NotificationDto>;
}

interface StorageNotificationRepositoryFunction {
  (args: StorageNotificationRepositoryArgs): NotificationRepository;
}

const storageNotificationRepository: StorageNotificationRepositoryFunction = ({ storage }) => ({
  createNotification: StorageCreateNotification({ storage }),
  removeNotification: StorageRemoveNotification({ storage }),
});

export { storageNotificationRepository };
