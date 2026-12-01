import { Notification } from "./notification.js";

interface NotificationRepository {
  createNotification(notification: Notification): Promise<void>;
  removeNotification(notificationId: string): Promise<void>;
}

export type { NotificationRepository };
