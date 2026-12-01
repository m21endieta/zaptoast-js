import { inMemoryStorage } from "@zaptoastjs/storage";
import { NotificationDto } from "./notificationDto.js";

const inMemoryStorageNotifications = () => inMemoryStorage<NotificationDto>();

export { inMemoryStorageNotifications };
