import type { NotificationProjection } from "@zaptoastjs/core";
import { useEffect, useSyncExternalStore } from "react";

import { store } from "./notificationStore";

const useListNotification = (): NotificationProjection[] => {
  const listNotification = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);

  useEffect(() => {
    void store.refresh();
  }, []);

  return listNotification;
};

export { useListNotification };
