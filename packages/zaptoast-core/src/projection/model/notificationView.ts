import { NotificationProjection } from "./notification.js";

interface NotificationView {
  listNotifications(): Promise<NotificationProjection[]>;
}

export type { NotificationView };
