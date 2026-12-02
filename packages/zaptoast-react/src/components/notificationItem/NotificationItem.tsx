import { FC, useMemo } from "react";
import dompurify from "dompurify";

import "./notificationItem.css";

const ALLOWED_TAGS = ["a", "b", "strong", "i", "em", "u", "br", "p", "span", "ul", "ol", "li", "code"];
const ALLOWED_ATTR = ["href", "target", "rel"];

const KNOWN_LEVELS = new Set(["info", "success", "error"]);

const levelClassName = (level: string): string => {
  const normalized = level.toLowerCase();

  return KNOWN_LEVELS.has(normalized) ? normalized : "info";
};

interface NotificationItemProps {
  readonly id: string;
  readonly content: string;
  readonly level: string;
  readonly remove: (notificationId: string) => void;
}

const NotificationItem: FC<NotificationItemProps> = ({ id, content, level, remove }) => {
  const html = useMemo(() => dompurify.sanitize(content, { ALLOWED_TAGS, ALLOWED_ATTR }), [content]);

  return (
    <div className={`notification notification--${levelClassName(level)}`} aria-live="polite">
      <div className="notification__content" dangerouslySetInnerHTML={{ __html: html }} />
      <button
        type="button"
        className="notification__close"
        aria-label="Close notification"
        onClick={() => remove(id)}
      >
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  );
};

export { NotificationItem };
export type { NotificationItemProps };
