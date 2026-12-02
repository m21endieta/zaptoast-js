# zaptoast-react

React notification/toast UI for `zaptoast-js`.

The package provides a `Notification` stack component and a
`useCreateNotification` hook. Notifications support info, success, and error
levels, sanitized HTML content, manual dismissal, optional auto-dismiss, and six
screen positions.

## Installation

From this workspace:

```bash
pnpm --filter your-app add zaptoast-react@workspace:*
```

If published:

```bash
pnpm add zaptoast-react
```

`react` and `react-dom` 19 are peer dependencies.

## Usage

Import the styles once in your application:

```ts
import "zaptoast-react/style.css";
```

Render `Notification` once near the root of your app:

```tsx
import { NOTIFICATION_POSITION, Notification, useCreateNotification } from "zaptoast-react";

export function App() {
  const createNotification = useCreateNotification();

  const showNotification = (): void => {
    void createNotification({
      aggregateId: crypto.randomUUID(),
      level: "SUCCESS",
      content: "Changes saved successfully.",
      timestamp: Date.now(),
    });
  };

  return (
    <>
      <button type="button" onClick={showNotification}>
        Show notification
      </button>

      <Notification hasTimeout timeout={5000} position={NOTIFICATION_POSITION.TOP_RIGHT} />
    </>
  );
}
```

Without the CSS import, the stack will render without its fixed positioning and
the notifications will not be anchored to a screen corner.

## API

### `Notification`

| Prop         | Type                   | Default         | Description                                                            |
| ------------ | ---------------------- | --------------- | ---------------------------------------------------------------------- |
| `hasTimeout` | `boolean`              | `false`         | Enables automatic removal.                                             |
| `timeout`    | `number`               | `8000`          | Time to live in milliseconds, counted from the notification timestamp. |
| `position`   | `NotificationPosition` | `"bottom-left"` | Position of the notification stack.                                    |

Available positions:

- `NOTIFICATION_POSITION.TOP_LEFT`
- `NOTIFICATION_POSITION.TOP_CENTER`
- `NOTIFICATION_POSITION.TOP_RIGHT`
- `NOTIFICATION_POSITION.BOTTOM_LEFT`
- `NOTIFICATION_POSITION.BOTTOM_CENTER`
- `NOTIFICATION_POSITION.BOTTOM_RIGHT`

### `useCreateNotification`

Returns an async function that creates a notification:

```ts
await createNotification({
  aggregateId: "notification-1",
  level: "INFO",
  content: "Your export is being prepared.",
  timestamp: Date.now(),
});
```

| Field         | Type     | Description                                                        |
| ------------- | -------- | ------------------------------------------------------------------ |
| `aggregateId` | `string` | Unique notification id.                                            |
| `level`       | `string` | `INFO`, `ERROR`, or `SUCCESS`. Unknown values fall back to `INFO`. |
| `content`     | `string` | HTML content, sanitized before rendering.                          |
| `timestamp`   | `number` | Creation time in milliseconds since the Unix epoch.                |

Each notification includes a close button that removes it from the store. When
`hasTimeout` is enabled, notifications are also removed once
`timestamp + timeout` has elapsed.

## Styling

The UI is styled with plain CSS and supports light and dark color schemes. The
compiled styles are exposed as `zaptoast-react/style.css`.

The main class names are:

- `.stack` and `.stack--<position>`
- `.notification` and `.notification--<level>`
- `.notification__content`
- `.notification__close`

## Future upgrades

- **Vue support**: planned `zaptoast-vue` package with a composable and a
  notification component.
- **Angular support**: planned `zaptoast-angular` package with an injectable
  service and a standalone notification component.
- **Animation customization**: configurable enter/exit transitions, duration,
  easing, and reduced-motion behavior.
- **Custom colors and themes**: a theme API or CSS variables for accents,
  backgrounds, borders, and dark mode.
- **Custom content and icons**: configurable icons per level, custom renderers,
  and limits for visible notifications.

## Notes

- Notifications are stored in memory and reset on a full page reload.
- Content is sanitized with DOMPurify. Supported tags include links, emphasis,
  paragraphs, lists, and inline code.
