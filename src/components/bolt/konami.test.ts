import { describe, expect, it } from "vitest";
import { konami } from "./konami";

const K = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"];

describe("konami", () => {
  it("matches the code", () => {
    expect(konami([...K, "b", "a"])).toBe(true);
  });
  it("ignores Caps Lock", () => {
    expect(konami([...K, "B", "A"])).toBe(true);
  });
  it("matches after unrelated keys", () => {
    expect(konami(["x", "Enter", ...K, "b", "a"])).toBe(true);
  });
  it("rejects wrong order", () => {
    expect(konami([...K, "a", "b"])).toBe(false);
  });
  it("rejects incomplete code", () => {
    expect(konami(K)).toBe(false);
  });
});
