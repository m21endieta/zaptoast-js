import { createNotificationHandler } from "../../domain/command/createNotification.js";
import { removeNotificationHandler } from "../../domain/command/removeNotification.js";
import { listNotificationsHandler } from "../../projection/query/listNotifications.js";
import { storageNotificationRepository } from "../domain/model/StorageNotificationRepository.js";
import { inMemoryStorageNotifications } from "../persistence/inMemoryStorageNotifications.js";
import { notificationView } from "../projection/model/StorageListNotifications.js";

const bootstrap = () => {
  const storage = inMemoryStorageNotifications();
  const repository = storageNotificationRepository({ storage });
  const view = notificationView({ storage });

  return {
    listNotifications: listNotificationsHandler({ view }),
    createNotification: createNotificationHandler({ repository }),
    removeNotification: removeNotificationHandler({ repository }),
  };
};

export { bootstrap };
