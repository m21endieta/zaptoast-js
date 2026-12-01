import { Notification } from "../model/notification.js";
import { NotificationRepository } from "../model/notificationRepository.js";

interface CreateNotificationCommandArgs {
  readonly repository: NotificationRepository;
}

type CreateNotificationCommandResult = (notification: Notification) => Promise<void>;

interface CreateNotificationHandlerFunction {
  (args: CreateNotificationCommandArgs): CreateNotificationCommandResult;
}

const createNotificationHandler: CreateNotificationHandlerFunction =
  ({ repository }) =>
  async (notification) => {
    await repository.createNotification(notification);
  };

export { createNotificationHandler };
