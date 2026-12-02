import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { NOTIFICATION_POSITION } from "../../views/notificationPosition";
import { Stack } from "./Stack";

const childrenOf = (element: Element | null): (string | null)[] =>
  Array.from(element?.children ?? []).map((child) => child.textContent);

describe("Stack", () => {
  it("stacks notifications downwards for top positions", () => {
    const { container } = render(
      <Stack position={NOTIFICATION_POSITION.TOP_LEFT}>
        <span>first</span>
        <span>second</span>
      </Stack>,
    );

    const stack = container.firstElementChild;

    expect(stack?.className).toBe("stack stack--top-left");
    expect(childrenOf(stack)).toEqual(["first", "second"]);
  });

  it("reverses the stack for bottom positions", () => {
    const { container } = render(
      <Stack position={NOTIFICATION_POSITION.BOTTOM_RIGHT}>
        <span>first</span>
        <span>second</span>
      </Stack>,
    );

    const stack = container.firstElementChild;

    expect(stack?.className).toBe("stack stack--bottom-right");
    expect(childrenOf(stack)).toEqual(["first", "second"]);
  });

  it("uses the bottom-left position by default", () => {
    const { container } = render(
      <Stack>
        <span>notification</span>
      </Stack>,
    );

    expect(container.firstElementChild?.className).toBe("stack stack--bottom-left");
  });
});
