import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { NotificationItem } from "./NotificationItem";

describe("NotificationItem", () => {
  it("renders sanitized content with the level modifier", () => {
    const { container } = render(
      <NotificationItem
        id="n1"
        level="SUCCESS"
        content="<b>Saved</b><script>alert('xss')</script>"
        remove={vi.fn<() => void>()}
      />,
    );

    const item = container.firstElementChild;

    expect(item?.className).toBe("notification notification--success");
    expect(screen.getByText("Saved").tagName).toBe("B");
    expect(container.querySelector("script")).toBeNull();
  });

  it("falls back to the info modifier for unknown levels", () => {
    const { container } = render(
      <NotificationItem id="n1" level="WARNING" content="Careful" remove={vi.fn<() => void>()} />,
    );

    expect(container.firstElementChild?.className).toBe("notification notification--info");
  });

  it("removes the notification when the close button is clicked", async () => {
    const remove = vi.fn<(notificationId: string) => void>();
    const user = userEvent.setup();

    const { container } = render(<NotificationItem id="n1" level="INFO" content="Hello" remove={remove} />);

    await user.click(within(container).getByRole("button", { name: "Close notification" }));

    expect(remove).toHaveBeenCalledWith("n1");
  });
});
