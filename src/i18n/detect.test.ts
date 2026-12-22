import { afterEach, describe, expect, it, vi } from "vitest";
import { detectLanguage } from ".";

function browser(languages: string[], stored: string | null = null) {
  vi.stubGlobal("navigator", { languages, language: languages[0] });
  vi.stubGlobal("localStorage", { getItem: () => stored });
}

describe("detectLanguage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses Dutch for a Dutch browser, whatever the region", () => {
    browser(["nl-NL", "en"]);
    expect(detectLanguage()).toBe("nl");
    browser(["nl-BE"]);
    expect(detectLanguage()).toBe("nl");
  });

  it("takes the first language in the browser's list that the site has", () => {
    browser(["de-DE", "nl", "en"]);
    expect(detectLanguage()).toBe("nl");
  });

  it("falls back to English", () => {
    browser(["fr-FR", "de"]);
    expect(detectLanguage()).toBe("en");
  });

  it("lets a language the visitor chose overrule the browser", () => {
    browser(["nl-NL"], "en");
    expect(detectLanguage()).toBe("en");
  });

  it("ignores a stored value that is not a language", () => {
    browser(["nl-NL"], "xx");
    expect(detectLanguage()).toBe("nl");
  });

  it("still works when storage is blocked", () => {
    vi.stubGlobal("navigator", { languages: ["nl"], language: "nl" });
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
    });
    expect(detectLanguage()).toBe("nl");
  });
});
