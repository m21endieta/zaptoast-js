import { useCallback } from "react";

import { store } from "./notificationStore";

type RemoveNotification = (notificationId: string) => Promise<void>;

const useRemoveNotification = (): RemoveNotification =>
  useCallback<RemoveNotification>((notificationId) => store.removeNotification(notificationId), []);

export { useRemoveNotification };
