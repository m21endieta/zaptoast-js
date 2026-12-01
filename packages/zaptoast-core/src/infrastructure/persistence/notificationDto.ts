interface NotificationDto {
  readonly aggregateId: string;
  readonly level: string;
  readonly content: string;
  readonly timestamp: number;
}

export type { NotificationDto };
