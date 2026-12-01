import { NotificationRepository } from "../model/notificationRepository.js";

interface RemoveNotificationCommandArgs {
  readonly repository: NotificationRepository;
}

type RemoveNotificationCommandResult = (notificationId: string) => Promise<void>;

interface RemoveNotificationHandlerFunction {
  (args: RemoveNotificationCommandArgs): RemoveNotificationCommandResult;
}

const removeNotificationHandler: RemoveNotificationHandlerFunction =
  ({ repository }) =>
  async (notificationId) => {
    await repository.removeNotification(notificationId);
  };

export { removeNotificationHandler };
