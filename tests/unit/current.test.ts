import { describe, expect, it } from "vitest";
import { navigationCurrent } from "@/lib/navigation/current";

describe("navigationCurrent", () => {
  it("marks the exact page", () => {
    expect(navigationCurrent("/capabilities/", "/capabilities")).toBe("page");
  });

  it("marks a parent section without calling it the page", () => {
    expect(navigationCurrent("/labs/architecture/", "/labs")).toBe("true");
  });

  it("leaves an in-page link unmarked", () => {
    expect(navigationCurrent("/", "/#approach")).toBeUndefined();
  });
});
