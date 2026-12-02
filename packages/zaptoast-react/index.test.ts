import { describe, expect, it } from "vitest";

import { NOTIFICATION_POSITION, Notification, useCreateNotification } from "./index";

describe("public API", () => {
  it("exports the notification component and hook", () => {
    expect(Notification).toBeTypeOf("function");
    expect(useCreateNotification).toBeTypeOf("function");
  });

  it("exports the notification positions", () => {
    expect(NOTIFICATION_POSITION.BOTTOM_LEFT).toBe("bottom-left");
    expect(NOTIFICATION_POSITION.TOP_RIGHT).toBe("top-right");
  });
});
