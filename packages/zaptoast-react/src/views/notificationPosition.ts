const NOTIFICATION_POSITION = {
  TOP_LEFT: "top-left",
  TOP_CENTER: "top-center",
  TOP_RIGHT: "top-right",
  BOTTOM_LEFT: "bottom-left",
  BOTTOM_CENTER: "bottom-center",
  BOTTOM_RIGHT: "bottom-right",
} as const;

type NotificationPosition = (typeof NOTIFICATION_POSITION)[keyof typeof NOTIFICATION_POSITION];

export { NOTIFICATION_POSITION };
export type { NotificationPosition };
