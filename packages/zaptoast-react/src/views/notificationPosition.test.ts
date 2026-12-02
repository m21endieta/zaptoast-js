import { describe, expect, it } from "vitest";

import { NOTIFICATION_POSITION } from "./notificationPosition";

describe("NOTIFICATION_POSITION", () => {
  it("exposes all supported positions", () => {
    expect(Object.values(NOTIFICATION_POSITION)).toEqual([
      "top-left",
      "top-center",
      "top-right",
      "bottom-left",
      "bottom-center",
      "bottom-right",
    ]);
  });

  it("uses a unique value for every position", () => {
    const values = Object.values(NOTIFICATION_POSITION);

    expect(new Set(values).size).toBe(values.length);
  });
});
