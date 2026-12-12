import { useState } from "react";
import { NOTIFICATION_POSITION, Notification, useCreateNotification } from "zaptoast-react";
import type { NotificationPosition } from "zaptoast-react";

const POSITIONS: ReadonlyArray<{ label: string; value: NotificationPosition }> = [
  { label: "Top left", value: NOTIFICATION_POSITION.TOP_LEFT },
  { label: "Top center", value: NOTIFICATION_POSITION.TOP_CENTER },
  { label: "Top right", value: NOTIFICATION_POSITION.TOP_RIGHT },
  { label: "Bottom left", value: NOTIFICATION_POSITION.BOTTOM_LEFT },
  { label: "Bottom center", value: NOTIFICATION_POSITION.BOTTOM_CENTER },
  { label: "Bottom right", value: NOTIFICATION_POSITION.BOTTOM_RIGHT },
];

const LEVELS: ReadonlyArray<{ label: string; level: string; content: string; variant: string }> = [
  {
    label: "Info",
    level: "INFO",
    content: "Your export is being prepared. We will let you know when it is ready.",
    variant: "info",
  },
  {
    label: "Success",
    level: "SUCCESS",
    content: "Changes saved successfully.",
    variant: "success",
  },
  {
    label: "Error",
    level: "ERROR",
    content: "We could not save your changes. Please try again.",
    variant: "error",
  },
];

const RICH_CONTENT = `
  <p><strong>Deployment complete.</strong></p>
  <p>Version <code>2.4.0</code> is now live. <a href="https://example.com" target="_blank" rel="noreferrer">View release notes</a>.</p>
`;

const LONG_CONTENT =
  "This is a longer notification used to verify wrapping, spacing, and how the stack behaves when the content grows. " +
  "It should stay readable on narrow screens and never push the close button out of reach.";

const randomId = (): string => {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `notification-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const App = () => {
  const createNotification = useCreateNotification();
  const [position, setPosition] = useState<NotificationPosition>(NOTIFICATION_POSITION.BOTTOM_LEFT);
  const [hasTimeout, setHasTimeout] = useState(true);
  const [timeoutMs, setTimeoutMs] = useState(5000);
  const [sentCount, setSentCount] = useState(0);

  const notify = async (level: string, content: string): Promise<void> => {
    await createNotification({
      aggregateId: randomId(),
      level,
      content,
      timestamp: Date.now(),
    });

    setSentCount((count) => count + 1);
  };

  const sendBurst = async (): Promise<void> => {
    const burst = [
      { level: "INFO", content: "Burst 1 of 3: preparing the export." },
      { level: "SUCCESS", content: "Burst 2 of 3: export finished." },
      { level: "ERROR", content: "Burst 3 of 3: the archive could not be uploaded." },
    ];

    await Promise.all(burst.map(({ level, content }) => notify(level, content)));
  };

  return (
    <main className="app">
      <header className="hero">
        <span className="eyebrow">zaptoast-react</span>
        <h1>Notification playground</h1>
        <p>
          Use the buttons below to create notifications and inspect levels, rich content, timing, and stack positions.
        </p>
      </header>

      <section className="panel" aria-labelledby="settings-heading">
        <div className="panel__header">
          <div>
            <h2 id="settings-heading">Stack settings</h2>
            <p className="muted">Changes apply to every notification created from now on.</p>
          </div>
          <span className="counter" aria-live="polite">
            {sentCount} sent
          </span>
        </div>

        <div className="settings">
          <fieldset className="fieldset">
            <legend>Position</legend>
            <div className="chips">
              {POSITIONS.map(({ label, value }) => (
                <button
                  key={value}
                  type="button"
                  className={`chip${position === value ? " chip--active" : ""}`}
                  aria-pressed={position === value}
                  onClick={() => setPosition(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="fieldset">
            <label className="toggle">
              <input type="checkbox" checked={hasTimeout} onChange={(event) => setHasTimeout(event.target.checked)} />
              <span>Auto-dismiss notifications</span>
            </label>

            <label className="select-field">
              <span>Timeout</span>
              <select
                value={timeoutMs}
                disabled={!hasTimeout}
                onChange={(event) => setTimeoutMs(Number(event.target.value))}
              >
                <option value={2000}>2 seconds</option>
                <option value={5000}>5 seconds</option>
                <option value={8000}>8 seconds</option>
                <option value={15000}>15 seconds</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="grid" aria-label="Notification test buttons">
        <article className="card">
          <h2>Levels</h2>
          <p className="muted">One button per supported level.</p>
          <div className="button-row">
            {LEVELS.map(({ label, level, content, variant }) => (
              <button
                key={level}
                type="button"
                className={`button button--${variant}`}
                onClick={() => void notify(level, content)}
              >
                {label}
              </button>
            ))}
          </div>
        </article>

        <article className="card">
          <h2>Content</h2>
          <p className="muted">HTML is sanitized before it is rendered.</p>
          <div className="button-row">
            <button
              type="button"
              className="button button--secondary"
              onClick={() => void notify("SUCCESS", RICH_CONTENT)}
            >
              Rich HTML
            </button>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => void notify("INFO", LONG_CONTENT)}
            >
              Long message
            </button>
          </div>
        </article>

        <article className="card">
          <h2>Stress test</h2>
          <p className="muted">Checks stacking order and the close buttons.</p>
          <div className="button-row">
            <button type="button" className="button button--secondary" onClick={() => void sendBurst()}>
              Send 3 at once
            </button>
            <button
              type="button"
              className="button button--secondary"
              onClick={() =>
                void notify("WARNING", "This notification used an unsupported level, so it should render as info.")
              }
            >
              Unknown level
            </button>
          </div>
        </article>
      </section>

      <footer className="footer">
        <p>
          Notifications live in memory, so a page reload clears them. Use the close button on each toast to dismiss it
          manually.
        </p>
      </footer>

      <Notification hasTimeout={hasTimeout} timeout={timeoutMs} position={position} />
    </main>
  );
};

export { App };
