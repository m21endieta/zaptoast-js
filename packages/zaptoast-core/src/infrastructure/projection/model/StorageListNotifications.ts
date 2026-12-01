import type { StorageFunction } from "@zaptoastjs/storage";
import { NotificationDto } from "../../persistence/notificationDto.js";
import { NotificationLevel, NotificationProjection } from "../../../projection/model/notification.js";
import { NotificationView } from "../../../projection/model/notificationView.js";

interface ToProjectionFunction {
  (dto: NotificationDto): NotificationProjection;
}

const toProjection: ToProjectionFunction = (dto) => ({
  id: dto.aggregateId,
  level: dto.level as NotificationLevel,
  content: dto.content,
  timestamp: dto.timestamp,
});

interface StorageListNotificationsFunctionArgs {
  readonly storage: StorageFunction<NotificationDto>;
}

type StorageListNotificationsFunctionResult = () => Promise<NotificationProjection[]>;

interface StorageListNotificationsFunction {
  (args: StorageListNotificationsFunctionArgs): StorageListNotificationsFunctionResult;
}

const storageListotifications: StorageListNotificationsFunction =
  ({ storage }) =>
  async () => {
    const notificationdtos = await storage.list();
    return notificationdtos.map(toProjection);
  };

interface NotificationViewFunctionArgs {
  readonly storage: StorageFunction<NotificationDto>;
}

interface NotificationViewFunction {
  (args: NotificationViewFunctionArgs): NotificationView;
}

const notificationView: NotificationViewFunction = ({ storage }) => ({
  listNotifications: storageListotifications({ storage }),
});

export { notificationView };
