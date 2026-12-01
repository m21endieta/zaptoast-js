enum NotificationLevel {
  INFO = "INFO",
  ERROR = "ERROR",
  SUCCESS = "SUCCESS",
}

interface NotificationProjection {
  readonly id: string;
  readonly content: string;
  readonly level: NotificationLevel;
  readonly timestamp: number;
}
export { NotificationLevel };
export type { NotificationProjection };
