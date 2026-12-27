import { describe, expect, it } from "vitest";
import {
  nextThemeChoice,
  themeBootScript,
  themeStorageKey,
} from "@/lib/theme/theme";

describe("theme boot script", () => {
  it("reads only an explicit light or dark override", () => {
    expect(themeBootScript).toContain(themeStorageKey);
    expect(themeBootScript).toContain('t==="light"||t==="dark"');
    expect(themeBootScript).toContain("catch");
  });

  it("keeps the color-scheme meta tag in sync with a stored override", () => {
    expect(themeBootScript).toContain('meta[name="color-scheme"]');
    expect(themeBootScript).toContain("m.content=t");
  });

  it("marks the document as scripted before the theme control is shown", () => {
    expect(themeBootScript).toContain('classList.add("js")');
  });
});

describe("single-button theme cycle", () => {
  it("pins the opposite of the current system appearance", () => {
    expect(nextThemeChoice("light", "light")).toBe("dark");
    expect(nextThemeChoice("dark", "dark")).toBe("light");
  });

  it("returns to System when the opposite matches the current preference", () => {
    expect(nextThemeChoice("dark", "light")).toBe("system");
    expect(nextThemeChoice("light", "dark")).toBe("system");
  });
});
