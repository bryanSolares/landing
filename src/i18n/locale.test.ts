import { afterEach, describe, expect, it, vi } from "vitest";
import { readSavedLocale, resolveLocale } from "./locale";

afterEach(() => vi.unstubAllGlobals());

describe("resolveLocale", () => {
  it("picks the first supported browser language", () => {
    expect(resolveLocale(null, ["es-GT", "en"])).toBe("es");
    expect(resolveLocale(null, ["en-US", "es"])).toBe("en");
    expect(resolveLocale(null, ["pt-BR", "fr"])).toBe("es");
    expect(resolveLocale(null, ["pt-BR", "en-GB"])).toBe("en");
    expect(resolveLocale(null, [])).toBe("es");
  });

  it("prefers a valid saved locale and ignores invalid ones", () => {
    expect(resolveLocale("fr", ["en-US"])).toBe("en");
    expect(resolveLocale("es", ["en-US"])).toBe("es");
  });
});

describe("readSavedLocale", () => {
  it("returns null when storage throws", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("denied");
      },
    });
    expect(readSavedLocale()).toBeNull();
  });
});
