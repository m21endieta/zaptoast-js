import { FC, ReactNode } from "react";

import { NOTIFICATION_POSITION, NotificationPosition } from "../../views/notificationPosition";

import "./stack.css";

interface StackProps {
  readonly children: ReactNode;
  readonly position?: NotificationPosition;
}

const Stack: FC<StackProps> = ({ children, position = NOTIFICATION_POSITION.BOTTOM_LEFT }) => (
  <div className={`stack stack--${position}`}>{children}</div>
);

export { Stack };
export type { StackProps };
