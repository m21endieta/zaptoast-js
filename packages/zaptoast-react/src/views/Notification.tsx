import { FC, useEffect } from "react";
import { useListNotification } from "../behaviors/useListNotifications";
import { NotificationItem } from "../components/notificationItem/NotificationItem";
import { useRemoveNotification } from "../behaviors/useRemoveNotification";
import { NotificationProjection } from "@zaptoastjs/core";
import { Stack } from "../components/stack/Stack";
import { NOTIFICATION_POSITION, NotificationPosition } from "./notificationPosition";

interface NotificationProps {
  readonly hasTimeout?: boolean;
  readonly timeout?: number;
  readonly position?: NotificationPosition;
}

const Notification: FC<NotificationProps> = ({
  hasTimeout = false,
  timeout = 8000,
  position = NOTIFICATION_POSITION.BOTTOM_LEFT,
}) => {
  const listNotifications = useListNotification();
  const removeNotification = useRemoveNotification();

  useEffect(() => {
    if (!hasTimeout) return;

    const now = Date.now();
    const timers = listNotifications.map((notification: NotificationProjection) =>
      setTimeout(() => removeNotification(notification.id), Math.max(0, (notification.timestamp ?? 0) + timeout - now)),
    );

    return (): void => timers.forEach((timer) => clearTimeout(timer));
  }, [listNotifications, removeNotification, hasTimeout, timeout]);

  return (
    <Stack position={position}>
      {listNotifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          id={notification.id}
          content={notification.content}
          level={notification.level}
          remove={removeNotification}
        />
      ))}
    </Stack>
  );
};

export { Notification };
