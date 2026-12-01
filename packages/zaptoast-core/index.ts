import { bootstrap } from "./src/infrastructure/delivery/boostrap.js";
import type { NotificationProjection } from "./src/projection/model/notification.js";
import type { Notification } from "./src/domain/model/notification.js";

export type { Notification, NotificationProjection };
export { bootstrap };
