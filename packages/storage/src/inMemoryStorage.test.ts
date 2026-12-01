import { describe, expect, it } from "vitest";

import { inMemoryStorage } from "../index.js";

describe("inMemoryStorage", () => {
  it("writes and lists values", async () => {
    const storage = inMemoryStorage<string>();

    await storage.write({ key: "first", value: "hello" });
    await storage.write({ key: "second", value: "world" });

    expect(await storage.list()).toEqual(["hello", "world"]);
  });

  it("removes a value by key", async () => {
    const storage = inMemoryStorage<number>();
    await storage.write({ key: "answer", value: 42 });

    await storage.remove("answer");

    expect(await storage.list()).toEqual([]);
  });
});
