<h1 align="center">
  <img src="./assets/thunder.svg" alt="Thunder" width="64" height="64" />
  zaptoast-js
</h1>

A small notification system for React. Notifications are created through a
framework-agnostic core, stored in memory, and rendered by a React toast stack
with level-based styling, sanitized HTML content, a close button, and optional
auto-dismiss.

This repository is a pnpm + Turborepo monorepo containing the core, storage, and
React UI packages, plus a playground app for trying the React package by hand.

## Packages

| Package               | Description                                                      |
| --------------------- | ---------------------------------------------------------------- |
| `@zaptoastjs/core`    | Notification commands, projections, and the in-memory bootstrap. |
| `@zaptoastjs/storage` | Storage contract and in-memory storage adapter.                  |
| `zaptoast-react`      | React hooks and the notification/toast UI.                       |
| `@zaptoastjs/*`       | Shared TypeScript, lint, formatting, and Vitest config.          |

## Requirements

- Node.js 20.19+ (Vite 8 requirement)
- pnpm 10
- React 19 and React DOM 19 for the React package

## Installation

Install the workspace dependencies:

```bash
pnpm install
```

For an app inside this workspace, add the React package with the workspace
protocol:

```bash
pnpm --filter your-app add zaptoast-react@workspace:*
```

If the package is published, install it normally:

```bash
pnpm add zaptoast-react
```

## Quick start

Render `Notification` once near the root of your app and create notifications
with `useCreateNotification`:

```tsx
import {
  NOTIFICATION_POSITION,
  Notification,
  useCreateNotification,
} from "zaptoast-react";
import "zaptoast-react/style.css";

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

      <Notification
        hasTimeout
        timeout={5000}
        position={NOTIFICATION_POSITION.TOP_RIGHT}
      />
    </>
  );
}
```

> The CSS import is required. Vite extracts the library styles to
> `zaptoast-react/style.css`; without it, notifications render without the fixed
> stack positioning.

## Usage

### Create a notification

`useCreateNotification` returns an async function that accepts a notification:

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
| `aggregateId` | `string` | Unique id for the notification.                                    |
| `level`       | `string` | `INFO`, `ERROR`, or `SUCCESS`. Unknown values fall back to `INFO`. |
| `content`     | `string` | HTML content. It is sanitized before rendering.                    |
| `timestamp`   | `number` | Creation time in milliseconds since the Unix epoch.                |

### Render the notification stack

```tsx
<Notification />
```

`Notification` accepts the following props:

| Prop         | Type                   | Default         | Description                                             |
| ------------ | ---------------------- | --------------- | ------------------------------------------------------- |
| `hasTimeout` | `boolean`              | `false`         | Enables automatic removal.                              |
| `timeout`    | `number`               | `8000`          | Time to live in milliseconds, counted from `timestamp`. |
| `position`   | `NotificationPosition` | `"bottom-left"` | Screen position of the stack.                           |

Available positions:

- `NOTIFICATION_POSITION.TOP_LEFT`
- `NOTIFICATION_POSITION.TOP_CENTER`
- `NOTIFICATION_POSITION.TOP_RIGHT`
- `NOTIFICATION_POSITION.BOTTOM_LEFT`
- `NOTIFICATION_POSITION.BOTTOM_CENTER`
- `NOTIFICATION_POSITION.BOTTOM_RIGHT`

### Dismiss a notification

Each notification renders an accessible close button that removes it from the
store. When `hasTimeout` is enabled, notifications are also removed once
`timestamp + timeout` has elapsed.

### Notes

- Notifications are stored in memory and reset on a full page reload.
- The React package is the only UI package; the core can be reused by other
  renderers.
- Content is sanitized with DOMPurify. Supported tags include links, emphasis,
  paragraphs, lists, and inline code.

## Playground

`apps/playground` is a small Vite + React app for exercising `zaptoast-react` by
hand. Build the packages once (and again after changing them), then start the
dev server:

```bash
pnpm build
pnpm --filter zaptoast-playground dev
```

Open <http://localhost:5173> to create info, success, and error notifications,
switch between all six positions, and test auto-dismiss, rich HTML content, and
manual dismissal.

## Future upgrades

- **Vue support**: add a `zaptoast-vue` package with a composable and a
  notification component that share the same core store contract.
- **Angular support**: add a `zaptoast-angular` package with an injectable
  service and a standalone notification component.
- **Animation customization**: configurable enter/exit transitions, duration,
  easing, and reduced-motion behavior.
- **Custom colors and themes**: a theme API or CSS variables for accents,
  backgrounds, borders, and dark mode.
- **Custom content and icons**: configurable icons per level, custom renderers,
  and limits for visible notifications.

## Development

Run the monorepo tasks from the repository root:

```bash
pnpm build   # Build all packages
pnpm test    # Run all tests
pnpm lint    # Lint all packages
```

Package-specific commands are also available:

```bash
pnpm --filter zaptoast-react test
pnpm --filter zaptoast-react check-types
pnpm --filter zaptoast-react build
```

## Project structure

```text
apps/
  playground/       Vite + React app for manual testing
packages/
  storage/          Shared storage contract and in-memory adapter
  zaptoast-core/    Domain commands, projections, and bootstrap
  zaptoast-react/   React hooks, toast UI, and styles
  typescript/       Shared TypeScript config
  oxlint-config/    Shared lint config
  prettier-config/  Shared formatting config
  vitest-config/    Shared test config
```

## License

MIT
