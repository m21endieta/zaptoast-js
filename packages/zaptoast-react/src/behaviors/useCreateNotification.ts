import type { Notification } from "@zaptoastjs/core";
import { useCallback } from "react";

import { store } from "./notificationStore";

type CreateNotification = (notification: Notification) => Promise<void>;

const useCreateNotification = (): CreateNotification =>
  useCallback<CreateNotification>(
    (notification) => store.createNotification({ ...notification, timestamp: notification.timestamp ?? Date.now() }),
    [],
  );

export { useCreateNotification };
