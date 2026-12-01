import { NotificationProjection } from "../model/notification.js";
import { NotificationView } from "../model/notificationView.js";

interface ListNotificationsViewArgs {
  readonly view: NotificationView;
}

type ListNotificationsViewResult = () => Promise<NotificationProjection[]>;

interface ListNotificationsHandlerFunction {
  (args: ListNotificationsViewArgs): ListNotificationsViewResult;
}

const listNotificationsHandler: ListNotificationsHandlerFunction =
  ({ view }) =>
  async () =>
    await view.listNotifications();

export { listNotificationsHandler };
