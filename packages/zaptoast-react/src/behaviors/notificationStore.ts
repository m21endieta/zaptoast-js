import { bootstrap } from "@zaptoastjs/core";
import type { Notification, NotificationProjection } from "@zaptoastjs/core";

const {
  createNotification: createNotificationCommand,
  listNotifications,
  removeNotification: removeNotificationCommand,
} = bootstrap();

type NotificationListener = () => void;

const notificationStore = () => {
  let notifications: NotificationProjection[] = [];

  const listeners = new Set<NotificationListener>();

  const notify = () => {
    for (const listener of listeners) {
      listener();
    }
  };

  const refresh = async (): Promise<void> => {
    notifications = await listNotifications();
    notify();
  };

  const createNotification = async (notification: Notification): Promise<void> => {
    await createNotificationCommand(notification);
    await refresh();
  };

  const removeNotification = async (notificationId: string): Promise<void> => {
    await removeNotificationCommand(notificationId);
    await refresh();
  };

  const subscribe = (listener: NotificationListener) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  };

  const getSnapshot = (): NotificationProjection[] => notifications;

  return {
    createNotification,
    removeNotification,
    refresh,
    subscribe,
    getSnapshot,
  };
};

type NotificationStore = ReturnType<typeof notificationStore>;

const store = notificationStore();

export { notificationStore, store };
export type { NotificationStore };
