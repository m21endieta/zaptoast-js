# zaptoast playground

A small Vite + React app for exercising `zaptoast-react` by hand.

## Run it

From the repository root:

```bash
pnpm install
pnpm build
pnpm --filter zaptoast-playground dev
```

`pnpm build` is only needed the first time (or after changing the packages), because
the app imports the built `zaptoast-react` package.

Then open <http://localhost:5173>.

## What to test

- Create info, success, and error notifications.
- Render sanitized rich HTML and a long message.
- Send a burst of notifications and close them individually.
- Toggle auto-dismiss and change the timeout.
- Move the stack between all six positions.
